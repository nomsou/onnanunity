import { Mail, MapPin } from "lucide-react";
import CopyEmail from "./CopyEmail";
import { PageHead, Label, Office } from "@/components/layout/Editorial";
import { pageMeta } from "@/lib/company";
import { properties } from "@/lib/properties";
export const metadata = pageMeta(
  "Contact our team",
  "Contact Onnan Unity in Jabi, Abuja for engineering, construction and property enquiries.",
  "/contact",
);
const enquiryTopics = new Map([
  ["engineering-services", "Engineering services"],
  ["construction", "Construction"],
  ["real-estate", "Real estate development"],
  ...properties.map(({ slug, name }) => [slug, name] as const),
]);
export default function Contact({
  searchParams,
}: {
  searchParams: { development?: string };
}) {
  const topic = enquiryTopics.get(searchParams.development ?? "");
  const subject = topic ? `Enquiry about ${topic}` : "General enquiry";
  const emailLink = `mailto:info@onnanunity.com?subject=${encodeURIComponent(subject)}`;
  return (
    <>
      <PageHead
        icon={Mail}
        statement
        label="Contact Onnan Unity"
        title="Start a conversation."
      >
        For engineering briefs, construction projects and enquiries about a
        development.
      </PageHead>
      <section className="band" id="contact">
        <div className="wrap contact-grid">
          <div>
            <Label icon={MapPin}>Our office</Label>
            <h2>Get in touch.</h2>
            <Office />
          </div>
          <div className="contact-email">
            <Label icon={Mail}>Enquiries</Label>
            <h2>{topic ? `Enquire about ${topic}.` : "Email our team."}</h2>
            <p>
              The button opens your email app to write to{" "}
              <strong>info@onnanunity.com</strong>. You can also copy the
              address and paste it into your email service.
            </p>
            <div className="actions">
              <a className="btn" href={emailLink}>
                Email our team
                <Mail size={18} aria-hidden="true" />
              </a>
              <CopyEmail />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
