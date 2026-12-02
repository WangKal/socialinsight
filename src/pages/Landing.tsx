import { useState, useEffect, useRef } from 'react'
import { AuthButtons } from "@/components/AuthButtons";
import { useAuth } from "@/hooks/use-auth";
import { Link, useNavigate } from "react-router-dom";
import BookConsultation from "@/components/BookConsultation";
import { MobileBrand } from "@/components/MobileBrand";
import { GuideDialog } from "@/components/GuideDialog";
import { ArrowRight, Check, Chrome, Download } from "lucide-react";
// ─── Data ───────────────────────────────────────────────────────────────────

const problems = [
  {
    number: '01',
    title: 'Surface metrics stop short',
    body: 'Engagement, mentions and sentiment tell you what happened, but rarely explain why people are responding the way they are.',
  },
  {
    number: '02',
    title: 'Context remains hidden',
    body: 'The motivations, perceptions and concerns influencing audience decisions are often buried inside the conversation.',
  },
  {
    number: '03',
    title: 'Narratives move quickly',
    body: 'Recurring themes and emerging narratives can gain momentum before organisations understand what they mean or how to respond.',
  },
]

const differentiators = [
  {
    label: 'Audience motivation',
    traditional: 'Measures engagement.',
    groundTruth: 'Explores the motivations influencing audience behaviour.',
  },
  {
    label: 'Conversation patterns',
    traditional: 'Counts mentions.',
    groundTruth: 'Examines recurring themes and patterns across conversations.',
  },
  {
    label: 'Audience perception',
    traditional: 'Tracks positive or negative sentiment.',
    groundTruth: 'Investigates the perceptions and emotions behind sentiment.',
  },
  {
    label: 'Narrative intelligence',
    traditional: 'Identifies trending topics.',
    groundTruth: 'Explores emerging narratives and the concerns shaping them.',
  },
  {
    label: 'Strategic action',
    traditional: 'Reports performance.',
    groundTruth: 'Translates conversation data into intelligence for better decisions.',
  },
]

const audiences = [
  {
    icon: '◈',
    title: 'Corporate Communications & PR',
    body: 'Understand public perception, monitor emerging narratives and make more informed communications decisions.',
  },
  {
    icon: '◉',
    title: 'Marketing & Brand Management',
    body: 'Discover what audiences care about and identify opportunities for more relevant engagement.',
  },
  {
    icon: '◫',
    title: 'Government & Public Institutions',
    body: 'Identify community concerns and understand issues influencing public perception.',
  },
  {
    icon: '◧',
    title: 'NGOs & Development Organisations',
    body: 'Explore community feedback and understand public responses to programmes and initiatives.',
  },
  {
    icon: '◦',
    title: 'Customer Experience Teams',
    body: 'Understand recurring frustrations, expectations and motivations to improve customer relationships.',
  },
  {
    icon: '◇',
    title: 'Business & Strategy Leaders',
    body: 'Use audience intelligence to inform decisions, identify opportunities and understand operating environments.',
  },
]

const useCaseTabs = [
  {
    label: 'Audience',
    title: 'Audience Intelligence',
    items: [
      'Understand audience interests, concerns and preferences',
      'Explore behavioural patterns in public conversations',
      'Build a clearer picture of the people behind the data',
    ],
  },
  {
    label: 'Perception',
    title: 'Sentiment & Perception Analysis',
    items: [
      'Examine perceptions of brands, institutions, products and issues',
      'Identify the emotions and opinions shaping those perceptions',
      'Move beyond a score to understand what sentiment could mean',
    ],
  },
  {
    label: 'Narratives',
    title: 'Narrative Intelligence',
    items: [
      'Identify emerging narratives and recurring themes',
      'Recognise conversation patterns influencing public discourse',
      'See which ideas and concerns are gaining momentum',
    ],
  },
  {
    label: 'Reputation',
    title: 'Reputation Intelligence',
    items: [
      'Understand how conversations shape organisational reputation',
      'Identify potential concerns in the public conversation',
      'Support more informed reputation management',
    ],
  },
  {
    label: 'Signals',
    title: 'Emerging Trends & Signals',
    items: [
      'Recognise changing audience interests',
      'Surface recurring concerns and emerging discussion themes',
      'Spot meaningful signals before they become significant issues',
    ],
  },
  {
    label: 'Action',
    title: 'Actionable Insights',
    items: [
      'Translate complex conversation data into meaningful intelligence',
      'Support communications, marketing and customer experience teams',
      'Give decision-makers clearer evidence for strategic action',
    ],
  },
]

