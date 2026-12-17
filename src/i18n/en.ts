import type { Dict } from './uk';
export const en: Dict = {
  title: 'VASH BARBER CLUB — barbershop',
  description: 'Men’s haircuts, shaves and beard care. A demo barbershop website.',
  nav: { about: 'About', services: 'Services', team: 'Team', gallery: 'Gallery', reviews: 'Reviews', contacts: 'Contacts' },
  book: 'Book', menu: 'Menu', close: 'Close', prev: 'Previous photo', next: 'Next photo', language: 'Language', skip: 'Skip to content',
  hero: { title: 'A cut that keeps its shape', text: 'A men’s club where the barber listens first and picks up the scissors second.', alt: 'Barber at work' },
  about: { title: 'Craft without rush',
    story: 'In our demo story, VASH began in 2019 with two chairs and one rule: every guest gets a full slot.',
    philosophy: 'We cut so the shape still looks good three weeks later and takes five minutes to style at home.',
    points: ['A consultation before every cut', 'Sterile tools for every guest', 'Coffee or tea while you wait'], alt: 'Barbershop interior' },
  services: { title: 'Services and prices', min: 'min', cur: 'UAH', groups: ['Haircuts', 'Beard and shave', 'Combos', 'Care'],
    names: ['Classic cut', 'Fade', 'Clipper cut', 'Beard shaping', 'Royal shave', 'Cut and beard', 'Full ritual', 'Grey blending', 'Facial care'] },
  team: { title: 'Barbers', any: 'Any barber', people: [
    { name: 'Andrii', text: 'Classics and scissor cuts. Likes a clean parting and a quiet chat.' },
    { name: 'Maksym', text: 'Fades and texture. Will show you how to style it at home.' },
    { name: 'Danylo', text: 'Beards and straight-razor shaves with hot towels.' }] },
  gallery: { title: 'Gallery', open: 'Enlarge', alts: ['Chair and interior', 'Scissor cut', 'Barber tools', 'Finished cut', 'The shop floor', 'Clipper work'] },
  reviews: { title: 'Reviews', note: 'Demo reviews: all names and texts are fictional.',
    items: [['Came in before an interview. Neat and precise, just as asked.', 'Oleh'], ['My first razor shave. Now I see why it takes an hour.', 'Ihor'], ['Three weeks on and the fade still holds.', 'Taras']] },
  form: { title: 'Online booking', note: 'Demo form: nothing is sent and no real booking is made.',
    service: 'Service', master: 'Barber', date: 'Date', time: 'Time', name: 'Name', phone: 'Phone', choose: 'Choose', submit: 'Check booking',
    errors: { service: 'Choose a service', date: 'Choose today or a later date', time: 'Choose an available time', name: 'Enter your name (at least 2 letters)', phone: 'Enter a number with 10 to 15 digits' },
    fix: 'Please fix the marked fields.', ok: 'The form is filled in correctly. This is a demo, so no booking was sent.' },
  contacts: { title: 'Contacts', address: '1 Sample Street, Kyiv (demo address)', phone: '+380 00 000 00 00 (demo number)', hours: 'Daily 10:00–21:00', map: 'Map goes here' }
};
