import Image from 'next/image';

const COUNT = 30;
const files = Array.from({ length: COUNT }, (_, i) => `/images/posters/kx-p${String(i + 1).padStart(2, '0')}.webp`);

/** One sideways-drifting row of posters. Duplicated once so the loop is seamless. */
function Row({ items, reverse }) {
  const list = [...items, ...items];
  return (
    <div className={`posters__viewport posters__row${reverse ? ' posters__row--rev' : ''}`}>
      <ul className="posters__track">
        {list.map((src, i) => {
          const dup = i >= items.length;
          return (
            <li key={`${src}-${i}`} className="posters__item" aria-hidden={dup ? 'true' : undefined}>
              <Image src={src} alt="" width={320} height={480} sizes="128px" loading="lazy" unoptimized />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Two rows of movie and series posters (decorative), drifting in opposite directions. */
export default function PosterStrip() {
  const half = COUNT / 2;
  return (
    <div className="posters" aria-label="A selection of movie and series posters from the VOD library" role="group">
      <Row items={files.slice(0, half)} />
      <Row items={files.slice(half)} reverse />
    </div>
  );
}
