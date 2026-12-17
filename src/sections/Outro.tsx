import { Clock, MapPin, Phone } from 'lucide-react';
import { useLang } from '../i18n';
export function Reviews() {
  const { t } = useLang();
  return <section id="reviews" className="bg-graphite py-24"><div className="wrap">
    <h2>{t.reviews.title}</h2><p className="mt-4 text-gold">{t.reviews.note}</p>
    {t.reviews.items.map(([text, name], i) => <figure key={name} className={`mt-12 max-w-2xl ${i === 1 ? 'md:ml-auto' : ''}`}>
      <blockquote className="font-display text-3xl leading-snug">{text}</blockquote><figcaption className="mt-3 text-milk/60">{name}</figcaption>
    </figure>)}
  </div></section>;
}
export function Contacts() {
  const { t } = useLang(); const c = t.contacts;
  const rows = [[MapPin, c.address], [Phone, c.phone], [Clock, c.hours]] as const;
  return <section id="contacts" className="wrap grid gap-10 py-24 md:grid-cols-2">
    <div><h2>{c.title}</h2><ul className="mt-10 space-y-5">{rows.map(([Icon, text]) => <li key={text} className="flex gap-4"><Icon className="shrink-0 text-gold" aria-hidden />{text}</li>)}</ul></div>
    <div className="grid min-h-72 place-items-center border border-gold/40 bg-graphite text-milk/60">{c.map}</div>
  </section>;
}
export function Footer() {
  const { t } = useLang();
  return <footer className="border-t border-milk/15 pt-12 pb-[calc(3rem+env(safe-area-inset-bottom))]"><div className="wrap">
    <a href="#top" className="font-display text-4xl">VASH BARBER CLUB</a>
    <nav className="my-6 flex flex-wrap gap-x-6 gap-y-3">{Object.entries(t.nav).map(([id, l]) => <a key={id} href={`#${id}`} className="hover:text-gold">{l}</a>)}<a href="#booking" className="text-gold">{t.book}</a></nav>
    <p className="text-sm text-milk/60">{t.contacts.address}<br />{t.contacts.phone}<br />{t.contacts.hours}</p>
  </div></footer>;
}
