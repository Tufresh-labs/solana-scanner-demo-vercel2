export default function About() {
  const benefits = [
    "Zero-config deployment",
    "Automatic HTTPS",
    "Instant cache invalidation",
    "Preview deployments for every commit",
  ];

  return (
    <section id="about" className="py-24 bg-background-secondary">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-6">
          Built for Developers
        </h2>
        <p className="text-lg sm:text-xl text-foreground-muted mb-8">
          This demo showcases a modern, performant website that can be deployed instantly to Vercel&apos;s global edge network.
        </p>
        <ul className="inline-block text-left">
          {benefits.map((benefit) => (
            <li key={benefit} className="flex items-center gap-2 py-2 text-lg">
              <span className="text-green-400">✓</span>
              {benefit}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
