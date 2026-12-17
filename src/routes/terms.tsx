import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { CONSENT_VERSION, ESTIMATE_DISCLAIMER } from "@/lib/estimate-request";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [
    { title: "Quotation Terms & Contact Consent — Ledanie Construction" },
    { name: "description", content: "Terms for Ledanie's free construction estimate, project contact consent and use of your details." },
    { property: "og:title", content: "Quotation Terms — Ledanie Construction" },
    { property: "og:description", content: "Understand your ballpark estimate and how Ledanie can contact you about your project." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Terms,
});

function Terms() {
  return <><PageHeader eyebrow="Quotation & contact" title="Quotation terms" subtitle="Your estimate, your project, your choice." />
    <section className="container-x pb-24"><div className="max-w-[760px] space-y-9 text-[15px] leading-7">
      <p className="text-stone">Version {CONSENT_VERSION}</p>
      <div><h2 className="text-xl font-medium">A free, indicative estimate</h2><p className="mt-3 text-stone">{ESTIMATE_DISCLAIMER} Your PDF is not a binding quotation or a construction contract. Requesting it creates no payment obligation.</p></div>
      <div><h2 className="text-xl font-medium">Permission to discuss your project</h2><p className="mt-3 text-stone">By checking the consent box and submitting, you allow Ledanie Construction to call or message the number you provide, including on WhatsApp, about your estimate, quotation and project. This does not subscribe you to unrelated marketing. You can withdraw this permission by telling our team.</p></div>
      <div><h2 className="text-xl font-medium">Your details</h2><p className="mt-3 text-stone">Your name, phone number, project specifications, calculated estimate and consent record are stored privately to handle your request. A quotation request notification is sent to the project owner. Your details are not published on this website. Contact {SITE.email} or {SITE.phoneDisplay} to ask about your information or withdraw contact consent.</p></div>
      <div><h2 className="text-xl font-medium">WhatsApp</h2><p className="mt-3 text-stone">The WhatsApp button opens WhatsApp with your estimate ready to send. You decide whether to send it; downloading your PDF does not automatically send a WhatsApp message.</p></div>
    </div></section></>;
}