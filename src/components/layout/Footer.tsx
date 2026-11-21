import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useCollections } from '@/hooks/useCommerce';

export function Footer() {
  const { data: collections } = useCollections();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail('');
  };

  return (
    <footer className="bg-deep-black text-warm-white">
      <div className="shell pt-24 md:pt-36 pb-10">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-16 pb-24">
          <div>
            <p className="micro text-limestone/55 mb-8">Stay close to the material</p>
            <h2 className="display text-[clamp(3rem,7vw,7rem)] leading-[0.9] max-w-2xl">
              Notes from the <span className="display-italic text-terracotta-light">surface world.</span>
            </h2>
          </div>
          <div className="lg:pt-24">
            <p className="text-sm text-limestone/60 max-w-md mb-8">
              Occasional dispatches on new materials, architectural projects and the ideas shaping contemporary surfaces.
            </p>
            {submitted ? (
              <div className="border border-terracotta/50 p-5" role="status">
                <p className="micro text-terracotta-light mb-2">Demo only</p>
                <p className="text-sm text-limestone/70">This is a prototype — your email was not stored or sent.</p>
                <button type="button" onClick={() => setSubmitted(false)} className="micro link-line mt-4">
                  Try again
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="flex items-end gap-4 border-b border-limestone/30 pb-3">
                <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Your email address"
                  className="flex-1 bg-transparent border-0 outline-none text-lg placeholder:text-limestone/55 py-2"
                />
                <button type="submit" aria-label="Subscribe" className="hover:text-terracotta-light transition-colors">
                  <ArrowUpRight size={26} strokeWidth={1} />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 border-t border-warm-white/15 py-14">
          <div>
            <p className="micro text-limestone/55 mb-6">Navigate</p>
            <ul className="space-y-3 text-sm text-limestone/80">
              <li><Link className="link-line" to="/collections">Collections</Link></li>
              <li><Link className="link-line" to="/inspiration">Inspiration</Link></li>
              <li><Link className="link-line" to="/about">About</Link></li>
              <li><Link className="link-line" to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <p className="micro text-limestone/55 mb-6">Materials</p>
            <ul className="space-y-3 text-sm text-limestone/80">
              {collections.slice(0, 4).map((collection) => (
                <li key={collection.handle}>
                  <Link className="link-line" to={`/collections/${collection.handle}`}>{collection.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="micro text-limestone/55 mb-6">Visit</p>
            <address className="not-italic text-sm text-limestone/80 space-y-1 leading-relaxed">
              Studio 14, Rue des Ateliers<br />
              Casablanca 20000, Morocco<br />
              <a href="mailto:hello@sol-material.com" className="link-line mt-3 inline-block">hello@sol-material.com</a>
            </address>
          </div>
          <div>
            <p className="micro text-limestone/55 mb-6">Elsewhere</p>
            <ul className="space-y-3 text-sm text-limestone/80">
              <li><a className="link-line" href="https://www.instagram.com" target="_blank" rel="noreferrer">Instagram ↗</a></li>
              <li><a className="link-line" href="https://www.pinterest.com" target="_blank" rel="noreferrer">Pinterest ↗</a></li>
              <li><a className="link-line" href="https://www.behance.net" target="_blank" rel="noreferrer">Behance ↗</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 border-t border-warm-white/15 pt-8">
          <span className="display text-[clamp(6rem,22vw,22rem)] leading-[0.7] tracking-[0.06em] text-limestone/90">SŌL</span>
          <div className="text-limestone/55 micro space-y-2 md:text-right">
            <p>© {new Date().getFullYear()} SŌL Material Studio</p>
            <p>Material is the beginning.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
