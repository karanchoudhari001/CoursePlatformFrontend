import { Link } from 'react-router-dom';
import { Mail, Phone, Ticket } from 'lucide-react';

// Contact details are placeholders.
const COLS = [
  { title: 'Programmes', links: ['BCA', 'MCA', 'BBA', 'MBA', 'B.Tech'] },
  { title: 'Company', links: ['About us', 'Contact', 'Privacy policy', 'Terms of use'] },
];

const linkCls = 'hover:text-marker focus-visible:text-marker focus-visible:outline-none';

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.6fr_1fr_1fr_1.3fr]">
        <div>
          <Link to="/" className="flex items-center gap-2">
            <Ticket className="h-6 w-6 -rotate-12 text-marker" strokeWidth={2.2} />
            <span className="font-display text-xl font-extrabold tracking-tight">CoursePlatform</span>
          </Link>
          <p className="mt-4 max-w-xs text-[0.95rem] text-white/70">
            Recorded degree and career courses, with counsellors who help you choose the right one.
          </p>
        </div>

        {COLS.map((c) => (
          <div key={c.title}>
            <h3 className="font-display font-bold">{c.title}</h3>
            <ul className="mt-4 space-y-2.5 text-[0.95rem] text-white/70">
              {c.links.map((l) => (
                <li key={l}><a href="#" className={linkCls}>{l}</a></li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h3 className="font-display font-bold">Talk to a counsellor</h3>
          <ul className="mt-4 space-y-2.5 text-[0.95rem] text-white/70">
            <li><a href="tel:+910000000000" className={`flex items-center gap-2 ${linkCls}`}><Phone className="h-4 w-4" /> +91 00000 00000</a></li>
            <li><a href="mailto:support@example.com" className={`flex items-center gap-2 ${linkCls}`}><Mail className="h-4 w-4" /> support@example.com</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <p className="mx-auto max-w-6xl px-4 py-5 text-sm text-white/55 sm:px-6">
          © {new Date().getFullYear()} CoursePlatform. All rights reserved.
        </p>
      </div>
    </footer>
  );
}