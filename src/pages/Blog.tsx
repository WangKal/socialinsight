import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Clock3 } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { AuthButtons } from "@/components/AuthButtons";
import { MobileBrand } from "@/components/MobileBrand";
import { useQuery } from "@tanstack/react-query";
import { getPublishedBlogPosts } from "@/services/blog";

type BlogPost = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  intro: string;
  sections: Array<{ heading: string; paragraphs: string[] }>;
  coverImageUrl?: string;
};

const posts: BlogPost[] = [
  {
    slug: "beyond-sentiment-understanding-why",
    category: "Audience Intelligence",
    title: "Beyond sentiment: understanding the why behind public conversation",
    excerpt:
      "Positive, negative and neutral labels are only the beginning. The real value lies in the motivations, context and narratives beneath them.",
    date: "18 June 2025",
    readTime: "6 min read",
    intro:
      "Sentiment scores can tell you the direction of a conversation. They rarely tell you what is driving it. For organisations making consequential decisions, that distinction matters.",
    sections: [
      {
        heading: "A score is a signal, not an explanation",
        paragraphs: [
          "A sudden drop in sentiment may reflect product frustration, a broader social concern, a misunderstood announcement or a fast-moving narrative. The score alone cannot distinguish between them.",
          "Audience intelligence adds the missing context by examining recurring language, emotional cues, conversation clusters and the motivations people express.",
        ],
      },
      {
        heading: "Context changes the decision",
        paragraphs: [
          "When teams understand why an audience is responding in a particular way, they can choose a more relevant response. A communications team might clarify a message, while a product team may need to address a recurring experience.",
          "The goal is not simply to report movement. It is to connect that movement to evidence that supports action.",
        ],
      },
      {
        heading: "Build a richer view of the audience",
        paragraphs: [
          "Combine sentiment with themes, narrative momentum, audience language and changes over time. This creates a more useful picture of what people care about and how those concerns are evolving.",
        ],
      },
    ],
  },
  {
    slug: "early-signals-before-crisis",
    category: "Narrative Intelligence",
    title: "How to spot an emerging narrative before it becomes a crisis",
    excerpt:
      "The earliest warning signs are often small, repeated patterns—not viral moments. Here is what communications teams should look for.",
    date: "10 June 2025",
    readTime: "5 min read",
    intro:
      "Most narratives do not appear fully formed. They begin as scattered questions, shared phrases and recurring concerns that gradually find a common frame.",
    sections: [
      {
        heading: "Watch repetition, not only reach",
        paragraphs: [
          "A low-volume idea repeated across distinct communities can be more meaningful than a single high-reach post. Repetition shows that an interpretation is becoming easier for people to recognise and share.",
          "Track recurring language, common sources of confusion and the communities where a theme is taking hold.",
        ],
      },
      {
        heading: "Look for narrative bridges",
        paragraphs: [
          "Narratives accelerate when a new event connects with an existing concern. These bridges give people a familiar way to interpret unfamiliar information.",
          "Mapping those connections helps teams understand not only what is being said, but why the story is resonating now.",
        ],
      },
      {
        heading: "Respond with proportional clarity",
        paragraphs: [
          "Early insight creates room for a measured response. Clarify facts, address the underlying concern and avoid amplifying a narrative before its trajectory is understood.",
        ],
      },
    ],
  },
  {
    slug: "audience-intelligence-vs-social-listening",
    category: "Strategy",
    title: "Audience intelligence vs. social listening: what is the difference?",
    excerpt:
      "Both begin with public conversation, but they answer very different questions for decision-makers.",
    date: "29 May 2025",
    readTime: "4 min read",
    intro:
      "Social listening is useful for monitoring activity. Audience intelligence goes further by interpreting the people, perceptions and motivations represented in that activity.",
    sections: [
      {
        heading: "Monitoring tells you what happened",
        paragraphs: [
          "Listening tools commonly track mentions, engagement, reach and sentiment. These measures establish the size and direction of a conversation.",
          "They are valuable operational signals, but they can leave strategic teams asking the same question: what does this mean?",
        ],
      },
      {
        heading: "Intelligence builds meaning",
        paragraphs: [
          "Audience intelligence examines themes, narratives, emotional context and expressed motivations. It looks for patterns that explain why an issue matters to an audience.",
          "That additional layer supports communications, brand, customer experience and policy decisions.",
        ],
      },
      {
        heading: "Use both at the right level",
        paragraphs: [
          "Use listening to maintain awareness and intelligence to develop understanding. Together they move a team from observation to informed action.",
        ],
      },
    ],
  },
  {
    slug: "reputation-is-shaped-in-conversation",
    category: "Reputation",
    title: "Your reputation is being shaped in conversations you may not see",
    excerpt:
      "Reputation does not live in a dashboard score. It develops through the stories, experiences and expectations audiences share.",
    date: "21 May 2025",
    readTime: "6 min read",
    intro:
      "Organisational reputation is continuously negotiated in public. Every shared experience can reinforce an existing belief or introduce a new one.",
    sections: [
      {
        heading: "Reputation is a pattern of expectations",
        paragraphs: [
          "People interpret new information through what they already believe about an organisation. This means the same event can produce very different reactions across audience groups.",
          "Understanding those existing expectations is essential to interpreting reputation risk accurately.",
        ],
      },
      {
        heading: "Find the stories beneath the metric",
        paragraphs: [
          "A reputation score compresses many experiences into one number. Explore the recurring stories behind that number: trust, reliability, fairness, quality or responsiveness.",
          "These themes reveal where perception is resilient and where it may be vulnerable.",
        ],
      },
      {
        heading: "Treat insight as an ongoing practice",
        paragraphs: [
          "Reputation intelligence is most useful when observed over time. Track how narratives change, what triggers movement and whether organisational action is reflected in audience conversation.",
        ],
      },
    ],
  },
  {
    slug: "turning-conversation-data-into-action",
    category: "Strategy",
    title: "From conversation data to a decision your team can act on",
    excerpt:
      "A practical framework for moving from a large volume of public comments to a clear, evidence-led recommendation.",
    date: "13 May 2025",
    readTime: "7 min read",
    intro:
      "More data does not automatically produce more clarity. Useful intelligence depends on a disciplined path from discovery to interpretation and action.",
    sections: [
      {
        heading: "Begin with a decision, not a dashboard",
        paragraphs: [
          "Define the question your team needs to answer. A focused question determines which conversations matter and prevents high-volume but irrelevant content from dominating the analysis.",
        ],
      },
      {
        heading: "Separate patterns from examples",
        paragraphs: [
          "Individual posts illustrate a theme; they do not establish one. Look for recurring ideas across sources, audiences and time periods before drawing a conclusion.",
          "Then use representative examples to make the pattern understandable without overstating its prevalence.",
        ],
      },
      {
        heading: "Connect evidence to an action",
        paragraphs: [
          "A strong recommendation identifies what changed, why it matters, who it affects and what the organisation can do next. This is the step that transforms analysis into intelligence.",
        ],
      },
    ],
  },
  {
    slug: "language-culture-and-local-context",
    category: "Research",
    title: "Why language and local context matter in audience analysis",
    excerpt:
      "Slang, code-switching and cultural references carry meaning that generic classification can easily miss.",
    date: "2 May 2025",
    readTime: "5 min read",
    intro:
      "Public conversation is shaped by culture. Words change meaning by community, place and moment, making local context central to reliable interpretation.",
    sections: [
      {
        heading: "Language is more than vocabulary",
        paragraphs: [
          "Tone can be expressed through slang, irony, code-switching and shared references. A literal reading may classify the words correctly while missing the speaker's meaning entirely.",
        ],
      },
      {
        heading: "Context improves confidence",
        paragraphs: [
          "Analysts should examine the conversation surrounding a phrase, the audience using it and how its use changes over time. This reduces the risk of turning cultural nuance into a misleading label.",
          "Human review remains important when language is ambiguous or when findings will support high-stakes decisions.",
        ],
      },
      {
        heading: "Design intelligence for the audience",
        paragraphs: [
          "Strong audience analysis respects how people actually communicate. The closer the analysis is to lived language, the more useful its conclusions become.",
        ],
      },
    ],
  },
];

