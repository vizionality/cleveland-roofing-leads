"use client";

import { FormEvent, useState } from "react";
import { site } from "@/config/site";
import { HONEYPOT_FIELD, leadFieldLimits } from "@/lib/leadLimits";
import { captureTracking, pushLeadEvent } from "@/lib/tracking";

type Props = {
  source: string;
  heading?: string;
  subheading?: string;
  submitLabel?: string;
  defaultIssue?: string;
};

const issues = [
  "Roof leak",
  "Storm or wind damage",
  "Missing or damaged shingles",
  "Roof replacement estimate",
  "Roof inspection",
  "Gutter problem",
  "Something else",
];

function digits(value: string) {
  return value.replace(/\D/g, "");
}

export function LeadForm({
  source,
  heading = "Request service",
  subheading = "Two quick steps. Start with how to reach you.",
  submitLabel = "Get my callback",
  defaultIssue = "",
}: Props) {
  const [status, setStatus] = useState<"idle" | "submitting" | "done">("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Read the fields themselves, so anything typed before the page finished loading counts.
    const data = new FormData(event.currentTarget);
    const field = (key: string) => String(data.get(key) ?? "").replace(/\r\n/g, "\n").trim();
    const form = {
      name: field("name"),
      phone: field("phone"),
      zip: field("zip"),
      email: field("email"),
      issue: field("issue"),
      details: field("details"),
      company: field(HONEYPOT_FIELD),
    };
    if (form.name.length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (
      form.name.length > leadFieldLimits.name ||
      form.phone.length > leadFieldLimits.phone ||
      form.zip.length > leadFieldLimits.zip ||
      form.email.length > leadFieldLimits.email ||
      form.issue.length > leadFieldLimits.issue ||
      form.details.length > leadFieldLimits.details
    ) {
      setError("One of the form fields is too long.");
      return;
    }
    if (digits(form.phone).length !== 10) {
      setError("Please enter a 10-digit phone number.");
      return;
    }
    if (!/^\d{5}$/.test(form.zip)) {
      setError("Please enter a 5-digit ZIP code.");
      return;
    }
    if (!form.issue) {
      setError("Please tell us what is happening.");
      return;
    }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email, or leave it blank.");
      return;
    }
    setError("");
    setStatus("submitting");
    const tracking = captureTracking();
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          source,
          page: window.location.pathname,
          ...tracking,
        }),
      });
      const result = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !result.ok) {
        throw new Error(result.error || "Could not send your request.");
      }
      pushLeadEvent({
        form_source: source,
        zip: form.zip,
        issue: form.issue,
      });
      setStatus("done");
    } catch (err) {
      setStatus("idle");
      setError(err instanceof Error ? err.message : "Could not send your request.");
    }
  }

  if (status === "done") {
    return (
      <div className="form-card thanks" role="status">
        <h3>Thanks. We have your request.</h3>
        <p>
          A Cleveland roofing follow-up will use the phone number you entered.
          If you need help sooner, call{" "}
          <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>.
        </p>
      </div>
    );
  }

  return (
    // Without JavaScript, the browser checks the fields and posts straight to the API.
    <form
      className="form-card"
      method="post"
      action="/api/leads"
      encType="multipart/form-data"
      onSubmit={onSubmit}
      ref={(element) => {
        if (element) element.noValidate = true;
      }}
    >
      <input type="hidden" name="source" value={source} />
      <h2>{heading}</h2>
      <p className="sub">{subheading}</p>
      {error ? <p className="form-error">{error}</p> : null}
      <div className="hp" aria-hidden="true">
        <label>
          Company
          <input
            name={HONEYPOT_FIELD}
            tabIndex={-1}
            autoComplete="off"
            maxLength={leadFieldLimits.company}
          />
        </label>
      </div>
      <div className="field">
        <label htmlFor={`${source}-name`}>Full name</label>
        <input
          id={`${source}-name`}
          name="name"
          required
          minLength={2}
          autoComplete="name"
          maxLength={leadFieldLimits.name}
        />
      </div>
      <div className="row-2">
        <div className="field">
          <label htmlFor={`${source}-phone`}>Phone</label>
          <input
            id={`${source}-phone`}
            name="phone"
            required
            pattern="[^0-9]*([0-9][^0-9]*){10}"
            title="10-digit phone number"
            autoComplete="tel"
            inputMode="tel"
            maxLength={leadFieldLimits.phone}
          />
        </div>
        <div className="field">
          <label htmlFor={`${source}-zip`}>ZIP code</label>
          <input
            id={`${source}-zip`}
            name="zip"
            required
            pattern="[0-9]{5}"
            title="5-digit ZIP code"
            autoComplete="postal-code"
            inputMode="numeric"
            maxLength={leadFieldLimits.zip}
            placeholder="44113"
          />
        </div>
      </div>
      <div className="field">
        <label htmlFor={`${source}-issue`}>What&apos;s happening?</label>
        <select
          id={`${source}-issue`}
          name="issue"
          required
          defaultValue={defaultIssue}
        >
          <option value="">e.g. Leak in the upstairs ceiling after rain</option>
          {issues.map((issue) => (
            <option key={issue} value={issue}>
              {issue}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor={`${source}-email`}>Email (optional)</label>
        <input
          id={`${source}-email`}
          name="email"
          type="email"
          autoComplete="email"
          maxLength={leadFieldLimits.email}
        />
      </div>
      <div className="field">
        <label htmlFor={`${source}-details`}>Details (optional)</label>
        <textarea
          id={`${source}-details`}
          name="details"
          rows={3}
          maxLength={leadFieldLimits.details}
        />
      </div>
      <button className="btn btn-primary btn-block" type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending..." : `${submitLabel} →`}
      </button>
      <p className="form-note">
        We use your details to follow up about roofing help in Greater Cleveland.
        You can also call {site.phoneDisplay}.
      </p>
    </form>
  );
}
