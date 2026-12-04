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
    id: "privacy-overview",
    title: "1. Overview and our role",
    paragraphs: [
      "Databridge Analytics Ltd (“Databridge,” “we,” “us,” or “our”) is a company registered in the Republic of Kenya and the operator of databridge.co.ke and the SocialInsight platform at socialinsight.co.ke. We process personal data in accordance with the Data Protection Act, 2019 of the Republic of Kenya and the Data Protection (General) Regulations, 2021.",
      "Databridge Analytics Ltd acts as Data Controller for SocialInsight customer registration, authentication, seat and token billing records, platform security logs, and our proprietary de-identification and narrative synthesis architecture.",
      "Where an agency or enterprise customer enters research keywords, initiates manual scrolling and instructs SocialInsight to generate a report for its own mandate, Databridge Analytics Ltd acts as a Data Processor and processes captured public text on that customer's documented instructions to produce de-identified reports.",
    ],
  },
  {
    id: "data-we-collect",
    title: "2. Categories of data we collect",
    paragraphs: [
      "We apply strict data minimisation across SocialInsight and collect only what is required to deliver the service.",
    ],
    bullets: [
      "Customer account and billing data: name, work email address, agency or company name, hashed password credentials, seat or token balances, and payment transaction references. We do not store raw card numbers or M-Pesa PINs.",
      "Research query parameters: target keywords, selected platform (X, Facebook or TikTok), and analysis duration entered in the browser extension or web dashboard.",
      "Public discourse text: unstructured text from publicly visible posts and comment threads captured during your active manual scrolling sessions for generating aggregated Intelligence Reports, “Why” Diagnosis Reports and Topic Clusters.",
    ],
  },
  {
    id: "extension-operation",
    title: "3. Browser extension operation and de-identification",
    paragraphs: [
      "The SocialInsight browser extension activates only after you sign in, enter research parameters, navigate to a supported platform and manually scroll through publicly visible comment feeds.",
      "SocialInsight does not display usernames, handles, profile photos or commenter identities in reports. Account handles, profile URLs and direct contact identifiers such as inline mentions, email addresses and phone numbers are stripped or redacted before narrative synthesis. Reports are produced as aggregated thematic clusters and explanations rather than identifiable transcripts.",
      "Extension data is used solely to provide and improve user-facing narrative analytics and reporting features. We never sell extension data, transfer it to data brokers, or use it for targeted advertising, creditworthiness evaluation or lending decisions.",
    ],
    bullets: [
      "The extension never collects private direct messages, inbox threads, or non-public or closed-group content.",
      "The extension never collects social media passwords, session cookies, or third-party authentication tokens.",
      "The extension never collects financial, banking, health, or browsing history unrelated to your active capture session.",
    ],
  },
  {
    id: "lawful-basis",
    title: "4. Lawful basis and purpose of processing",
    paragraphs: [
      "Under Section 30 of the Kenya Data Protection Act, Databridge Analytics Ltd processes data where necessary to perform our contract with you, pursue legitimate interests safeguarded by de-identification, and comply with legal obligations.",
    ],
    bullets: [
      "Contractual necessity: to authenticate accounts, administer subscriptions and token balances, and deliver requested reports.",
      "Legitimate interests: to transform publicly visible, de-identified social discourse into aggregated narrative intelligence for lawful research and communications auditing.",
      "Legal compliance: to satisfy Kenyan tax, accounting and statutory recordkeeping obligations.",
    ],
  },
  {
    id: "sub-processors",
    title: "5. Sub-processors and cross-border transfers",
    paragraphs: [
      "Databridge Analytics Ltd uses vetted providers for cloud hosting, database infrastructure, payment processing and Large Language Model inference, including services such as OpenRouter and Amazon Bedrock, to cluster topics and diagnose narrative sentiment.",
      "Some cloud and inference servers may be outside Kenya. In accordance with Section 48 of the Kenya Data Protection Act, direct identifiers are stripped or redacted before text batches are transmitted. Data is sent over encrypted TLS channels to providers bound by confidentiality, security and data-protection obligations.",
    ],
  },
  {
    id: "security-retention",
    title: "6. Data security and retention",
    paragraphs: [
      "We maintain appropriate technical and organisational safeguards, including TLS encryption in transit, encryption at rest, hashed credentials, role-based access controls and environment isolation.",
    ],
    bullets: [
      "Account and billing records are retained while your account is active and thereafter only for the statutory period required under Kenyan tax and company law, typically seven years.",
      "Query logs and generated reports are retained while your account remains active so you can access historical deliverables, or permanently deleted within 30 days of a verified account-deletion request.",
    ],
  },
  {
    id: "your-rights",
    title: "7. Your rights under the Kenya Data Protection Act",
    paragraphs: [
      "Subject to statutory exemptions, you have the following rights. To exercise any right, email hello@databridge.co.ke. We may verify your identity and will respond within the statutory timelines in the Data Protection (General) Regulations, 2021.",
    ],
    bullets: [
      "To be informed about how your personal data is collected and processed.",
      "To access a copy of personal data Databridge Analytics Ltd holds about you.",
      "To rectify inaccurate or incomplete account details.",
      "To request erasure where there is no lawful ground for continued retention.",
      "To object to or restrict processing in prescribed circumstances.",
      "To receive account data you provided in a structured, machine-readable format.",
    ],
  },
  {
    id: "complaints",
    title: "8. Complaints to the ODPC",
    paragraphs: [
      "If you believe your data protection rights have been infringed and we have not resolved your concern satisfactorily, you may lodge a complaint with the Office of the Data Protection Commissioner of the Republic of Kenya at www.odpc.go.ke or P.O. Box 30920-00100, Nairobi, Kenya.",
    ],
  },
  {
    id: "privacy-updates-contact",
    title: "9. Updates and privacy contact",
    paragraphs: [
      "Databridge Analytics Ltd may update this Privacy Policy to reflect changes to SocialInsight or Kenyan law. Material changes will be communicated by email or an in-app notice before taking effect.",
      "For privacy questions, data-rights requests or support, contact Databridge Analytics Ltd at hello@databridge.co.ke.",
    ],
  },
];

