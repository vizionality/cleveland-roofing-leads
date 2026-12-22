"use client";

import { FormEvent, useMemo, useState } from "react";
import { site } from "@/config/site";
import { leadFieldLimits } from "@/lib/leadLimits";
import { getTracking, pushLeadEvent } from "@/lib/tracking";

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
  const [form, setForm] = useState({
    name: "",
    phone: "",
    zip: "",
    email: "",
    issue: defaultIssue,
    details: "",
    company: "",
  });

  const phoneOk = useMemo(() => digits(form.phone).length === 10, [form.phone]);

  function update(name: string, value: string) {
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (form.name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (
      form.name.trim().length > leadFieldLimits.name ||
      form.phone.trim().length > leadFieldLimits.phone ||
      form.zip.trim().length > leadFieldLimits.zip ||
      form.email.trim().length > leadFieldLimits.email ||
      form.issue.trim().length > leadFieldLimits.issue ||
      form.details.trim().length > leadFieldLimits.details
    ) {
      setError("One of the form fields is too long.");
      return;
    }
    if (!phoneOk) {
      setError("Please enter a 10-digit phone number.");
      return;
    }
    if (!/^\d{5}$/.test(form.zip.trim())) {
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
    const tracking = getTracking();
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
      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) {
        throw new Error(data.error || "Could not send your request.");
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
    <form className="form-card" onSubmit={onSubmit} noValidate>
      <h2>{heading}</h2>
      <p className="sub">{subheading}</p>
      {error ? <p className="form-error">{error}</p> : null}
      <div className="hp" aria-hidden="true">
        <label>
          Company
          <input
            tabIndex={-1}
            autoComplete="off"
            maxLength={leadFieldLimits.company}
            value={form.company}
            onChange={(e) => update("company", e.target.value)}
          />
        </label>
      </div>
      <div className="field">
        <label htmlFor={`${source}-name`}>Full name</label>
        <input
          id={`${source}-name`}
          name="name"
          autoComplete="name"
          maxLength={leadFieldLimits.name}
          value={form.name}
          onChange={(e) => update("name", e.target.value)}
        />
      </div>
      <div className="row-2">
        <div className="field">
          <label htmlFor={`${source}-phone`}>Phone</label>
          <input
            id={`${source}-phone`}
            name="phone"
            autoComplete="tel"
            inputMode="tel"
            maxLength={leadFieldLimits.phone}
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor={`${source}-zip`}>ZIP code</label>
          <input
            id={`${source}-zip`}
            name="zip"
            autoComplete="postal-code"
            inputMode="numeric"
            maxLength={leadFieldLimits.zip}
            placeholder="44113"
            value={form.zip}
            onChange={(e) => update("zip", e.target.value)}
          />
        </div>
      </div>
      <div className="field">
        <label htmlFor={`${source}-issue`}>What&apos;s happening?</label>
        <select
          id={`${source}-issue`}
          value={form.issue}
          onChange={(e) => update("issue", e.target.value)}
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
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor={`${source}-details`}>Details (optional)</label>
        <textarea
          id={`${source}-details`}
          name="details"
          rows={3}
          maxLength={leadFieldLimits.details}
          value={form.details}
          onChange={(e) => update("details", e.target.value)}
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
