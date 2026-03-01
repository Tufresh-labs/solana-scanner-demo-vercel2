"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section
      className="min-h-screen flex items-center pt-16"
      style={{
        background: "linear-gradient(180deg, #0a0a0a 0%, #111111 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Content */}
        <div className="text-center md:text-left">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6 gradient-text">
            Deploy Faster with Vercel
          </h1>
          <p className="text-lg sm:text-xl text-foreground-muted mb-8 max-w-lg mx-auto md:mx-0">
            Experience the power of edge deployment. Build, ship, and scale your web applications with unmatched speed and reliability.
          </p>
          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <a
              href="#features"
              className="inline-flex items-center justify-center px-6 py-3 bg-white text-background font-semibold rounded-lg hover:bg-gray-200 transition-colors"
            >
              Explore Features
            </a>
            <Link
              href="https://vercel.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 border border-border text-white font-semibold rounded-lg hover:border-white transition-colors"
            >
              Learn More →
            </Link>
          </div>
        </div>

        {/* Code Window */}
        <div className="hidden md:block">
          <div
            className="rounded-lg overflow-hidden"
            style={{
              background: "var(--background-secondary)",
              border: "1px solid var(--border)",
              boxShadow: "0 20px 40px rgba(0, 0, 0, 0.4)",
            }}
          >
            {/* Window Header */}
            <div
              className="flex items-center gap-2 px-4 py-3"
              style={{ background: "rgba(255, 255, 255, 0.03)", borderBottom: "1px solid var(--border)" }}
            >
              <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
              <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
              <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
              <span className="ml-auto text-foreground-muted text-sm">terminal</span>
            </div>
            {/* Code Content */}
            <pre className="p-6 font-mono text-sm leading-relaxed overflow-x-auto">
              <code className="text-[#50fa7b]">
{`$ npm i -g vercel
$ vercel
🔍  Inspect: https://vercel.com/project/abc123
✅  Production: https://your-app.vercel.app`}
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
