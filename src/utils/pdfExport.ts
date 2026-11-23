
import jsPDF from "jspdf";

// ─── Theme ────────────────────────────────────────────────────────────────

const C = {
  violet: [124, 58, 237] as [number, number, number],
  violetLight: [237, 233, 254] as [number, number, number],
  indigo: [79, 70, 229] as [number, number, number],
  slate900: [15, 23, 42] as [number, number, number],
  slate700: [51, 65, 85] as [number, number, number],
  slate500: [100, 116, 139] as [number, number, number],
  slate300: [203, 213, 225] as [number, number, number],
  slate100: [241, 245, 249] as [number, number, number],
  white: [255, 255, 255] as [number, number, number],
  emerald: [5, 150, 105] as [number, number, number],
  emeraldLight: [209, 250, 229] as [number, number, number],
  amber: [217, 119, 6] as [number, number, number],
  amberLight: [254, 243, 199] as [number, number, number],
  rose: [225, 29, 72] as [number, number, number],
  roseLight: [255, 228, 230] as [number, number, number],
};

const PAGE = {
  margin: 16,
  width: 210,
  height: 297,
  contentWidth: 178,
};

// ─── Types ───────────────────────────────────────────────────────────────

interface CampaignMeta {
  keywords: string[];
  platforms: string[];
  start_date: string;
  end_date: string;
}

interface TopicCluster {
  topic: string;
  frequency: number;
  replyable: boolean;
  average_sentiment: number;
  reply_suggestions: {
    ai_reply: string;
    mention_list: string;
  };
}

interface IntelligenceData {
  consensus_signal: string;
  friction_dissent: {
    type: string;
    summary: string;
    explanation: string;
  };
  detected_patterns: string[];
  overall_sentiment: {
    emotional_split: string;
    agreement_on_fact: string;
  };
  linguistic_signals: Array<{
    phrase: string;
    literal_meaning: string;
    social_meaning: string;
  }>;
  recommended_actions: Array<{
    owner: string;
    action: string;
    timeline: string;
  }>;
  engagement_integrity: {
    classification: string;
    language_signal: string;
    reasoning_density: string;
  };
  executive_implication: {
    monitor_next: string;
    risk_or_opportunity: string;
    decision_makers_should_understand: string;
  };
  key_hypotheses: Array<{
    hypothesis: string;
    driver_title: string;
    evidence_excerpt: string;
  }>;
}

// ─── Helpers ─────────────────────────────────────────────────────────────

// jsPDF's standard fonts support Latin/WinAnsi text.
// Normalize common typography and remove unsupported emoji characters.
function cleanText(value: unknown): string {
  return String(value ?? "")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\u2026/g, "...")
    .replace(/\u00A0/g, " ")
    .replace(/[\u{1F000}-\u{1FAFF}]/gu, "")
    .replace(/[\u{2600}-\u{27BF}]/gu, "")
    .replace(/[^\u0000-\u00FF]/g, "");
}

function sentimentColor(score: number) {
  if (score >= 0) return C.emerald;
  if (score >= -0.4) return C.amber;
  return C.rose;
}

function sentimentLabel(score: number) {
  if (score >= 0.3) return "Positive";
  if (score >= -0.3) return "Neutral";
  if (score >= -0.6) return "Mixed";
  return "Negative";
}

function formatDate(date: string): string {
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime())
    ? date
    : parsed.toLocaleDateString();
}

function campaignDate(meta: CampaignMeta): string {
  return `${formatDate(meta.start_date)} - ${formatDate(meta.end_date)}`;
}

// ─── PDF Document Builder ────────────────────────────────────────────────

class PDFReport {
  doc: jsPDF;
  y = 0;
  readonly width: number;
  readonly height: number;
  readonly margin = PAGE.margin;
  readonly contentWidth = PAGE.contentWidth;
  readonly title: string;

