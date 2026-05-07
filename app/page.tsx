export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold uppercase tracking-widest">
          AI Optimization
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          A/B Test AI Prompts with{" "}
          <span className="text-[#58a6ff]">Automatic Traffic Splitting</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Route production AI requests between prompt versions, track conversion metrics, and auto-promote winning variants — without touching your codebase.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="inline-block px-8 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold text-base hover:bg-[#79b8ff] transition-colors"
          >
            Start for $29/mo
          </a>
          <a
            href="#faq"
            className="inline-block px-8 py-3 rounded-lg border border-[#30363d] text-[#c9d1d9] font-semibold text-base hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors"
          >
            Learn More
          </a>
        </div>
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { title: "Proxy API", desc: "Drop-in endpoint intercepts your AI calls and splits traffic by weight." },
            { title: "Live Analytics", desc: "Track impressions, conversions, and statistical significance in real time." },
            { title: "Auto-Promote", desc: "Winning variants are promoted automatically when significance is reached." }
          ].map((f) => (
            <div key={f.title} className="p-5 rounded-xl bg-[#161b22] border border-[#30363d]">
              <h3 className="text-white font-semibold mb-2">{f.title}</h3>
              <p className="text-[#8b949e] text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="rounded-2xl bg-[#161b22] border border-[#58a6ff] p-8 text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-3">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$29<span className="text-xl font-normal text-[#8b949e]">/mo</span></p>
          <p className="text-[#8b949e] text-sm mb-8">Everything you need to optimize AI prompts</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited experiments",
              "Weighted traffic splitting",
              "Conversion tracking & analytics",
              "Auto-promote winning variants",
              "Dashboard & API access",
              "Email support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold text-base hover:bg-[#79b8ff] transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does the traffic splitting work?",
              a: "You define prompt variants and assign weights (e.g. 50/50 or 80/20). Our proxy API routes each incoming request to a variant based on those weights, logs the result, and tracks downstream conversion events you send back."
            },
            {
              q: "Do I need to change my AI provider?",
              a: "No. PromptSplit sits in front of any OpenAI-compatible API. Point your requests at our proxy endpoint and we handle the rest — your provider, model, and keys stay the same."
            },
            {
              q: "When does auto-promotion trigger?",
              a: "When a variant reaches statistical significance (p < 0.05) with at least 100 conversions tracked, it is automatically promoted to 100% traffic and the experiment is marked complete."
            }
          ].map(({ q, a }) => (
            <div key={q} className="p-5 rounded-xl bg-[#161b22] border border-[#30363d]">
              <h3 className="text-white font-semibold mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] py-8 text-center text-[#8b949e] text-sm">
        &copy; {new Date().getFullYear()} PromptSplit. All rights reserved.
      </footer>
    </main>
  );
}
