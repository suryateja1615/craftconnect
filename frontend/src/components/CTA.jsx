// src/components/CTA.jsx
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="bg-cream py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-ink px-6 py-14 sm:px-16 sm:py-16 overflow-hidden">
          <div className="absolute -top-10 -right-10 w-56 h-56 rounded-full bg-amber/20 blur-3xl" />
          <div className="absolute -bottom-16 -left-10 w-56 h-56 rounded-full bg-forest/30 blur-3xl" />

          <div className="relative max-w-xl">
            <h2 className="font-display text-3xl sm:text-4xl text-cream leading-tight">
              Make a living from what you make by hand.
            </h2>
            <p className="text-cream/70 mt-4">
              Set your own prices, talk directly to buyers, and keep the story
              behind your work intact. No factory listings, ever.
            </p>
            <Link
              to="/register"
              className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-amber text-white font-medium hover:bg-amber-dark transition-colors"
            >
              Start selling
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}