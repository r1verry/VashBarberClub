import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import Photo from '../components/Photo';
import { gallery, img } from '../data';
import { useLang } from '../i18n';
export default function Gallery() {
  const { t } = useLang(); const g = t.gallery;
  const [n, setN] = useState(0); const ref = useRef<HTMLDialogElement>(null);
  const move = (d: number) => setN(v => (v + d + gallery.length) % gallery.length);
  return <section id="gallery" className="wrap pb-24">
    <h2>{g.title}</h2>
    <div className="mt-12 grid auto-rows-[11rem] grid-cols-2 gap-2 md:auto-rows-[18rem] md:grid-cols-4">
      {gallery.map((id, i) => <button key={id} aria-label={`${g.open}: ${g.alts[i]}`} onClick={() => { setN(i); ref.current?.showModal(); }}
        className={`overflow-hidden ${i === 0 || i === 3 ? 'col-span-2' : ''}`}><Photo id={id} alt={g.alts[i]} className="transition duration-500 hover:scale-105" /></button>)}
    </div>
    <dialog ref={ref} aria-label={g.title} onKeyDown={e => { if (e.key === 'ArrowLeft') move(-1); if (e.key === 'ArrowRight') move(1); }}>
      <img src={img(gallery[n], 1600)} alt={g.alts[n]} className="max-h-[75svh] w-full object-contain" />
      <div className="flex items-center justify-between gap-3 py-3">
        <button className="p-3" aria-label={t.prev} onClick={() => move(-1)}><ChevronLeft /></button><span>{g.alts[n]}</span>
        <button className="p-3" aria-label={t.next} onClick={() => move(1)}><ChevronRight /></button>
        <button className="p-3" aria-label={t.close} onClick={() => ref.current?.close()}><X /></button>
      </div>
    </dialog>
  </section>;
}
