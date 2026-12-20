import ContactForm from "@/components/ContactForm";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Get in touch with Rhyme Rubayet about remote full-stack engineering roles, SaaS MVP builds, AI workflows, or Chrome extensions.",
  path: "/contact",
});

export default async function ContactPage({ searchParams }) {
  const params = await searchParams;
  const initialIntent = params?.intent === "role" ? "role" : "project";
  const initialService = typeof params?.service === "string" ? params.service : "";

  return (
    <div className="page-shell">
      <div className="container-shell">
        <ContactForm initialIntent={initialIntent} initialService={initialService} />
      </div>
    </div>
  );
}