const termsSections: LegalSection[] = [
  {
    id: "terms-acceptance",
    title: "1. Acceptance of Terms",
    paragraphs: [
      "These Terms of Service form a legally binding contract between Databridge Analytics Ltd, a company incorporated under the Companies Act, 2015 of the Republic of Kenya and operating SocialInsight at socialinsight.co.ke (“Databridge,” “we,” “us,” or “our”), and the person or entity using our services (“Customer,” “you,” or “your”).",
      "By creating an account, logging in through the browser extension, purchasing seats or tokens, or accessing the web platform, you confirm that you have read, understood and agreed to these Terms and our Privacy Policy. If you accept on behalf of an organisation, you represent that you have authority to bind it. If you do not agree, uninstall the extension and discontinue use.",
    ],
  },
  {
    id: "service-description",
    title: "2. Services and user-initiated workflow",
    paragraphs: [
      "SocialInsight is a narrative auditing and audience intelligence product owned and operated by Databridge Analytics Ltd. It transforms publicly visible social media discourse into aggregated, de-identified analytical outputs, including Intelligence Reports, “Why” Diagnosis Reports and Topic Clusters.",
      "Data capture is strictly human-driven and user-initiated. You sign in, specify target keywords, platform and duration, navigate to the selected platform, and manually scroll publicly visible posts and comments. The extension captures visible public comment text only during that active scrolling.",
      "The extension does not covertly scrape in the background, automate scrolling or input, bypass authentication walls, paywalls or private-account restrictions. SocialInsight is designed for thematic and narrative diagnosis, not individual profiling, and excludes commenter identities from reports.",
    ],
  },
  {
    id: "customer-obligations",
    title: "3. Customer obligations and acceptable use",
    paragraphs: [
      "You may use SocialInsight only for lawful business intelligence, communications research, brand auditing and strategic analysis, and only on publicly accessible pages and comment threads. Use on private groups, locked profiles, direct-message inboxes or restricted feeds is prohibited.",
      "Your activity on X, Facebook, TikTok or any other third-party platform remains governed by that platform's terms. You are responsible for ensuring that your browsing and use of SocialInsight comply with applicable laws and platform rules.",
    ],
    bullets: [
      "Do not reverse-engineer, de-anonymise, re-identify or trace a report or insight to an individual commenter or account.",
      "Do not use the service for surveillance, doxxing, harassment, targeted direct marketing, spam, credit or lending decisions, employment screening or unlawful profiling.",
      "Do not decompile, disassemble, reverse-engineer or extract source code, system prompts, parsing rules or underlying datasets.",
      "Do not resell, sublicense or white-label access without a separate written agreement signed by Databridge Analytics Ltd.",
    ],
  },
  {
    id: "third-party-disclaimers",
    title: "4. Independent status and third-party disclaimers",
    paragraphs: [
      "SocialInsight is an independent product operated by Databridge Analytics Ltd. Neither Databridge Analytics Ltd nor SocialInsight is affiliated, associated, authorised, endorsed by, sponsored by or officially connected with Meta Platforms, Inc., X Corp., ByteDance Ltd. or their affiliates. Third-party names and marks belong to their respective owners.",
    ],
  },
  {
    id: "fees",
    title: "5. Fees, subscriptions, tokens and payments",
    paragraphs: [
      "Access is governed by the plan shown at checkout or in an Order Form, including agency or team seat subscriptions billed monthly in advance, standalone diagnosis reports, and pay-as-you-go tokens purchased in advance.",
      "Payments, invoices and statutory tax receipts are issued under Databridge Analytics Ltd. Except where Kenyan consumer law requires otherwise, subscription fees, standalone report fees and consumed tokens are non-refundable once processing begins or a report is generated. Unused pay-as-you-go tokens remain valid for 12 months unless your account is terminated for breach.",
      "Fees exclude VAT, withholding tax and other statutory levies. We may suspend access if an undisputed amount remains unpaid more than seven days after it is due. Unjustified chargebacks after consuming tokens or downloading reports may result in termination, license revocation and recovery of the disputed amount and reasonable costs.",
    ],
  },
  {
    id: "intellectual-property",
    title: "6. Intellectual property and report licensing",
    paragraphs: [
      "Databridge Analytics Ltd retains all rights in the Services, including software code, browser-extension architecture, system prompts, clustering models, trade secrets, copyrights and brand marks associated with SocialInsight and Databridge.",
      "Subject to full payment and compliance with these Terms, Databridge Analytics Ltd grants you a worldwide, perpetual, non-exclusive and non-transferable license to download, reproduce and use generated reports for internal business purposes and client advisory deliverables. We retain rights in underlying aggregated linguistic patterns, statistical insights and platform methodologies.",
    ],
  },
  {
    id: "disclaimers",
    title: "7. Disclaimers, AI notice and force majeure",
    paragraphs: [
      "The Services and reports are provided “AS IS” and “AS AVAILABLE,” without express, implied or statutory warranties, including merchantability, fitness for a particular purpose and non-infringement.",
      "Reports use probabilistic Large Language Models to interpret natural language, local slang, code-switching and sarcasm. They are analytical estimates, not guaranteed factual, financial or legal certainty. You remain responsible for decisions made using them.",
      "We do not control third-party platforms and are not liable for incomplete capture, interruptions or degraded functionality caused by their technical or policy changes. Neither party is liable for delay or failure caused by events beyond reasonable control, excluding payment obligations.",
    ],
  },
  {
    id: "indemnification",
    title: "8. Indemnification",
    paragraphs: [
      "You agree to defend, indemnify and hold harmless Databridge Analytics Ltd, its SocialInsight product division, directors, officers, employees and affiliates from third-party claims, damages, regulatory penalties, losses and reasonable legal costs arising from your breach of the acceptable-use requirements, violation of law or platform terms, or unlawful or misleading use of a report.",
    ],
  },
  {
    id: "liability",
    title: "9. Limitation of liability",
    paragraphs: [
      "To the maximum extent permitted by Kenyan law, neither party is liable for indirect, incidental, special, consequential or punitive damages, or loss of profits, revenue, goodwill or data arising from these Terms or the Services.",
      "Databridge Analytics Ltd's total cumulative liability, whether in contract, tort or otherwise, will not exceed the fees you paid for the Services during the three months immediately preceding the event giving rise to the claim, or KES 10,000 if no fees were paid. Nothing excludes liability that cannot lawfully be excluded.",
    ],
  },
  {
    id: "termination",
    title: "10. Term and termination",
    paragraphs: [
      "Either party may terminate these Terms on 14 days' written notice. Databridge Analytics Ltd may suspend or terminate your account immediately if you breach the acceptable-use requirements, attempt to de-anonymise data or compromise platform security. On termination, your right to use the extension and dashboard ends immediately. Provisions intended by their nature to survive termination remain in effect.",
    ],
  },
  {
    id: "governing-law",
    title: "11. Governing law, disputes and contact",
    paragraphs: [
      "These Terms are governed by the laws of the Republic of Kenya. A dispute must first be referred to good-faith negotiation for 14 days.",
      "A claim within the monetary jurisdiction of the Small Claims Court of Kenya will be resolved before the Small Claims Court in Nairobi. A larger commercial dispute will be finally resolved by a single-arbitrator proceeding in Nairobi administered by the Nairobi Centre for International Arbitration under its then-current rules, in English.",
      "For legal, billing or support questions, contact Databridge Analytics Ltd at hello@databridge.co.ke.",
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
