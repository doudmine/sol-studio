import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="shell pt-48 pb-32 min-h-[70vh] flex flex-col items-start justify-center">
      <p className="micro text-terracotta-ink mb-6">404 — Surface not found</p>
      <h1 className="display text-[clamp(4rem,14vw,14rem)] leading-[0.82] mb-10">
        Lost in <span className="display-italic">material.</span>
      </h1>
      <p className="text-sm text-charcoal/65 max-w-md mb-10">
        The page you are looking for has moved, or never existed. The material world is still waiting.
      </p>
      <Link to="/" className="button-solid">Return to SŌL</Link>
    </div>
  );
}