  constructor(
    title: string,
    subtitle: string,
    keywords: string[] = []
  ) {
    this.doc = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
      compress: true,
    });

    this.width = this.doc.internal.pageSize.getWidth();
    this.height = this.doc.internal.pageSize.getHeight();
    this.title = title;

    this.doc.setProperties({
      title,
      subject: subtitle,
      creator: "SocialInsight",
      author: "SocialInsight",
    });

    this.drawHeader(subtitle, keywords);
    this.y = 43;
  }

  private drawHeader(
    subtitle: string,
    keywords: string[] = [],
    continuation = false
  ) {
    const d = this.doc;

    if (!continuation) {
      d.setFillColor(...C.slate900);
      d.rect(0, 0, this.width, 34, "F");

      d.setFillColor(...C.violet);
      d.rect(0, 36, this.width, 3, "F");

      d.setFont("helvetica", "normal");
      d.setFontSize(8);
      d.setTextColor(180, 180, 200);
      d.text("SOCIALINSIGHT  |  CAMPAIGN INTELLIGENCE", this.margin, 10);

      d.setFont("helvetica", "bold");
      d.setFontSize(19);
      d.setTextColor(...C.white);

      const titleLines = d.splitTextToSize(
        cleanText(this.title),
        this.contentWidth
      );
      d.text(titleLines.slice(0, 2), this.margin, 21);

      d.setFont("helvetica", "normal");
      d.setFontSize(8);
      d.setTextColor(200, 200, 215);
      d.text(cleanText(subtitle), this.margin, 29);

      let keywordY = 44;

      if (keywords.length) {
        d.setFontSize(8);
        d.setTextColor(...C.violet);

        const keywordText = keywords
          .map((k) => `#${cleanText(k)}`)
          .join("  ");

        const lines = d.splitTextToSize(
          keywordText,
          this.contentWidth
        );

        d.text(lines.slice(0, 2), this.margin, keywordY);
      }
    } else {
      d.setFont("helvetica", "bold");
      d.setFontSize(9);
      d.setTextColor(...C.slate900);
      d.text(cleanText(this.title), this.margin, 12);

      d.setDrawColor(...C.slate300);
      d.line(
        this.margin,
        16,
        this.width - this.margin,
        16
      );
    }
  }

  private addPage() {
    this.doc.addPage();
    this.drawHeader("", [], true);
    this.y = 25;
  }

  ensureSpace(required: number) {
    if (this.y + required > this.height - 19) {
      this.addPage();
    }
  }

  private wrap(value: unknown, width: number): string[] {
    const text = cleanText(value);
    if (!text.trim()) return [];

    return this.doc.splitTextToSize(text, width) as string[];
  }

heading(title: string, color = C.violet) {
  this.doc.setFont("helvetica", "bold");
  this.doc.setFontSize(14);

  const textWidth = this.contentWidth - 8;
  const lines = this.wrap(title, textWidth);

  if (!lines.length) return;

  const lineHeight = 14 * 0.352778 * 1.25;
  const headingHeight = Math.max(11, lines.length * lineHeight + 4);

  this.ensureSpace(headingHeight + 3);

  this.doc.setDrawColor(...color);
  this.doc.setLineWidth(0.7);
  this.doc.line(
    this.margin,
    this.y + 2,
    this.margin + 5,
    this.y + 2
  );

  this.doc.setFont("helvetica", "bold");
  this.doc.setFontSize(14);
  this.doc.setTextColor(...C.slate900);

  this.doc.text(
    lines,
    this.margin + 8,
    this.y + 3,
    { lineHeightFactor: 1.25 }
  );

  this.y += headingHeight;
}

  
paragraph(
  value: unknown,
  options: {
    fontSize?: number;
    color?: [number, number, number];
    bold?: boolean;
    indent?: number;
    width?: number;
    gap?: number;
  } = {}
) {
  const {
    fontSize = 10,
    color = C.slate700,
    bold = false,
    indent = 0,
    gap = 4,
  } = options;

  // Set font before calculating line widths.
  this.doc.setFont("helvetica", bold ? "bold" : "normal");
  this.doc.setFontSize(fontSize);

  const availableWidth = this.contentWidth - indent;

  const textWidth = Math.min(
    options.width ?? availableWidth,
    availableWidth
  );

  const lines = this.wrap(value, textWidth);

  if (!lines.length) return;

  const lineHeight = fontSize * 0.352778 * 1.45;
  const bottomLimit = this.height - 19;
  const textX = this.margin + indent;

  this.doc.setTextColor(...color);

  let index = 0;

  while (index < lines.length) {
    const availableHeight = bottomLimit - this.y;
    const linesFit = Math.floor(availableHeight / lineHeight);

    if (linesFit <= 0) {
      this.addPage();
      continue;
    }

    const chunk = lines.slice(index, index + linesFit);

    this.doc.text(
      chunk,
      textX,
      this.y + fontSize * 0.35,
      {
        lineHeightFactor: 1.45,
      }
    );

    this.y += chunk.length * lineHeight;
    index += chunk.length;

    if (index < lines.length) {
      this.addPage();
    }
  }

  this.y += gap;
}


  label(value: string, color = C.slate500) {
    this.ensureSpace(8);

    this.doc.setFont("helvetica", "bold");
    this.doc.setFontSize(7.5);
    this.doc.setTextColor(...color);

    this.doc.text(
      cleanText(value).toUpperCase(),
      this.margin,
      this.y + 3
    );

    this.y += 7;
  }

  bullet(value: unknown, color = C.slate700) {
    this.ensureSpace(8);

    this.doc.setFillColor(...C.violet);
    this.doc.circle(this.margin + 1.5, this.y + 2.1, 0.7, "F");

    this.paragraph(value, {
      color,
      indent: 5,
      width: this.contentWidth - 5,
      gap: 2,
    });
  }

  