function PublicHeader() {
  return (
    <header
      className="safe-header fixed inset-x-0 top-0 z-50 border-b border-[#E5E5E5] bg-[#F7F7F7]/95 backdrop-blur-xl"
    >
      <div className="safe-header-content mx-auto flex max-w-6xl items-center justify-between gap-3 py-3 sm:py-4">
        <Link to="/" aria-label="SocialInsight home">
          <MobileBrand />
        </Link>
        <div className="flex min-w-0 items-center justify-end gap-5">
          <Link className="hidden text-sm font-medium text-[#888888] transition-colors hover:text-[#222222] lg:inline-flex" to="/">
            Platform
          </Link>
          <Link className="hidden text-sm font-semibold text-[#C2622A] lg:inline-flex" to="/blog">
            Insights
          </Link>
          <AuthButtons />
        </div>
      </div>
    </header>
  );
}

function ArticleCard({ post, index }: { post: BlogPost; index: number }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div
        className="relative h-44 overflow-hidden border-b border-[#E5E5E5] p-6"
        style={{ background: index % 2 === 0 ? "#222222" : "#F3E9E3" }}
      >
        {post.coverImageUrl && (
          <>
            <img src={post.coverImageUrl} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-black/20" />
          </>
        )}
        <div className="absolute -right-8 -top-10 h-36 w-36 rounded-full border border-[#C2622A]/40" />
        <div className="absolute -right-2 -top-5 h-24 w-24 rounded-full border border-[#C2622A]/60" />
        <div className="absolute bottom-5 left-6 flex items-end gap-1">
          {[28, 50, 38, 74, 58, 92, 66].map((height, barIndex) => (
            <span
              key={barIndex}
              className="w-1.5 rounded-full bg-[#C2622A]"
              style={{ height: `${height}px`, opacity: 0.35 + barIndex * 0.08 }}
            />
          ))}
        </div>
        <span className={`relative z-10 text-[11px] font-semibold uppercase tracking-[0.18em] ${post.coverImageUrl || index % 2 === 0 ? "text-[#FFD0BC]" : "text-[#9F4920]"}`}>
          {post.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-4 flex items-center gap-3 text-[11px] font-medium text-[#888888]">
          <span>{post.date}</span>
          <span className="h-1 w-1 rounded-full bg-[#C2622A]" />
          <span>{post.readTime}</span>
        </div>
        <h2 className="text-xl font-bold leading-snug text-[#222222]">{post.title}</h2>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#666666]">{post.excerpt}</p>
        <Link
          to={`/blog/${post.slug}`}
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#C2622A]"
        >
          Read article
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}

function BlogIndex({ blogPosts }: { blogPosts: BlogPost[] }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const featured = blogPosts[0];
  const categories = ["All", ...Array.from(new Set(blogPosts.map((post) => post.category)))];
  const visiblePosts = useMemo(
    () =>
      activeCategory === "All"
        ? blogPosts.slice(1)
        : blogPosts.filter((post) => post.category === activeCategory),
    [activeCategory, blogPosts],
  );

  if (!featured) {
    return (
      <main className="safe-landing-content flex min-h-[70vh] items-center justify-center bg-[#F7F7F7] px-6">
        <div className="max-w-lg text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C2622A]">Ideas & intelligence</p>
          <h1 className="mt-4 text-4xl font-bold text-[#222222]">New perspectives are on the way.</h1>
          <p className="mt-4 text-[#666666]">Our next audience intelligence articles are currently being prepared.</p>
        </div>
      </main>
    );
  }

  return (
    <>
      <section className="safe-landing-content bg-[#F7F7F7] pb-20 pt-14 sm:pb-24 sm:pt-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <div className="mb-6 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C2622A]" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C2622A]">
                Ideas & intelligence
              </span>
            </div>
            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-[#222222] sm:text-5xl lg:text-6xl">
              Better questions lead to better understanding.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#666666] sm:text-lg">
              Practical perspectives on audience intelligence, public narratives and the signals shaping organisational decisions.
            </p>
          </div>
        </div>
      </section>

      <main className="bg-white">
        <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <Link
            to={`/blog/${featured.slug}`}
            className="group grid overflow-hidden rounded-3xl border border-[#E5E5E5] bg-[#FAFAFA] lg:grid-cols-2"
          >
            <div className="relative min-h-[320px] overflow-hidden bg-[#222222] p-8 sm:p-12">
              {featured.coverImageUrl && (
                <>
                  <img src={featured.coverImageUrl} alt="" className="absolute inset-0 h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/30" />
                </>
              )}
              <div className="absolute -bottom-32 -right-20 h-80 w-80 rounded-full border border-[#C2622A]/50" />
              <div className="absolute -bottom-20 -right-4 h-56 w-56 rounded-full border border-[#E8835A]/50" />
              <div className="absolute right-14 top-12 grid grid-cols-4 gap-3 opacity-75">
                {Array.from({ length: 16 }).map((_, index) => (
                  <span
                    key={index}
                    className="h-2 w-2 rounded-full bg-[#C2622A]"
                    style={{ opacity: 0.25 + ((index * 7) % 9) / 12 }}
                  />
                ))}
              </div>
              <div className="relative flex h-full flex-col justify-between">
                <span className="self-start rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E8835A]">
                  Featured insight
                </span>
                <div className="mt-28">
                  <p className="text-xs font-medium text-[#AAAAAA]">Signal / Context / Meaning</p>
                  <div className="mt-4 flex h-16 items-end gap-2">
                    {[24, 35, 29, 48, 41, 62, 55, 76, 64, 88].map((height, index) => (
                      <span key={index} className="w-2 rounded-full bg-[#C2622A]" style={{ height, opacity: 0.35 + index * 0.06 }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-12">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C2622A]">{featured.category}</p>
              <h2 className="mt-5 text-3xl font-bold leading-tight text-[#222222] sm:text-4xl">{featured.title}</h2>
              <p className="mt-5 text-sm leading-relaxed text-[#666666] sm:text-base">{featured.excerpt}</p>
              <div className="mt-8 flex items-center justify-between gap-5">
                <div className="flex items-center gap-3 text-xs text-[#888888]">
                  <span>{featured.date}</span>
                  <span className="h-1 w-1 rounded-full bg-[#C2622A]" />
                  <span>{featured.readTime}</span>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#C2622A] text-white transition-transform group-hover:translate-x-1">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </div>
          </Link>
        </section>

        <section className="border-t border-[#E5E5E5] bg-[#F7F7F7] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C2622A]">Latest thinking</p>
                <h2 className="mt-3 text-3xl font-bold text-[#222222]">Explore the insights</h2>
              </div>
              <div className="flex flex-wrap gap-2" aria-label="Filter articles by category">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                      activeCategory === category
                        ? "bg-[#222222] text-white"
                        : "border border-[#D4D4D4] bg-white text-[#666666] hover:border-[#888888]"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
            {visiblePosts.length > 0 ? (
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {visiblePosts.map((post, index) => <ArticleCard key={post.slug} post={post} index={index} />)}
              </div>
            ) : (
              <p className="rounded-2xl border border-[#E5E5E5] bg-white p-8 text-sm text-[#666666]">
                More articles in this category are coming soon.
              </p>
            )}
          </div>
        </section>
      </main>
    </>
  );
}

function ArticleView({ post }: { post: BlogPost }) {
  return (
    <main className="safe-landing-content min-h-screen bg-[#F7F7F7] pb-24 pt-12 sm:pt-20">
      <article>
        <header className="mx-auto max-w-4xl px-6">
          <Link to="/blog" className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-[#666666] transition-colors hover:text-[#C2622A]">
            <ArrowLeft className="h-4 w-4" />
            All insights
          </Link>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C2622A]">{post.category}</p>
          <h1 className="mt-5 text-4xl font-bold leading-[1.1] text-[#222222] sm:text-5xl lg:text-6xl">{post.title}</h1>
          <div className="mt-7 flex flex-wrap items-center gap-4 text-sm text-[#888888]">
            <span>{post.date}</span>
            <span className="h-1 w-1 rounded-full bg-[#C2622A]" />
            <span className="inline-flex items-center gap-1.5"><Clock3 className="h-4 w-4" />{post.readTime}</span>
          </div>
          <p className="mt-10 border-l-2 border-[#C2622A] pl-6 text-lg leading-relaxed text-[#555555] sm:text-xl">{post.intro}</p>
          {post.coverImageUrl && (
            <img
              src={post.coverImageUrl}
              alt=""
              className="mt-12 aspect-[16/9] w-full rounded-3xl object-cover shadow-lg"
            />
          )}
        </header>
        <div className="mx-auto mt-14 max-w-4xl px-6">
          <div className="rounded-3xl border border-[#E5E5E5] bg-white px-6 py-10 sm:px-12 sm:py-14">
            <div className="mx-auto max-w-2xl space-y-12">
              {post.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-2xl font-bold text-[#222222]">{section.heading}</h2>
                  <div className="mt-5 space-y-5">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="text-base leading-8 text-[#555555]">{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#222222] p-8 sm:flex-row sm:items-center sm:p-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E8835A]">Put insight into action</p>
              <h2 className="mt-3 text-2xl font-bold text-white">See what your audience is really saying.</h2>
            </div>
            <Link to="/auth" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#C2622A] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90">
              Get started
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}

export default function Blog() {
  const { slug } = useParams();
  const { data: managedPosts } = useQuery({
    queryKey: ["blog-posts"],
    queryFn: getPublishedBlogPosts,
    retry: 1,
  });
  const blogPosts = managedPosts ?? posts;
  const post = slug ? blogPosts.find((item) => item.slug === slug) : undefined;

  return (
    <div style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
      <PublicHeader />
      {slug && !post ? (
        <main className="safe-landing-content flex min-h-screen items-center justify-center bg-[#F7F7F7] px-6">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C2622A]">Article not found</p>
            <h1 className="mt-4 text-4xl font-bold text-[#222222]">This insight is not available.</h1>
            <Link to="/blog" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#C2622A]">
              <ArrowLeft className="h-4 w-4" />
              Return to the blog
            </Link>
          </div>
        </main>
      ) : post ? <ArticleView post={post} /> : <BlogIndex blogPosts={blogPosts} />}
      <footer className="border-t border-white/10 bg-[#222222]">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-6 py-8 text-xs text-[#999999] sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} SocialInsight. All rights reserved.</span>
          <div className="flex items-center gap-5">
            <Link className="transition-colors hover:text-white" to="/">Home</Link>
            <Link className="transition-colors hover:text-white" to="/terms">Terms & Conditions</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
