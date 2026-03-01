"use client";

import { useState } from "react";

interface ContactProps {
  onNotify: (message: string, type: "success" | "error") => void;
}

export default function Contact({ onNotify }: ContactProps) {
  const [formData, setFormData] = useState({ email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      onNotify("Please enter a valid email address", "error");
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    onNotify("Message sent successfully!", "success");
    setFormData({ email: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="max-w-xl mx-auto px-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
          Get Started Today
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block mb-2 font-medium">
              Email address
            </label>
            <input
              type="email"
              id="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              placeholder="you@example.com"
              className="w-full px-4 py-3 bg-background-secondary border border-border rounded-lg text-white placeholder-foreground-muted focus:outline-none focus:border-white transition-colors"
            />
          </div>
          <div>
            <label htmlFor="message" className="block mb-2 font-medium">
              Message
            </label>
            <textarea
              id="message"
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Tell us about your project..."
              className="w-full px-4 py-3 bg-background-secondary border border-border rounded-lg text-white placeholder-foreground-muted focus:outline-none focus:border-white transition-colors resize-y min-h-[120px]"
            />
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-white text-background font-semibold rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
}