card(
  title: string,
  body: unknown,
  options: {
    background?: [number, number, number];
    accent?: [number, number, number];
  } = {}
) {
  const background = options.background ?? C.slate100;
  const accent = options.accent ?? C.violet;

  const fontSize = 9.5;
  const lineHeight = fontSize * 0.352778 * 1.4;
  const topPadding = 12;
  const bottomPadding = 5;
  const leftPadding = 5;
  const bottomLimit = this.height - 19;

  this.doc.setFont("helvetica", "normal");
this.doc.setFontSize(fontSize);

const lines = this.wrap(body, this.contentWidth - 14);

  let index = 0;
  let firstPage = true;

  while (index < lines.length || firstPage) {
    // Reserve enough space for the card title and at least
    // one line of content.
    if (bottomLimit - this.y < topPadding + lineHeight + bottomPadding) {
      this.addPage();
    }

    const available = bottomLimit - this.y;

    const maxLines = Math.max(
      1,
      Math.floor(
        (available - topPadding - bottomPadding) / lineHeight
      )
    );

    const chunk = lines.slice(index, index + maxLines);

    const cardHeight =
      topPadding +
      chunk.length * lineHeight +
      bottomPadding;

    this.doc.setFillColor(...background);

    this.doc.roundedRect(
      this.margin,
      this.y,
      this.contentWidth,
      cardHeight,
      2,
      2,
      "F"
    );

    this.doc.setFillColor(...accent);

    this.doc.rect(
      this.margin,
      this.y + 2,
      1,
      cardHeight - 4,
      "F"
    );

    this.doc.setFont("helvetica", "bold");
    this.doc.setFontSize(8.5);
    this.doc.setTextColor(...accent);

    const heading = firstPage
      ? title
      : `${title} (continued)`;

    this.doc.text(
      cleanText(heading),
      this.margin + leftPadding,
      this.y + 6
    );

    if (chunk.length) {
      this.doc.setFont("helvetica", "normal");
      this.doc.setFontSize(fontSize);
      this.doc.setTextColor(...C.slate700);

      this.doc.text(
        chunk,
        this.margin + leftPadding,
        this.y + topPadding,
        { lineHeightFactor: 1.4 }
      );
    }

    this.y += cardHeight + 4;
    index += chunk.length;
    firstPage = false;

    if (index < lines.length) {
      this.addPage();
    }
  }
}

  keyValue(title: string, value: unknown) {
    this.ensureSpace(13);

    this.doc.setFont("helvetica", "bold");
    this.doc.setFontSize(8);
    this.doc.setTextColor(...C.slate500);
    this.doc.text(cleanText(title), this.margin, this.y + 3);

    this.y += 5;

    this.paragraph(value, { fontSize: 9 });
  }

  divider() {
    this.ensureSpace(5);

    this.doc.setDrawColor(...C.slate300);
    this.doc.setLineWidth(0.2);
    this.doc.line(
      this.margin,
      this.y,
      this.width - this.margin,
      this.y
    );

    this.y += 5;
  }

  sentiment(score: number) {
    const color = sentimentColor(score);
    const value = Math.max(0, Math.min(100, ((score + 1) / 2) * 100));

    this.ensureSpace(13);

    this.doc.setFillColor(...C.slate300);
    this.doc.roundedRect(
      this.margin,
      this.y,
      120,
      2,
      1,
      1,
      "F"
    );

    this.doc.setFillColor(...color);
    this.doc.roundedRect(
      this.margin,
      this.y,
      120 * value / 100,
      2,
      1,
      1,
      "F"
    );

    this.doc.setFont("helvetica", "bold");
    this.doc.setFontSize(8);
    this.doc.setTextColor(...color);
    this.doc.text(
      `${score.toFixed(2)} - ${sentimentLabel(score)}`,
      this.margin + 124,
      this.y + 2
    );

    this.y += 8;
  }

  finish(filename: string) {
    const total = this.doc.getNumberOfPages();

    for (let page = 1; page <= total; page++) {
      this.doc.setPage(page);

      this.doc.setDrawColor(...C.slate300);
      this.doc.setLineWidth(0.2);
      this.doc.line(
        this.margin,
        this.height - 13,
        this.width - this.margin,
        this.height - 13
      );

      this.doc.setFont("helvetica", "normal");
      this.doc.setFontSize(7);
      this.doc.setTextColor(...C.slate500);

      this.doc.text(
        "SocialInsight | Campaign Report",
        this.margin,
        this.height - 8
      );

      this.doc.text(
        `Page ${page} of ${total}`,
        this.width - this.margin,
        this.height - 8,
        { align: "right" }
      );
    }

    this.doc.save(filename);
  }
}

