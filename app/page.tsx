export default function Page() {
  const expertise = [
    "AI product and platform design",
    "Executive experience strategy",
    "DesignOps and organisational transformation",
    "Healthcare and regulated service innovation",
    "Financial services and enterprise ecosystems",
    "Brand, creative direction, and digital storytelling",
  ];

  const stats = [
    { value: "5+", label: "AI-led products shaped across finance, pharma, and automotive" },
    { value: "3", label: "platform-scale AI experiences architected with GPT and predictive systems" },
    { value: "+30%", label: "faster MVP delivery through AI-enabled design workflows" },
    { value: "10+", label: "major client accounts spanning healthcare, media, retail, and banking" },
  ];

  const caseStudies = [
    {
      title: "Publicis Groupe, CoreAI",
      category: "Flagship AI platform",
      summary:
        "Led strategic design for Publicis Groupe’s flagship AI platform, shaping the experience system and turning complex technical capability into intuitive, human-centred tools across media, creative, software, and operations.",
      impact: [
        "Defined cross-business experience patterns",
        "Directed MVPs including media planning and generative review tools",
        "Helped shape GenCanvas, a real-time collaborative creative workflow experience",
      ],
    },
    {
      title: "AXA, AI Insurance Platform Prototype",
      category: "AI product strategy",
      summary:
        "Led the strategic vision and UX for a hyper-personalised insurance experience for underserved UK micro-SMEs, combining LLMs, CRM and CDP signals, generative content, chatbot support, and quote tooling.",
      impact: [
        "Reframed SME insurance as a clearer digital journey",
        "Used real-time data to personalise acquisition",
        "Positioned AXA as a more progressive AI-led insurer",
      ],
    },
    {
      title: "HCA, Future Vision",
      category: "Healthcare transformation",
      summary:
        "Directed the creative and strategic vision for a connected healthcare experience, grounded in research, stakeholder workshops, service mapping, and operating model design.",
      impact: [
        "Identified digital gaps across 100+ sites",
        "Defined the MyHCA personalised platform concept",
        "Proposed governance, CMS architecture, and digital service model",
      ],
    },
    {
      title: "ViiV, Health Edu AI",
      category: "Conversational healthcare AI",
      summary:
        "Led the strategic design of a personalised AI-powered discovery platform for healthcare professionals, replacing friction-heavy search with a dialogue-based content experience.",
      impact: [
        "Enabled natural language access to medical content",
        "Designed for localisation and scalability",
        "Improved relevance and speed of content discovery",
      ],
    },
    {
      title: "UBS, Prospect Engine",
      category: "Wealth experience design",
      summary:
        "Designed an empathetic profiling and decision-support experience for HNW and UHNW clients, using behavioural, psychographic, and life-stage insight to shift advisory conversations from products to purpose.",
      impact: [
        "Created modular profiling journeys",
        "Enabled more tailored wealth recommendations",
        "Differentiated the digital advisory experience through emotional intelligence",
      ],
    },
    {
      title: "NatWest, Mortgage Platform",
      category: "Financial services platform",
      summary:
        "Reimagined the home-buying journey for first-time buyers through experience mapping, emotional journey design, and proactive service concepts that reduced complexity and improved confidence.",
      impact: [
        "Mapped major decision points end to end",
        "Introduced concepts like License to House Hunt",
        "Made the mortgage process feel more supportive and intuitive",
      ],
    },
  ];

  const principles = [
    {
      title: "Strategic by default",
      text: "Works at the intersection of product, experience, operations, and AI, helping organisations turn technical ambition into usable systems and meaningful customer outcomes.",
    },
    {
      title: "Built for complexity",
      text: "Translates fragmented ecosystems, regulation, and technical depth into experiences that feel coherent, elegant, and commercially grounded.",
    },
    {
      title: "Exec-ready leadership",
      text: "Moves comfortably from C-suite conversations to hands-on experience direction, building alignment, momentum, and quality across teams.",
    },
    {
      title: "Designs for scale",
      text: "Creates modular systems, operating models, and repeatable methods that raise the bar while making delivery faster and more resilient.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-[#f5f1ea] selection:bg-[#f5f1ea] selection:text-[#0a0a0a]">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.12),transparent_30%),radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.08),transparent_25%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28 lg:px-12">
          <div className="grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.38em] text-[#d5c7af]/70">
                Joanne Hippolyte
              </p>
              <h1 className="mt-6 max-w-5xl text-5xl font-semibold leading-[0.96] md:text-7xl lg:text-[5.5rem]">
                Executive design leadership for AI, enterprise transformation, and category-defining digital experiences.
              </h1>
              <p className="mt-8 max-w-3xl text-lg leading-8 text-white/70 md:text-xl">
                Multi-vertical design leader with a track record spanning AI innovation, healthcare, financial services, DesignOps, media, and brand-led transformation.
              </p>

              <div className="mt-10 flex flex-wrap gap-3">
                {expertise.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/12 px-4 py-2 text-sm text-white/72"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:pl-10">
              <div className="border-l border-[#d5c7af]/40 pl-6 md:pl-8">
                <p className="text-xs uppercase tracking-[0.32em] text-[#d5c7af]/70">
                  Perspective
                </p>
                <p className="mt-5 text-base leading-8 text-white/78 md:text-lg">
                  I work where strategy, systems, and experience meet, helping organisations turn emerging technology and operational complexity into products people can actually use, trust, and value.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-[#111111]">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-12 lg:py-20">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-[2rem] border border-white/10 bg-white/[0.02] p-6">
                <div className="text-4xl font-semibold text-[#f5f1ea] md:text-5xl">{stat.value}</div>
                <p className="mt-4 text-sm leading-7 text-white/68">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-12 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="text-xs uppercase tracking-[0.34em] text-[#d5c7af]/70">
                Selected work
              </p>
              <h2 className="mt-5 text-3xl font-semibold leading-tight md:text-5xl">
                Strategic work across AI, healthcare, banking, and platform transformation.
              </h2>
              <p className="mt-6 max-w-md text-base leading-8 text-white/70">
                A curated edit of portfolio work that shows range, leadership, and the ability to turn ambiguity into momentum.
              </p>
            </div>

            <div className="space-y-6">
              {caseStudies.map((study) => (
                <article
                  key={study.title}
                  className="rounded-[2rem] border border-white/10 bg-white/[0.02] p-7 transition duration-300 hover:bg-white/[0.035]"
                >
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                    <div className="max-w-2xl">
                      <p className="text-xs uppercase tracking-[0.28em] text-[#d5c7af]/70">
                        {study.category}
                      </p>
                      <h3 className="mt-3 text-2xl font-semibold leading-tight md:text-3xl">
                        {study.title}
                      </h3>
                      <p className="mt-4 text-base leading-8 text-white/72">
                        {study.summary}
                      </p>
                    </div>
                    <div className="min-w-[220px] border-l border-white/10 pl-5">
                      <p className="text-xs uppercase tracking-[0.28em] text-white/45">
                        Key impact
                      </p>
                      <div className="mt-4 space-y-3">
                        {study.impact.map((item) => (
                          <div key={item} className="flex gap-3">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d5c7af]" />
                            <p className="text-sm leading-6 text-white/72">{item}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-[#111111]">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-12 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-xs uppercase tracking-[0.34em] text-[#d5c7af]/70">
                Leadership lens
              </p>
              <h2 className="mt-5 text-3xl font-semibold leading-tight md:text-5xl">
                A point of view shaped by systems, people, and possibility.
              </h2>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {principles.map((item) => (
                <div key={item.title} className="rounded-[2rem] border border-white/10 p-6">
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="mt-4 text-base leading-8 text-white/70">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-12 lg:py-24">
          <div className="rounded-[2.25rem] border border-[#d5c7af]/25 bg-[#121212] p-8 md:p-12">
            <p className="text-xs uppercase tracking-[0.34em] text-[#d5c7af]/70">Contact</p>
            <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <h2 className="max-w-3xl text-3xl font-semibold leading-tight md:text-5xl">
                  Available for senior design leadership, AI innovation, and experience transformation roles.
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-8 text-white/70">
                  For opportunities spanning executive design, enterprise product strategy, DesignOps, and future-facing digital transformation.
                </p>
              </div>
              <div className="space-y-2 text-base text-white/82 lg:text-right">
                <p>jhippolyte@btinternet.com</p>
                <p>0774 389 5941</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
