import Photo from '../components/Photo';
import { portraits, services } from '../data';
import { useLang } from '../i18n';
export function Services() {
  const { t } = useLang(); const s = t.services;
  return <section id="services" className="bg-milk py-24 text-ink"><div className="wrap">
    <h2>{s.title}</h2>
    <div className="mt-12 grid gap-x-20 gap-y-12 md:grid-cols-2">{s.groups.map((g, gi) => <div key={g}>
      <h3 className="border-b border-ink pb-3 text-3xl">{g}</h3>
      <ul>{services.map(([group, min, price], i) => group === gi && <li key={i} className="flex justify-between gap-4 py-4">
        <span>{s.names[i]}<small className="block text-ink/60">{min} {s.min}</small></span>
        <span className="font-bold whitespace-nowrap">{price} {s.cur}</span></li>)}</ul>
    </div>)}</div>
  </div></section>;
}
export function Team() {
  const { t } = useLang();
  return <section id="team" className="wrap py-24">
    <h2>{t.team.title}</h2>
    <div className="mt-12 grid gap-8 md:grid-cols-3">{t.team.people.map((p, i) => <article key={i} className={i === 1 ? 'md:mt-16' : ''}>
      <div className="aspect-[3/4]"><Photo id={portraits[i]} alt={p.name} className="grayscale" /></div>
      <h3 className="mt-5 text-3xl">{p.name}</h3><p className="mt-2 text-milk/70">{p.text}</p>
    </article>)}</div>
  </section>;
}