// ─── Topics PDF ──────────────────────────────────────────────────────────

export async function downloadTopicsPDF(
  clusters: TopicCluster[],
  meta: CampaignMeta
) {
  const report = new PDFReport(
    "Topic Clusters",
    `${meta.platforms.join(", ").toUpperCase()} | ${campaignDate(meta)}`,
    meta.keywords
  );

  report.heading(`${clusters.length} Topics Identified`);

  clusters.forEach((cluster, index) => {
    report.label(`Cluster ${index + 1}`);

    report.paragraph(cluster.topic, {
      fontSize: 11,
      bold: true,
      color: C.slate900,
    });

    report.paragraph(
      `${cluster.frequency} posts | ${
        cluster.replyable ? "Replyable" : "Not replyable"
      }`
    );

    report.sentiment(cluster.average_sentiment);

    if (cluster.reply_suggestions?.ai_reply) {
      report.label("AI Reply Suggestion", C.violet);
      report.card(
        "Suggested response",
        cluster.reply_suggestions.ai_reply,
        {
          background: C.violetLight,
          accent: C.violet,
        }
      );
    }

    if (cluster.reply_suggestions?.mention_list) {
      report.label("Mention List");

      report.paragraph(
        cluster.reply_suggestions.mention_list
          .split(/\s+/)
          .filter(Boolean)
          .map((handle) => `@${handle}`)
          .join("  "),
        { color: C.violet }
      );
    }

    report.divider();
  });

  report.finish(`campaign-topics-${Date.now()}.pdf`);
}

// ─── Intelligence PDF ────────────────────────────────────────────────────

