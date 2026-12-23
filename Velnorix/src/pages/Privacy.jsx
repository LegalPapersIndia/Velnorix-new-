import PageHero from "../components/common/PageHero";
import { siteConfig } from "../data/siteConfig";

const sections = [
  {
    title: "Information we collect",
    body: [
      "When you apply for a job or fill a form on this website, we collect the details you provide: your name, phone number, email address, experience, preferred location, your message, and your CV if you upload one.",
      "When you place a dry fruits order, we collect your name, phone number, delivery address (if given) and the items you ordered.",
      "When you send an enquiry through the Contact or Security forms, we collect your name, phone number, email, company name and the message you write.",
    ],
  },
  {
    title: "How we use your information",
    body: [
      "To review your job application, contact you about suitable openings, and match your profile with employers in India and abroad.",
      "To respond to your enquiries and to confirm and deliver your Valley Dry Fruits orders.",
      "We do not sell your personal information.",
    ],
  },
  {
    title: "Who we share it with",
    body: [
      "If you apply for a job, we may share your profile and CV with the employer or hiring partner for that opening.",
      "We use trusted technology providers (for example website hosting, database and file storage services) to run this website. They process data only to provide those services.",
      "We may disclose information if required by law.",
    ],
  },
  {
    title: "How we protect your data",
    body: [
      "Uploaded CVs are stored in private cloud storage and are only accessible to authorised Velnorix staff through the admin panel.",
      "Please do not share sensitive documents such as Aadhaar, PAN or passport copies through the website forms. If we need these, we will ask you separately after your application is shortlisted.",
    ],
  },
  {
    title: "How long we keep it",
    body: [
      "We keep job applications and CVs for as long as needed for recruitment purposes. You can ask us to delete your data at any time.",
    ],
  },
  {
    title: "Your choices",
    body: [
      "You can ask us to show, correct or delete the personal information we hold about you, or withdraw your consent, by contacting us using the details below.",
    ],
  },
  {
    title: "Cookies and local storage",
    body: [
      "This website stores your shopping cart on your own device (browser local storage) so that it is still there when you return. We do not use it to track you.",
    ],
  },
];

export default function Privacy() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy"
        highlight="Policy"
        text="How Velnorix Manpower Pvt Ltd collects, uses and protects your information."
        crumb="Privacy Policy"
      />

      <section className="bg-cream pb-20 pt-4 lg:pb-28">
        <div className="mx-auto max-w-3xl px-5 sm:px-6">
          <div className="rounded-3xl border border-navy/5 bg-white p-6 shadow-sm sm:p-10">
            <p className="text-sm text-charcoal/50">Last updated: December 2026</p>

            <div className="mt-6 space-y-9">
              {sections.map((s) => (
                <div key={s.title}>
                  <h2 className="font-display text-xl font-bold text-navy sm:text-2xl">
                    {s.title}
                  </h2>
                  <div className="mt-3 space-y-3">
                    {s.body.map((p) => (
                      <p key={p} className="text-base leading-relaxed text-charcoal/75">
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              ))}

              <div>
                <h2 className="font-display text-xl font-bold text-navy sm:text-2xl">
                  Contact us
                </h2>
                <p className="mt-3 text-base leading-relaxed text-charcoal/75">
                  For any questions about this policy or your data, contact{" "}
                  <span className="font-semibold text-navy">{siteConfig.name}</span> at{" "}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-semibold text-gold-dark underline"
                  >
                    {siteConfig.email}
                  </a>{" "}
                  or visit us at {siteConfig.address}.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}