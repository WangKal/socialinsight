import { ArrowLeft, ChevronRight, ShieldCheck } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { MobileBrand } from "@/components/MobileBrand";

type LegalSection = {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

const privacySections: LegalSection[] = [
  {
    id: "privacy-introduction",
    title: "1. Introduction",
    paragraphs: [
      "SocialInsight is an audience intelligence platform provided by Servitium Enterprise. This Privacy Policy explains how we collect, use, store and protect information when you use our website, browser extension and related services.",
      "By using SocialInsight, you acknowledge the practices described in this policy.",
    ],
  },
  {
    id: "information-we-collect",
    title: "2. Information we collect",
    paragraphs: ["We collect only the information reasonably required to provide and improve the service."],
    bullets: [
      "Account information, including your name, email address and organisation.",
      "Public content submitted for analysis, such as posts, replies, URLs and timestamps.",
      "Usage information, including analysis history, credit usage and feature interactions.",
      "Technical information, such as browser type, device information, IP address and service logs.",
      "Information you provide when requesting a demonstration, support or other communication.",
    ],
  },
  {
    id: "how-we-use-information",
    title: "3. How we use information",
    bullets: [
      "Provide, operate and maintain SocialInsight.",
      "Process public conversation data and generate audience intelligence.",
      "Authenticate accounts, manage subscriptions, credits and payments.",
      "Respond to support requests and communicate important service updates.",
      "Improve product performance, reliability, safety and user experience.",
      "Comply with legal obligations and protect the rights of our users and organisation.",
    ],
  },
  {
    id: "public-platform-data",
    title: "4. Public platform data",
    paragraphs: [
      "SocialInsight analyses publicly accessible content from supported third-party platforms. This may include public usernames, posts, replies, engagement information and timestamps.",
      "We do not control the accuracy, continued availability or privacy practices of third-party platforms. Content may be changed or removed by its original author or platform.",
    ],
  },
  {
    id: "sharing",
    title: "5. How information is shared",
    paragraphs: [
      "We do not sell or rent personal information. We may share information with trusted service providers that help us host, secure, operate or process payments for the service. These providers may only use information as required to perform services for us.",
      "We may also disclose information where required by law, to enforce our agreements, or to protect the rights, safety and security of SocialInsight, our users or others.",
    ],
  },
  {
    id: "retention-security",
    title: "6. Retention and security",
    paragraphs: [
      "We retain information only for as long as necessary to provide the service, satisfy legal requirements, resolve disputes and enforce agreements.",
      "We use reasonable administrative, technical and organisational safeguards. However, no internet-based system can guarantee absolute security.",
    ],
  },
  {
    id: "your-rights",
    title: "7. Your choices and rights",
    paragraphs: [
      "Depending on your location, you may have the right to request access to, correction of, or deletion of your personal information. You may also object to or request limits on certain processing.",
      "You can sign out of your account, remove the browser extension or contact us to exercise an applicable right. We may need to verify your identity before completing a request.",
    ],
  },
  {
    id: "cookies",
    title: "8. Cookies and local storage",
    paragraphs: [
      "We use cookies and browser storage for authentication, session management, preferences and essential service functionality. Disabling these technologies may prevent parts of SocialInsight from working correctly.",
    ],
  },
  {
    id: "children-changes",
    title: "9. Children and policy changes",
    paragraphs: [
      "SocialInsight is not intended for children under 18, and we do not knowingly collect their personal information.",
      "We may update this policy as the service or applicable requirements change. The latest version will always appear on this page with its effective date.",
    ],
  },
  {
    id: "privacy-contact",
    title: "10. Contact us",
    paragraphs: [
      "For privacy questions or requests, contact support@servitium.enterprise.",
    ],
  },
];

const termsSections: LegalSection[] = [
  {
    id: "terms-acceptance",
    title: "1. Acceptance of terms",
    paragraphs: [
      "These Terms & Conditions govern your access to and use of SocialInsight. By creating an account, installing the browser extension or using the service, you agree to these terms. If you do not agree, do not use the service.",
    ],
  },
  {
    id: "service-description",
    title: "2. Service description",
    paragraphs: [
      "SocialInsight provides tools for capturing and analysing publicly accessible digital conversations. Features may include sentiment analysis, narrative intelligence, topic detection, audience insights, reporting and promotional analysis.",
      "We may improve, change, suspend or discontinue parts of the service. We will make reasonable efforts to communicate material changes where appropriate.",
    ],
  },
  {
    id: "accounts",
    title: "3. Accounts and security",
    bullets: [
      "Provide accurate account information and keep it up to date.",
      "Keep your credentials confidential and do not share access without authorisation.",
      "Notify us promptly if you suspect unauthorised account activity.",
      "Accept responsibility for activity performed through your account.",
    ],
  },
  {
    id: "acceptable-use",
    title: "4. Acceptable use",
    paragraphs: ["You may only use SocialInsight lawfully and for content you are permitted to access or analyse. You must not:"],
    bullets: [
      "Use the service to violate privacy, intellectual property or other legal rights.",
      "Attempt to bypass security, access restrictions, rate limits or platform safeguards.",
      "Upload malicious code or interfere with the operation of the service.",
      "Use insights to harass, discriminate against or cause harm to an individual or group.",
      "Misrepresent analysis results or present automated findings as guaranteed facts.",
    ],
  },
  {
    id: "third-party-platforms",
    title: "5. Third-party platforms",
    paragraphs: [
      "SocialInsight is not affiliated with or endorsed by the third-party social platforms it supports. Your use of those platforms remains subject to their own terms and policies.",
      "Platform changes may affect content availability or service functionality. We are not responsible for third-party outages, restrictions, removed content or inaccurate source data.",
    ],
  },
  {
    id: "analysis",
    title: "6. Analysis and decision-making",
    paragraphs: [
      "Audience intelligence and automated analysis are provided for informational purposes. Results may contain errors, omissions or uncertainty and should be reviewed in context.",
      "You remain responsible for decisions made using SocialInsight and should apply appropriate human judgement, particularly in legal, employment, financial, public policy or other high-impact contexts.",
    ],
  },
  {
    id: "payments",
    title: "7. Credits, payments and refunds",
    paragraphs: [
      "Paid features may be offered through subscriptions or usage credits. Current pricing, currency, limits and renewal terms will be displayed before purchase.",
      "Payments may be processed by third-party providers. Unless required by law, refunds are discretionary and generally limited to verified technical failures or billing errors.",
    ],
  },
  {
    id: "promotions",
    title: "8. Promotion features",
    paragraphs: [
      "Promotion tools may help analyse public participation or apply creator-defined winner criteria. Promotion creators are solely responsible for legality, rules, communications, winner verification and prize fulfilment.",
      "SocialInsight does not guarantee a promotion, participant, prize or transaction and is not responsible for disputes between creators and participants.",
    ],
  },
  {
    id: "intellectual-property",
    title: "9. Intellectual property",
    paragraphs: [
      "SocialInsight, including its software, interface, branding and original content, is owned by Servitium Enterprise or its licensors. These terms grant you a limited, non-exclusive and revocable right to use the service.",
      "You retain rights to content you lawfully submit. You grant us the limited permission required to process that content and provide the requested service.",
    ],
  },
  {
    id: "disclaimers",
    title: "10. Disclaimers and liability",
    paragraphs: [
      "The service is provided on an “as is” and “as available” basis. To the extent permitted by law, we disclaim implied warranties and do not guarantee uninterrupted availability, complete accuracy or fitness for a particular purpose.",
      "To the maximum extent permitted by law, Servitium Enterprise will not be liable for indirect, incidental, special or consequential loss arising from use of the service, source content, third-party platforms or decisions based on analysis results.",
    ],
  },
  {
    id: "termination",
    title: "11. Suspension and termination",
    paragraphs: [
      "You may stop using SocialInsight at any time. We may suspend or terminate access where these terms are breached, payment is overdue, use creates security or legal risk, or continued operation is no longer practicable.",
    ],
  },
  {
    id: "governing-contact",
    title: "12. General terms and contact",
    paragraphs: [
      "If any provision is found unenforceable, the remaining provisions continue in effect. A failure to enforce a provision is not a waiver of it. These terms form the entire agreement concerning your use of SocialInsight unless a separate written agreement applies.",
      "For questions about these terms, contact support@servitium.enterprise.",
    ],
  },
];

function LegalDocument({
  eyebrow,
  title,
  introduction,
  sections,
}: {
  eyebrow: string;
  title: string;
  introduction: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <section className="border-b border-[#E5E5E5] bg-[#F7F7F7] px-6 pb-14 pt-16 sm:pb-20 sm:pt-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C2622A]">
            <ShieldCheck className="h-4 w-4" />
            {eyebrow}
          </div>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight text-[#222222] sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#666666] sm:text-lg">{introduction}</p>
          <p className="mt-7 text-xs font-medium text-[#888888]">Effective date: 25 June 2025</p>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-14 lg:grid-cols-[250px_minmax(0,1fr)] lg:py-20">
        <aside className="hidden lg:block">
          <nav className="sticky top-28 rounded-2xl border border-[#E5E5E5] bg-[#FAFAFA] p-4" aria-label={`${title} contents`}>
            <p className="px-3 pb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#888888]">On this page</p>
            {sections.map((section) => (
              <a key={section.id} href={`#${section.id}`} className="group flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-xs font-medium leading-snug text-[#666666] transition-colors hover:bg-white hover:text-[#C2622A]">
                <span>{section.title.replace(/^\d+\.\s/, "")}</span>
                <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
              </a>
            ))}
          </nav>
        </aside>

        <main className="min-w-0">
          <div className="space-y-12">
            {sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-28 border-b border-[#E5E5E5] pb-12 last:border-0">
                <h2 className="text-2xl font-bold text-[#222222]">{section.title}</h2>
                {section.paragraphs && (
                  <div className="mt-5 space-y-4">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="text-[15px] leading-7 text-[#555555]">{paragraph}</p>
                    ))}
                  </div>
                )}
                {section.bullets && (
                  <ul className="mt-5 space-y-3">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3 text-[15px] leading-7 text-[#555555]">
                        <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C2622A]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </main>
      </div>
    </>
  );
}

export default function Terms() {
  const location = useLocation();
  const isPrivacy = location.pathname === "/privacy";

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
      <header className="safe-header sticky top-0 z-50 border-b border-[#E5E5E5] bg-white/95 backdrop-blur-xl">
        <div className="safe-header-content mx-auto flex max-w-6xl items-center justify-between gap-4 py-3 sm:py-4">
          <Link to="/" aria-label="SocialInsight home">
            <MobileBrand />
          </Link>
          <Link to="/" className="inline-flex items-center gap-2 text-xs font-semibold text-[#666666] transition-colors hover:text-[#C2622A] sm:text-sm">
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
        </div>
      </header>

      <div className="border-b border-[#E5E5E5] bg-white">
        <div className="mx-auto flex max-w-6xl gap-2 px-6 py-3">
          <Link to="/privacy" className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${isPrivacy ? "bg-[#222222] text-white" : "text-[#666666] hover:bg-[#F7F7F7]"}`}>
            Privacy Policy
          </Link>
          <Link to="/terms" className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${!isPrivacy ? "bg-[#222222] text-white" : "text-[#666666] hover:bg-[#F7F7F7]"}`}>
            Terms & Conditions
          </Link>
        </div>
      </div>

      {isPrivacy ? (
        <LegalDocument
          eyebrow="Your data and privacy"
          title="Privacy Policy"
          introduction="We believe audience intelligence should be built on responsible data practices. This policy explains what SocialInsight collects and how that information is handled."
          sections={privacySections}
        />
      ) : (
        <LegalDocument
          eyebrow="Using SocialInsight"
          title="Terms & Conditions"
          introduction="These terms set out the rules and responsibilities that apply when you use the SocialInsight platform, website and browser extension."
          sections={termsSections}
        />
      )}

      <footer className="bg-[#222222]">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-xs text-[#888888] sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} SocialInsight. All rights reserved.</span>
          <div className="flex gap-5">
            <Link to="/privacy" className="transition-colors hover:text-white">Privacy Policy</Link>
            <Link to="/terms" className="transition-colors hover:text-white">Terms & Conditions</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
