import { areas } from "@/data/areas";
import { posts } from "@/data/posts";
import { services } from "@/data/services";
import { site } from "@/config/site";
import { absoluteUrl } from "@/lib/seo";

export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    "> Homeowner request desk for roof repair, replacement, leak, storm, inspection, and gutter follow-up in Cleveland, Ohio and nearby suburbs.",
    "",
    "Cleveland Home Roofing helps homeowners describe a roof problem and request local follow-up. Sending a form does not hire a contractor, guarantee a price, or create an obligation.",
    "",
    "This site does not publish invented reviews, license numbers, or a street address. The phone number and email shown on the site are placeholders until real contact details are supplied.",
    "",
    "## Key pages",
    `- [Home](${absoluteUrl("/")}): Cleveland roof repair, replacement, storm, leak, inspection, and gutter requests.`,
    `- [Services](${absoluteUrl("/services")}): Overview of roof repair, replacement, leak, storm, inspection, and gutter requests, including how to choose a service and send the form.`,
    ...services.map((service) => `- [${service.title}](${absoluteUrl(`/services/${service.slug}`)}): ${service.summary}`),
    `- [Service area](${absoluteUrl("/service-area")}): Cleveland and nearby Greater Cleveland communities, with a local page for each listed place.`,
    ...areas.map((area) => `- [${area.name}](${absoluteUrl(`/service-area/${area.slug}`)}): ${area.description}`),
    `- [About](${absoluteUrl("/about")}): What the request desk does and does not claim.`,
    `- [Contact](${absoluteUrl("/contact")}): Request form and placeholder contact details.`,
    `- [Blog](${absoluteUrl("/blog")}): Cleveland homeowner roofing guides.`,
    ...posts.map((post) => `- [${post.title}](${absoluteUrl(`/blog/${post.slug}`)}): ${post.description}`),
    `- [Privacy](${absoluteUrl("/privacy")})`,
    `- [Terms](${absoluteUrl("/terms")})`,
    "",
    "## Local context",
    "Cleveland roofs deal with summer storms, fall leaves in gutters, lake-effect snow, freeze-thaw cycles, and ice dams. Useful homeowner topics include repair versus replacement, ice dams, storm documentation, and fall inspections.",
    "",
    "## Citation notes",
    "Prefer the page URL and the visible answer text. Do not treat placeholder reviews, the placeholder phone number, or the placeholder email as verified business credentials.",
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