export async function downloadIntelligencePDF(
  data: IntelligenceData,
  meta: CampaignMeta
) {
  const report = new PDFReport(
    "Strategic Intelligence Report",
    campaignDate(meta),
    meta.keywords
  );

  // Consensus
  report.heading("Consensus Signal");
  report.card(
    "Main consensus",
    data.consensus_signal,
    {
      background: C.violetLight,
      accent: C.violet,
    }
  );

  // Patterns
  report.heading("Detected Patterns");

  (data.detected_patterns ?? []).forEach((pattern) => {
    report.bullet(
      pattern.replace(/[\[\]]/g, "")
    );
  });

  // Overall sentiment
  report.heading("Overall Sentiment");

  report.keyValue(
    "EMOTIONAL SPLIT",
    data.overall_sentiment?.emotional_split
  );

  report.keyValue(
    "AGREEMENT ON FACT",
    data.overall_sentiment?.agreement_on_fact
  );

  // Integrity
  report.heading("Engagement Integrity");

  report.keyValue(
    "CLASSIFICATION",
    data.engagement_integrity?.classification
  );

  report.keyValue(
    "LANGUAGE SIGNAL",
    data.engagement_integrity?.language_signal
  );

  report.keyValue(
    "REASONING DENSITY",
    data.engagement_integrity?.reasoning_density
  );

  // Friction and dissent
  report.heading("Friction & Dissent", C.amber);

  report.card(
    data.friction_dissent?.type || "Friction detected",
    data.friction_dissent?.summary,
    {
      background: C.amberLight,
      accent: C.amber,
    }
  );

  report.paragraph(
    data.friction_dissent?.explanation
  );

  // Hypotheses
  report.heading("Key Hypotheses");

  (data.key_hypotheses ?? []).forEach((hypothesis, index) => {
    report.label(
      `Hypothesis ${index + 1} | ${hypothesis.driver_title}`,
      C.violet
    );

    report.paragraph(hypothesis.hypothesis, {
      fontSize: 10,
      bold: true,
      color: C.slate900,
    });

    report.card(
      "Evidence excerpt",
      hypothesis.evidence_excerpt,
      {
        background: C.slate100,
        accent: C.slate500,
      }
    );
  });

  // Linguistic signals
  report.heading("Linguistic Signals");

  (data.linguistic_signals ?? []).forEach((signal) => {
    report.paragraph(signal.phrase, {
      fontSize: 10,
      bold: true,
      color: C.slate900,
    });

    report.keyValue(
      "LITERAL MEANING",
      signal.literal_meaning
    );

    report.keyValue(
      "SOCIAL MEANING",
      signal.social_meaning
    );

    report.divider();
  });

  // Recommended actions
  report.heading("Recommended Actions");

  const groups: Record<
    string,
    IntelligenceData["recommended_actions"]
  > = {};

  (data.recommended_actions ?? []).forEach((action) => {
    const timeline = action.timeline || "Unspecified";

    if (!groups[timeline]) {
      groups[timeline] = [];
    }

    groups[timeline].push(action);
  });

  Object.entries(groups).forEach(([timeline, actions]) => {
    report.label(timeline, C.indigo);

    actions.forEach((action) => {
      report.paragraph(action.owner, {
        fontSize: 8,
        bold: true,
        color: C.violet,
      });

      report.bullet(action.action);
    });

    report.divider();
  });

  // Executive implications
  report.heading("Executive Implication");

  report.card(
    "Monitor Next",
    data.executive_implication?.monitor_next,
    {
      background: C.slate100,
      accent: C.indigo,
    }
  );

  report.card(
    "Risk / Opportunity",
    data.executive_implication?.risk_or_opportunity,
    {
      background: C.amberLight,
      accent: C.amber,
    }
  );

  report.card(
    "What Decision Makers Should Understand",
    data.executive_implication?.decision_makers_should_understand,
    {
      background: C.violetLight,
      accent: C.violet,
    }
  );

  report.finish(`campaign-intelligence-${Date.now()}.pdf`);
}

// ─── Article PDF ─────────────────────────────────────────────────────────

function stripMarkdown(value: string): string {
  return value
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\*(.*?)\*/g, "$1")
    .replace(/__(.*?)__/g, "$1")
    .replace(/_(.*?)_/g, "$1")
    .replace(/`(.*?)`/g, "$1")
    .replace(/\[(.*?)\]\((.*?)\)/g, "$1 ($2)");
}

export async function downloadArticlePDF(
  articleMarkdown: string,
  meta: CampaignMeta
) {
  const report = new PDFReport(
    "Campaign Article",
    campaignDate(meta),
    meta.keywords
  );

  const lines = articleMarkdown.split("\n");

  lines.forEach((line) => {
    const trimmed = line.trim();

    if (!trimmed) {
      report.y += 2;
      return;
    }

    if (trimmed === "---") {
      report.divider();
      return;
    }

    if (trimmed.startsWith("### ")) {
      report.paragraph(
        stripMarkdown(trimmed.slice(4)),
        {
          fontSize: 10,
          bold: true,
          color: C.slate700,
          gap: 4,
        }
      );
      return;
    }

    if (trimmed.startsWith("## ")) {
      report.heading(
        stripMarkdown(trimmed.slice(3))
      );
      return;
    }

  if (trimmed.startsWith("# ")) {
    report.paragraph(
      stripMarkdown(trimmed.slice(2)),
      {
        fontSize: 19,
        bold: true,
        color: C.slate900,
        gap: 5,
      }
    );
    return;
  }

    if (/^[-*]\s/.test(trimmed)) {
      report.bullet(
        stripMarkdown(trimmed.replace(/^[-*]\s/, ""))
      );
      return;
    }

    if (/^\|/.test(trimmed)) {
      // Existing simplified Markdown table handling:
      // table rows are intentionally skipped.
      return;
    }

    report.paragraph(stripMarkdown(trimmed), {
      fontSize: 11,
      gap: 4,
    });
  });

  report.finish(`campaign-article-${Date.now()}.pdf`);
}
