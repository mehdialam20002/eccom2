import { ContactForm } from "@/components/contact/contact-form";
import { PageHero } from "@/components/ui/page-hero";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("Contact");

export default function ContactPage() {
  return (
    <div className="pb-20">
      <PageHero
        eyebrow="Contact"
        title="Talk to the styling and support desk."
        description="A complete commerce site needs service pages too. This page supports customer trust and pre-purchase questions."
      />
      <section className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[0.75fr_1.25fr] lg:px-10">
        <div className="rounded-[2.3rem] bg-[#201a16] p-8 text-white">
          <p className="text-xs uppercase tracking-[0.3em] text-white/45">Reach Us</p>
          <div className="mt-8 space-y-6">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-white/45">Email</p>
              <p className="mt-2">support@atelierco.com</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-white/45">Phone</p>
              <p className="mt-2">+91 22 5555 0198</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-white/45">Studio</p>
              <p className="mt-2">Lower Parel, Mumbai</p>
            </div>
          </div>
        </div>
        <ContactForm />
      </section>
    </div>
  );
}
