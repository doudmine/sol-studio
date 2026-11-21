interface MarqueeProps {
  items: string[];
  separator?: string;
  reverse?: boolean;
}

export function Marquee({ items, separator = '✳', reverse = false }: MarqueeProps) {
  const track = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-charcoal/15 py-5" aria-hidden="true">
      <div
        className="flex w-max animate-marquee items-center"
        style={{ animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        {track.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center whitespace-nowrap">
            <span className="display text-[clamp(1.5rem,3.2vw,2.6rem)] italic px-6">{item}</span>
            <span className="text-terracotta text-xs mx-2">{separator}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