const processSteps = [
  {
    number: '01',
    title: 'Discover',
    body: 'Identify relevant public conversations, topics and audience discussions across supported digital sources.',
  },
  {
    number: '02',
    title: 'Analyse',
    body: 'Examine sentiment, recurring themes, contextual signals and patterns within the conversations.',
  },
  {
    number: '03',
    title: 'Understand',
    body: 'Explore the motivations, perceptions and underlying issues influencing audience responses.',
  },
  {
    number: '04',
    title: 'Act',
    body: 'Translate the findings into actionable insights that support better communications and strategic decisions.',
  },
]

// ─── Data Pulse Visual ───────────────────────────────────────────────────────

function DataPulse() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const W = canvas.width
    const H = canvas.height
    const accent = '#C2622A'
    const accentLight = '#E8835A'

    const nodes: { x: number; y: number; vx: number; vy: number; r: number; pulse: number; phase: number }[] = []
    const COUNT = 18
    for (let i = 0; i < COUNT; i++) {
      nodes.push({
        x: 60 + Math.random() * (W - 120),
        y: 60 + Math.random() * (H - 120),
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: 3 + Math.random() * 4,
        pulse: 0,
        phase: Math.random() * Math.PI * 2,
      })
    }

    let frame = 0
    let raf: number

    const draw = () => {
      frame++
      ctx.clearRect(0, 0, W, H)

      nodes.forEach(n => {
        n.x += n.vx
        n.y += n.vy
        if (n.x < 40 || n.x > W - 40) n.vx *= -1
        if (n.y < 40 || n.y > H - 40) n.vy *= -1
        n.pulse = Math.sin(frame * 0.04 + n.phase) * 0.5 + 0.5
      })

      // Edges
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x
          const dy = nodes[i].y - nodes[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 130) {
            const alpha = (1 - dist / 130) * 0.35
            ctx.beginPath()
            ctx.moveTo(nodes[i].x, nodes[i].y)
            ctx.lineTo(nodes[j].x, nodes[j].y)
            ctx.strokeStyle = `rgba(194, 98, 42, ${alpha})`
            ctx.lineWidth = 1
            ctx.stroke()
          }
        }
      }

      // Nodes
      nodes.forEach(n => {
        const glow = 8 + n.pulse * 16
        const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, glow)
        grad.addColorStop(0, `rgba(194, 98, 42, ${0.15 + n.pulse * 0.1})`)
        grad.addColorStop(1, 'rgba(194, 98, 42, 0)')
        ctx.beginPath()
        ctx.arc(n.x, n.y, glow, 0, Math.PI * 2)
        ctx.fillStyle = grad
        ctx.fill()

        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fillStyle = n.pulse > 0.7 ? accentLight : accent
        ctx.globalAlpha = 0.7 + n.pulse * 0.3
        ctx.fill()
        ctx.globalAlpha = 1
      })

      // Floating labels
      if (frame % 180 === 0 || frame === 1) {
        const labels = ['Sentiment', 'Trust', 'Reach', 'Intent', 'Slang', 'Pulse']
        const node = nodes[Math.floor(Math.random() * nodes.length)]
        ctx.font = '11px Plus Jakarta Sans, sans-serif'
        ctx.fillStyle = 'rgba(194, 98, 42, 0.6)'
        ctx.fillText(labels[Math.floor(Math.random() * labels.length)], node.x + 10, node.y - 6)
      }

      raf = requestAnimationFrame(draw)
    }

    draw()
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      width={460}
      height={400}
      className="w-full max-w-[460px] h-auto opacity-90"
    />
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero({ onRequestDemo }: { onRequestDemo: () => void }) {
  return (
    <section className="safe-landing-content min-h-screen flex items-center" style={{ backgroundColor: '#F7F7F7' }}>
      <div className="max-w-6xl mx-auto px-6 py-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: copy */}
          <div className="flex flex-col gap-8">
            <div className="inline-flex items-center gap-2 self-start">
              <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#C2622A' }} />
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#C2622A' }}>
                Audience Intelligence Engine
              </span>
            </div>
            <h1
              className="text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight"
              style={{ color: '#222222' }}
            >
              Beyond Listening. Into Understanding.
            </h1>
            <p className="text-lg leading-relaxed max-w-lg" style={{ color: '#555555' }}>
              SocialInsight helps organisations understand the motivations, perceptions, emotions and underlying narratives shaping public conversations.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onRequestDemo}
                className="px-7 py-3.5 rounded-full text-sm font-semibold transition-all duration-200 hover:opacity-90 active:scale-95"
                style={{ backgroundColor: '#C2622A', color: '#FFFFFF' }}
              >
                Request a Product Demonstration
              </button>
              <a
                href="#capabilities"
                className="px-7 py-3.5 rounded-full text-sm font-semibold border transition-all duration-200 hover:border-neutral-400"
                style={{ borderColor: '#D4D4D4', color: '#222222' }}
              >
                Explore the Platform
              </a>
            </div>
            {/* Promise bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t" style={{ borderColor: '#E5E5E5' }}>
              {[
                'Understand your audience',
                'Anticipate narratives',
                'Make smarter decisions',
              ].map(s => (
                <div key={s} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: '#C2622A' }} />
                  <span className="text-xs font-semibold leading-relaxed" style={{ color: '#555555' }}>
                    {s}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: data pulse */}
          <div className="flex items-center justify-center">
            <div
              className="relative w-full max-w-[460px] rounded-3xl overflow-hidden border"
              style={{ backgroundColor: '#FAFAFA', borderColor: '#E5E5E5', aspectRatio: '1.15' }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <DataPulse />
              </div>
              {/* Floating badge */}
              <div
                className="absolute bottom-5 left-5 px-4 py-2 rounded-2xl border text-xs font-semibold"
                style={{ backgroundColor: '#FFFFFF', borderColor: '#E5E5E5', color: '#222222' }}
              >
                Audience intelligence ·{' '}
                <span style={{ color: '#C2622A' }}>Active</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Core Problem ──────────────────────────────────────────────────────────────

function CoreProblem() {
  return (
    <section className="py-28" style={{ backgroundColor: '#FFFFFF' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#C2622A' }}>
            The Challenge
          </p>
          <h2 className="text-4xl font-bold tracking-tight" style={{ color: '#222222' }}>
            You’re seeing the conversation. But are you understanding it?
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x" style={{ borderColor: '#E5E5E5', border: '1px solid #E5E5E5', borderRadius: '16px', overflow: 'hidden' }}>
          {problems.map((p, i) => (
            <div key={i} className="p-8 lg:p-10" style={{ backgroundColor: '#FAFAFA' }}>
              <span className="text-xs font-mono font-semibold" style={{ color: '#C2622A' }}>
                {p.number}
              </span>
              <h3 className="text-xl font-bold mt-4 mb-3" style={{ color: '#222222' }}>
                {p.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: '#666666' }}>
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── What We Do ────────────────────────────────────────────────────────────────

function WhatWeDo() {
  return (
    <section className="py-28" style={{ backgroundColor: '#F7F7F7' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#C2622A' }}>
            Why SocialInsight
          </p>
          <h2 className="text-4xl font-bold tracking-tight" style={{ color: '#222222' }}>
            Because engagement is not understanding.
          </h2>
        </div>
        <div className="flex flex-col gap-6">
          {differentiators.map((d, i) => (
            <div
              key={i}
              className="grid grid-cols-1 lg:grid-cols-5 rounded-2xl border overflow-hidden"
              style={{ borderColor: '#E5E5E5', backgroundColor: '#FFFFFF' }}
            >
              {/* Label column */}
              <div
                className="lg:col-span-1 p-6 flex items-start"
                style={{ backgroundColor: '#222222' }}
              >
                <h3 className="text-sm font-bold leading-snug" style={{ color: '#F7F7F7' }}>
                  {d.label}
                </h3>
              </div>
              {/* Traditional */}
              <div className="lg:col-span-2 p-6 border-b lg:border-b-0 lg:border-r" style={{ borderColor: '#E5E5E5' }}>
                <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#AAAAAA' }}>
                  Traditional Approach
                </p>
                <p className="text-sm leading-relaxed" style={{ color: '#888888' }}>
                  {d.traditional}
                </p>
              </div>
              {/* Ground truth */}
              <div className="lg:col-span-2 p-6" style={{ backgroundColor: '#FFFAF7' }}>
                <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#C2622A' }}>
                  SocialInsight
                </p>
                <p className="text-sm leading-relaxed" style={{ color: '#222222' }}>
                  {d.groundTruth}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Audiences ─────────────────────────────────────────────────────────────────

function Audiences() {
  return (
    <section id="audiences" className="py-28" style={{ backgroundColor: '#FFFFFF' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#C2622A' }}>
            Who We Serve
          </p>
          <h2 className="text-4xl font-bold tracking-tight" style={{ color: '#222222' }}>
            Intelligence for organisations that need to understand people.
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {audiences.map((a, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl border flex flex-col gap-4 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 cursor-default"
              style={{ borderColor: '#E5E5E5', backgroundColor: '#FAFAFA' }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center text-lg font-light"
                style={{ backgroundColor: '#FFF0E8', color: '#C2622A' }}
              >
                {a.icon}
              </div>
              <h3 className="text-sm font-bold leading-snug" style={{ color: '#222222' }}>
                {a.title}
              </h3>
              <p className="text-xs leading-relaxed" style={{ color: '#777777' }}>
                {a.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Use Cases ─────────────────────────────────────────────────────────────────

function UseCases() {
  const [active, setActive] = useState(0)
  const tab = useCaseTabs[active]

  return (
    <section id="capabilities" className="py-28" style={{ backgroundColor: '#F7F7F7' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#C2622A' }}>
            Core Capabilities
          </p>
          <h2 className="text-4xl font-bold tracking-tight" style={{ color: '#222222' }}>
            Intelligence that goes beyond the numbers.
          </h2>
        </div>

        {/* Tab bar */}
        <div className="flex flex-wrap gap-2 mb-8">
          {useCaseTabs.map((t, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200"
              style={
                active === i
                  ? { backgroundColor: '#222222', color: '#F7F7F7' }
                  : { backgroundColor: '#FFFFFF', color: '#555555', border: '1px solid #E5E5E5' }
              }
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div
          key={active}
          className="rounded-2xl border overflow-hidden"
          style={{ borderColor: '#E5E5E5', backgroundColor: '#FFFFFF' }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left: title + number */}
            <div className="p-10 lg:p-12 flex flex-col justify-between" style={{ backgroundColor: '#222222' }}>
              <div>
                <span className="text-xs font-mono" style={{ color: '#C2622A' }}>
                  0{active + 1} / 06
                </span>
                <h3 className="text-2xl font-bold mt-4 leading-snug" style={{ color: '#F7F7F7' }}>
                  {tab.title}
                </h3>
              </div>
              <p className="text-xs mt-8" style={{ color: '#888888' }}>
                Explore the intelligence capabilities available across the platform.
              </p>
            </div>
            {/* Right: items */}
            <div className="p-10 lg:p-12 flex flex-col gap-5">
              {tab.items.map((item, j) => (
                <div key={j} className="flex items-start gap-4">
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ backgroundColor: '#FFF0E8' }}
                  >
                    <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#C2622A' }} />
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: '#333333' }}>
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── How It Works ─────────────────────────────────────────────────────────────

function HowItWorks() {
  return (
    <section className="py-28" style={{ backgroundColor: '#FFFFFF' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#C2622A' }}>
            How It Works
          </p>
          <h2 className="text-4xl font-bold tracking-tight" style={{ color: '#222222' }}>
            Turning conversations into clarity.
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px rounded-2xl overflow-hidden border" style={{ backgroundColor: '#E5E5E5', borderColor: '#E5E5E5' }}>
          {processSteps.map((step) => (
            <div key={step.number} className="p-8" style={{ backgroundColor: '#FAFAFA' }}>
              <span className="text-xs font-mono font-semibold" style={{ color: '#C2622A' }}>
                {step.number}
              </span>
              <h3 className="text-xl font-bold mt-5 mb-3" style={{ color: '#222222' }}>
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: '#666666' }}>
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}


// ─── Footer CTA ────────────────────────────────────────────────────────────────

function FooterCTA({
  onBookConsultation,
}: {
  onBookConsultation: () => void
}) {
  const currentYear = new Date().getFullYear()
  const [guideOpen, setGuideOpen] = useState(
    () => new URLSearchParams(window.location.search).get('extension') === 'guide'
  )

  return (
    <footer className="overflow-hidden" style={{ backgroundColor: '#222222' }}>
      <div className="max-w-6xl mx-auto px-6 pt-20 lg:pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] rounded-3xl overflow-hidden border" style={{ borderColor: '#3A3A3A' }}>
          <div className="p-8 sm:p-12 lg:p-14 flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] mb-5" style={{ color: '#E8835A' }}>
              Turn conversation into clarity
            </p>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.08]"
              style={{ color: '#F7F7F7' }}
            >
              Listen beyond the surface.
            </h2>
            <p className="text-base sm:text-lg leading-relaxed mt-5 max-w-xl" style={{ color: '#AAAAAA' }}>
              Understand the audiences, perceptions and narratives influencing your organisation.
            </p>
            <button
              type="button"
              onClick={onBookConsultation}
              className="self-start mt-8 inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold transition-all duration-200 hover:opacity-90 active:scale-95"
              style={{ backgroundColor: '#C2622A', color: '#FFFFFF' }}
            >
              Request a Product Demonstration
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="relative p-5 sm:p-7" style={{ backgroundColor: '#2A2A2A' }}>
            <div className="absolute -right-20 -top-20 w-56 h-56 rounded-full border" style={{ borderColor: 'rgba(194,98,42,0.3)' }} />
            <div className="absolute -right-8 -top-8 w-36 h-36 rounded-full border" style={{ borderColor: 'rgba(232,131,90,0.25)' }} />

            <div className="relative h-full rounded-2xl p-7 sm:p-9 flex flex-col justify-between" style={{ backgroundColor: '#F7F7F7' }}>
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#FFF0E8', color: '#C2622A' }}>
                    <Chrome size={22} />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] px-3 py-1.5 rounded-full" style={{ backgroundColor: '#E8F4EC', color: '#34754B' }}>
                    Chrome ready
                  </span>
                </div>

                <p className="text-xs font-semibold uppercase tracking-[0.18em] mt-8" style={{ color: '#C2622A' }}>
                  Browser extension
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold mt-3 leading-tight" style={{ color: '#222222' }}>
                  Capture public conversations as you browse.
                </h3>
                <p className="text-sm leading-relaxed mt-4" style={{ color: '#666666' }}>
                  Download the SocialInsight Chrome extension to collect supported posts and replies, then analyse them in your workspace.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-7">
                  {['Download ZIP', 'Unzip the folder', 'Load unpacked'].map((step, index) => (
                    <div key={step} className="flex sm:flex-col items-center sm:items-start gap-3 p-3 rounded-xl border" style={{ borderColor: '#E5E5E5', backgroundColor: '#FFFFFF' }}>
                      <span className="w-6 h-6 shrink-0 rounded-full flex items-center justify-center text-[10px] font-bold" style={{ backgroundColor: '#FFF0E8', color: '#C2622A' }}>
                        {index + 1}
                      </span>
                      <span className="text-[11px] font-semibold leading-snug" style={{ color: '#555555' }}>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setGuideOpen(true)}
                className="mt-8 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold transition-all duration-200 hover:opacity-90 active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C2622A]"
                style={{ backgroundColor: '#222222', color: '#FFFFFF' }}
              >
                <Download size={16} />
                Download Chrome Extension
              </button>
              <p className="mt-3 text-center text-[10px] leading-relaxed" style={{ color: '#888888' }}>
                After unzipping, open chrome://extensions, enable Developer mode and select “Load unpacked”.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1.6fr_0.7fr_0.7fr] gap-10 py-14 lg:py-16">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <img src="/images/SocialInsightLogo.png" alt="" className="w-10 h-10 rounded-xl object-contain" />
              <span className="text-lg font-semibold tracking-tight" style={{ color: '#F7F7F7' }}>SocialInsight</span>
            </div>
            <p className="text-sm leading-relaxed mt-5" style={{ color: '#888888' }}>
              An audience intelligence engine for understanding public conversations, sentiment and emerging narratives.
            </p>
            <div className="flex items-center gap-2 mt-5 text-xs" style={{ color: '#AAAAAA' }}>
              <Check size={14} style={{ color: '#C2622A' }} />
              Built for evidence-led decisions
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] mb-5" style={{ color: '#F7F7F7' }}>Explore</p>
            <div className="flex flex-col items-start gap-3 text-sm" style={{ color: '#999999' }}>
              <a href="#capabilities" className="transition-colors hover:text-white">Platform</a>
              <a href="#audiences" className="transition-colors hover:text-white">Who We Serve</a>
              <Link to="/blog" className="transition-colors hover:text-white">Insights</Link>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] mb-5" style={{ color: '#F7F7F7' }}>Get started</p>
            <div className="flex flex-col items-start gap-3 text-sm" style={{ color: '#999999' }}>
              <Link to="/auth" className="transition-colors hover:text-white">Sign in</Link>
              <button type="button" onClick={onBookConsultation} className="transition-colors hover:text-white">Request a demo</button>
              <button type="button" onClick={() => setGuideOpen(true)} className="min-h-11 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8835A]">Chrome extension</button>
            </div>
          </div>
        </div>

        <div className="py-6 border-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs" style={{ borderColor: '#3A3A3A', color: '#777777' }}>
          <p>© {currentYear} SocialInsight. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="transition-colors hover:text-white">Privacy Policy</Link>
            <Link to="/terms" className="transition-colors hover:text-white">Terms & Conditions</Link>
          </div>
        </div>
      </div>
      <GuideDialog open={guideOpen} setOpen={setGuideOpen} />
    </footer>
  )
}


// ─── App ──────────────────────────────────────────────────────────────────────

export default function Landing() {
  const navigate = useNavigate()

  const [consultationOpen, setConsultationOpen] = useState(false)

  const onBookConsultation = () => {
    setConsultationOpen(true)
  }


  // ─── Nav ────────────────────────────────────────────────────────────────────

  function Nav() {
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
      const onScroll = () => setScrolled(window.scrollY > 20)

      window.addEventListener('scroll', onScroll)

      return () => {
        window.removeEventListener('scroll', onScroll)
      }
    }, [])

    return (
      <nav
        className="safe-header fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrolled
            ? 'rgba(247,247,247,0.95)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled
            ? '1px solid #E5E5E5'
            : '1px solid transparent',
        }}
      >
        <div className="safe-header-content max-w-6xl mx-auto py-3 sm:py-4 flex items-center justify-between gap-3">
          <MobileBrand />

          <div className="flex items-center justify-end gap-4 min-w-0">
            <a
              href="#capabilities"
              className="hidden lg:inline-flex text-sm font-medium"
              style={{ color: '#888888' }}
            >
              Platform
            </a>

            <a
              href="#audiences"
              className="hidden lg:inline-flex text-sm font-medium"
              style={{ color: '#888888' }}
            >
              Who We Serve
            </a>

            <Link
              to="/blog"
              className="hidden lg:inline-flex text-sm font-medium"
              style={{ color: '#888888' }}
            >
              Insights
            </Link>

            <div className="flex items-center">
              <AuthButtons />
            </div>
          </div>
        </div>
      </nav>
    )
  }


  // ─── Render ─────────────────────────────────────────────────────────────────

  return (
    <div
      style={{
        fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
      }}
    >
      <Nav />

      <Hero onRequestDemo={onBookConsultation} />

      <CoreProblem />

      <WhatWeDo />

      <Audiences />

      <UseCases />

      <HowItWorks />

      <FooterCTA
        onBookConsultation={onBookConsultation}
      />

      <BookConsultation
        open={consultationOpen}
        onClose={() => setConsultationOpen(false)}
      />
    </div>
  )
}
