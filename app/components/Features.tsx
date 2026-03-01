"use client";

import { useEffect, useRef, useState } from "react";

const features = [
  {
    icon: "⚡",
    title: "Lightning Fast",
    description: "Deploy to the edge in seconds. Your content is served from 100+ locations worldwide.",
  },
  {
    icon: "🔄",
    title: "Git Integration",
    description: "Every push gets a unique preview URL. Review changes before they go live.",
  },
  {
    icon: "🛡️",
    title: "Secure by Default",
    description: "Automatic HTTPS, DDoS protection, and enterprise-grade security out of the box.",
  },
  {
    icon: "📊",
    title: "Analytics & Insights",
    description: "Monitor Core Web Vitals and user experience metrics in real-time.",
  },
];

export default function Features() {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = cardsRef.current.indexOf(entry.target as HTMLDivElement);
            if (index !== -1 && !visibleCards.includes(index)) {
              setVisibleCards((prev) => [...prev, index]);
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section id="features" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16">
          Why Choose Vercel?
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              ref={(el) => { cardsRef.current[index] = el; }}
              className={`p-6 rounded-lg border border-border bg-background-secondary transition-all duration-500 hover:-translate-y-1 hover:shadow-lg ${
                visibleCards.includes(index) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
              }`}
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-foreground-muted">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
