/**
 * Teksten voor /start (NL) en /en/start (EN).
 * Prijzen staan NIET hier maar in src/config/start.ts.
 */
import { plans, contentDay, singleHourPrice, eur, type Plan } from '../config/start';

export type Lang = 'nl' | 'en';

const planLabel = {
  nl: (p: Plan) => `${eur(p.price)} per maand (${p.hours} uur)`,
  en: (p: Plan) => `${eur(p.price)} per month (${p.hours} hours)`,
};

export const t = {
  nl: {
    lang: 'nl',
    path: '/start',
    altPath: '/en/start',
    altLabel: 'EN',
    meta: {
      title: 'Repetitieruimte Rotterdam 24/7 & muziekcontent laten maken | Anytime Music',
      description: `Repetitieruimte in Rotterdam, 24/7 onder voorbehoud van beschikbaarheid. Abonnement vanaf ${eur(plans[0].price)} per maand voor 3 uur. Content Day vanaf ${eur(contentDay.fromPrice)} excl. btw.`,
    },
    header: { whatsapp: 'App ons', book: 'Boek nu', home: 'Anytime Music, naar de homepage' },
    hero: {
      eyebrow: 'Start hier',
      title: ['Jouw studio. 24/7.', 'Repeteren of content maken?'],
      sub: 'Met de smart lock kom je er dag en nacht in, onder voorbehoud van beschikbaarheid, midden in Rotterdam. Volledige backline, PA, drums en recording staan klaar. Maandelijks opzegbaar.',
      membership: `vanaf ${eur(plans[0].price)} per maand voor 3 uur`,
      choiceRoom: 'Ik zoek een repetitieruimte',
      choiceRoomSub: 'Maandplannen van 3 tot 16 uur',
      choiceContent: 'Ik wil content voor mijn muziek',
      choiceContentSub: `Content Day vanaf ${eur(contentDay.fromPrice)} excl. btw`,
      tour: 'Boek een gratis rondleiding',
      whatsapp: 'Vragen? App ons direct',
      trust: ['24/7 (onder voorbehoud van beschikbaarheid)', 'Plug & play', 'Persoonlijke in-ear mix', 'Maandelijks opzegbaar', 'Rotterdam'],
    },
    pains: {
      title: 'Herken je dit?',
      items: [
        { who: 'Producer', text: 'Je wilt werken wanneer de inspiratie komt, maar er is nergens plek op jouw tijd.' },
        { who: 'Band', text: 'Elke repetitie eerst een uur je setup opbouwen, en na afloop weer alles afbreken.' },
        { who: 'Artiest', text: 'Je release staat klaar, maar je hebt geen content om hem te promoten.' },
        { who: 'Iedereen', text: 'Losse studio\'s zijn duur, en je betaalt elke keer opnieuw de hoofdprijs.' },
      ],
    },
    room: {
      eyebrow: '🎶 Repetitieruimte',
      title: 'Kies je maandplan',
      sub: `Vanaf ${eur(plans[0].price)} per maand voor 3 uur. Ideaal om regelmatig te repeteren en aan je muziek te werken. Maandelijks opzegbaar.`,
      vat: 'Alle prijzen zijn excl. btw.',
      perMonth: 'per maand',
      audience: {
        'producers-solo': 'Voor producers en solo-artiesten',
        'producers-artists': 'Voor producers en artiesten',
        bands: 'Voor bands',
        'bands-weekly': 'Voor bands die wekelijks repeteren',
      },
      hours: (h: number) => `${h} uur per maand`,
      perHour: (n: number) => `${eur(n)} per uur`,
      saving: (n: number) => `${eur(singleHourPrice - n)} per uur goedkoper dan los`,
      popular: 'Meest gekozen',
      cta: 'Kies dit plan',
      waMsg: (p: Plan) => `Hoi, ik heb interesse in het abonnement van ${planLabel.nl(p)}.`,
      single: {
        title: 'Liever eenmalig?',
        text: `Losse boeking ${eur(singleHourPrice)} per uur excl. btw, zonder abonnement.`,
        cta: 'Boek een los uur',
      },
      usp: 'Plug & play. Je persoonlijke in-ear mix, X32-scene en lichtscène blijven bewaard. Binnenlopen en meteen spelen.',
    },
    content: {
      eyebrow: '🎬 Content Day',
      title: 'Content Day',
      sub: 'Drie vormen voor muziekcontent. Alleen Starter heeft een prijs. Monthly en Growth vraag je aan via DM.',
      fromWord: 'vanaf',
      vat: 'excl. btw',
      options: {
        starter: { name: 'Starter', detail: '2 posts', note: '', via: '' },
        monthly: { name: 'Monthly', detail: '5 posts', note: 'Content voor een maand', via: 'Via DM' },
        growth: { name: 'Growth', detail: '8 weken content', note: 'Een kant-en-klaar plan', via: 'Via DM' },
      },
      cta: 'DM "CONTENT DAY"',
    },
    roles: {
      title: 'Twijfel je? Kies op basis van je rol',
      items: [
        { id: 'producer', title: 'Producer', text: `${eur(plans[0].price)}-, ${eur(plans[1].price)}- of ${eur(plans[2].price)}-plan`, href: '#ruimte' },
        { id: 'band', title: 'Band', text: `${eur(plans[3].price)}-plan, of ${eur(plans[4].price)} bij wekelijkse repetities`, href: '#ruimte' },
        { id: 'artiest', title: 'Artiest', text: `Content Day vanaf ${eur(contentDay.fromPrice)}`, href: '#content' },
      ],
      go: 'Bekijk',
    },
    faq: {
      title: 'Veelgestelde vragen',
      items: [
        { q: 'Hoe werkt 24/7 toegang?', a: 'Je reserveert online, onder voorbehoud van beschikbaarheid. Op je gereserveerde tijd open je de deur met de smart lock. Je hebt geen sleutel nodig en er hoeft niemand op je te wachten, ook niet midden in de nacht.' },
        { q: 'Wat staat er in de ruimte?', a: 'Een volledige backline, PA, drums en recording. Je neemt je instrument mee en kunt meteen spelen.' },
        { q: 'Kan ik maandelijks opzeggen?', a: 'Ja. Alle abonnementen zijn maandelijks opzegbaar.' },
        { q: 'Wat als ik meer uren nodig heb?', a: `Je stapt over naar een groter plan, of je boekt losse uren voor ${eur(singleHourPrice)} per uur excl. btw.` },
        { q: 'Wat is Content Day?', a: `Starter is 2 posts, vanaf ${eur(contentDay.fromPrice)} excl. btw. Monthly is 5 posts, content voor een maand. Growth is 8 weken content met een kant-en-klaar plan. Monthly en Growth hebben geen vaste prijs: stuur een DM met CONTENT DAY.` },
        { q: 'Kan ik eerst komen kijken?', a: 'Ja, je bent welkom voor een gratis rondleiding. Plan hem via de contactpagina.' },
      ],
    },
    final: {
      title: 'Nog niet zeker?',
      text: 'App ons of kom langs voor een gratis rondleiding.',
      wa: 'App ons',
      waMsg: 'Hoi, ik heb een vraag over Anytime Music.',
      tour: 'Boek een gratis rondleiding',
    },
    sticky: { wa: 'WhatsApp' },
    footer: { address: 'Gustoweg 39, 3029 AR Rotterdam', instagram: 'Instagram' },
    headerWaMsg: 'Hoi, ik heb een vraag over Anytime Music.',
    heroWaMsg: 'Hoi, ik kom via de startpagina en heb een vraag.',
    stickyWaMsg: 'Hoi, ik heb een vraag over Anytime Music.',
  },

  en: {
    lang: 'en',
    path: '/en/start',
    altPath: '/start',
    altLabel: 'NL',
    meta: {
      title: '24/7 rehearsal space Rotterdam & music content production | Anytime Music',
      description: `Rehearsal space in Rotterdam, 24/7 subject to availability. Plans from ${eur(plans[0].price)} per month for 3 hours. Content Day from ${eur(contentDay.fromPrice)} excl. VAT.`,
    },
    header: { whatsapp: 'Text us', book: 'Book now', home: 'Anytime Music, go to the homepage' },
    hero: {
      eyebrow: 'Start here',
      title: ['Your studio. 24/7.', 'Rehearse or create content?'],
      sub: 'Get in day or night with the smart lock, subject to availability, right in Rotterdam. Full backline, PA, drums and recording are ready to go. Cancel monthly.',
      membership: `from ${eur(plans[0].price)} per month for 3 hours`,
      choiceRoom: "I'm looking for a rehearsal space",
      choiceRoomSub: 'Monthly plans from 3 to 16 hours',
      choiceContent: 'I want content for my music',
      choiceContentSub: `Content Day from ${eur(contentDay.fromPrice)} excl. VAT`,
      tour: 'Book a free tour',
      whatsapp: 'Questions? Text us directly',
      trust: ['24/7 (subject to availability)', 'Plug & play', 'Personal in-ear mix', 'Cancel monthly', 'Rotterdam'],
    },
    pains: {
      title: 'Sound familiar?',
      items: [
        { who: 'Producer', text: 'You want to work when inspiration hits, but there is nowhere to go on your own time.' },
        { who: 'Band', text: 'Every rehearsal starts with an hour of setting up, and ends with tearing it all down.' },
        { who: 'Artist', text: "Your release is ready, but you don't have the content to promote it." },
        { who: 'Everyone', text: 'Hourly studios are expensive, and you pay full price every single time.' },
      ],
    },
    room: {
      eyebrow: '🎶 Rehearsal space',
      title: 'Pick your monthly plan',
      sub: `From ${eur(plans[0].price)} per month for 3 hours. Perfect for rehearsing regularly and working on your music. Cancel monthly.`,
      vat: 'All prices are excl. VAT.',
      perMonth: 'per month',
      audience: {
        'producers-solo': 'For producers and solo artists',
        'producers-artists': 'For producers and artists',
        bands: 'For bands',
        'bands-weekly': 'For bands that rehearse weekly',
      },
      hours: (h: number) => `${h} hours per month`,
      perHour: (n: number) => `${eur(n)} per hour`,
      saving: (n: number) => `${eur(singleHourPrice - n)}/hour less than booking single hours`,
      popular: 'Most popular',
      cta: 'Choose this plan',
      waMsg: (p: Plan) => `Hi, I'm interested in the ${planLabel.en(p)} plan.`,
      single: {
        title: 'Just once?',
        text: `Single booking ${eur(singleHourPrice)} per hour excl. VAT, no subscription.`,
        cta: 'Book a single hour',
      },
      usp: 'Plug & play. Your personal in-ear mix, X32 scene and lighting scene are saved. Walk in and play.',
    },
    content: {
      eyebrow: '🎬 Content Day',
      title: 'Content Day',
      sub: 'Three ways to get content for your music. Only Starter has a price. Ask for Monthly and Growth by DM.',
      fromWord: 'from',
      vat: 'excl. VAT',
      options: {
        starter: { name: 'Starter', detail: '2 posts', note: '', via: '' },
        monthly: { name: 'Monthly', detail: '5 posts', note: 'A month of content', via: 'By DM' },
        growth: { name: 'Growth', detail: '8 weeks of content', note: 'A ready-made plan', via: 'By DM' },
      },
      cta: 'DM "CONTENT DAY"',
    },
    roles: {
      title: 'Not sure? Choose by role',
      items: [
        { id: 'producer', title: 'Producer', text: `${eur(plans[0].price)}, ${eur(plans[1].price)} or ${eur(plans[2].price)} plan`, href: '#ruimte' },
        { id: 'band', title: 'Band', text: `${eur(plans[3].price)} plan, or ${eur(plans[4].price)} if you rehearse weekly`, href: '#ruimte' },
        { id: 'artiest', title: 'Artist', text: `Content Day from ${eur(contentDay.fromPrice)}`, href: '#content' },
      ],
      go: 'View',
    },
    faq: {
      title: 'FAQ',
      items: [
        { q: 'How does 24/7 access work?', a: 'You book online, subject to availability. At your booked time you open the door with the smart lock. No key, and nobody needs to wait for you, even in the middle of the night.' },
        { q: "What's in the room?", a: 'A full backline, PA, drums and recording. Bring your instrument and start playing.' },
        { q: 'Can I cancel monthly?', a: 'Yes. All plans can be cancelled monthly.' },
        { q: 'What if I need more hours?', a: `Switch to a bigger plan, or book extra single hours at ${eur(singleHourPrice)} per hour excl. VAT.` },
        { q: 'What is Content Day?', a: `Starter is 2 posts, from ${eur(contentDay.fromPrice)} excl. VAT. Monthly is 5 posts, a month of content. Growth is 8 weeks of content with a ready-made plan. Monthly and Growth have no set price: send a DM with CONTENT DAY.` },
        { q: 'Can I come and have a look first?', a: 'Yes, you are welcome for a free tour. Plan it through the contact page.' },
      ],
    },
    final: {
      title: 'Still not sure?',
      text: 'Text us or drop by for a free tour.',
      wa: 'Text us',
      waMsg: 'Hi, I have a question about Anytime Music.',
      tour: 'Book a free tour',
    },
    sticky: { wa: 'WhatsApp' },
    footer: { address: 'Gustoweg 39, 3029 AR Rotterdam', instagram: 'Instagram' },
    headerWaMsg: 'Hi, I have a question about Anytime Music.',
    heroWaMsg: 'Hi, I came via the start page and have a question.',
    stickyWaMsg: 'Hi, I have a question about Anytime Music.',
  },
};

export type Copy = (typeof t)['nl'];

