import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';

const columns = [
  {
    title: 'Shop',
    links: ['Woodwork', 'Pottery & Ceramics', 'Jewelry', 'Wall Art'],
  },
  {
    title: 'Sell',
    links: [
      'Become a creator',
      'Creator guidelines',
      'Pricing your work',
      'Success stories',
    ],
  },
  {
    title: 'Support',
    links: [
      'Help center',
      'Shipping & returns',
      'Trust & safety',
      'Contact us',
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-cream/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10">

          <div className="lg:col-span-2">
            <div className="flex items-center gap-2">
              <span className="font-display italic text-2xl text-cream">
                Craft
              </span>

              <span className="font-display font-semibold text-2xl text-amber -ml-2">
                Connect
              </span>
            </div>

            <p className="text-sm mt-4 max-w-xs">
              A marketplace for handmade goods and the independent creators
              behind them.
            </p>

            <div className="flex items-center gap-3 mt-6">
              <button
                aria-label="Contact"
                className="p-2.5 rounded-full border border-cream/20 hover:border-amber hover:text-amber transition-colors"
              >
                <Mail size={16} />
              </button>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-cream font-medium text-sm">
                {col.title}
              </h4>

              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <Link
                      to="/explore"
                      className="text-sm hover:text-amber transition-colors"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        <div className="mt-14 pt-8 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/50">
          <p>
            &copy; {new Date().getFullYear()} CraftConnect.
            Made with care, sold by hand.
          </p>

          <div className="flex gap-6">
            <Link to="/" className="hover:text-cream/80">
              Privacy
            </Link>

            <Link to="/" className="hover:text-cream/80">
              Terms
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}




