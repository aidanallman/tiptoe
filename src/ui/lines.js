// Everything anybody says. The city is the whole world, so the windows are too.
// [language, text]. Everyday words a sleepy person would really mumble.
export const MUMBLES = [
  ['en', 'mm?'], ['en', 'was that Gary?'], ['en', 'did you hear that?'], ['en', 'it’s just the pipes'], ['en', 'five more minutes'], ['en-AU', 'bloody possums'], ['sco', 'whit wis that?'],
  ['es', '¿qué fue eso?'], ['es', '¿oíste eso?'], ['es', 'cinco minutitos más'], ['ca', 'què ha estat això?'], ['eu', 'zer izan da hori?'],
  ['fr', 'c’était quoi ?'], ['fr', 'encore les voisins…'], ['de', 'was war das?'], ['de', 'hä?'], ['nl', 'wat was dat?'], ['af', 'wat was dit?'],
  ['it', 'cos’è stato?'], ['it', 'ancora cinque minuti'], ['pt-BR', 'que foi isso?'], ['pt', 'ouviste isto?'], ['ro', 'ce-a fost asta?'],
  ['sv', 'vad var det där?'], ['da', 'hvad var det?'], ['nb', 'hva var det?'], ['fi', 'mikä se oli?'], ['is', 'hvað var þetta?'], ['et', 'mis see oli?'], ['lv', 'kas tas bija?'], ['lt', 'kas čia buvo?'],
  ['pl', 'co to było?'], ['cs', 'co to bylo?'], ['sk', 'čo to bolo?'], ['hr', 'što je to bilo?'], ['hu', 'mi volt ez?'], ['tr', 'o neydi öyle?'], ['el', 'τι ήταν αυτό;'],
  ['ru', 'что это было?'], ['uk', 'що це було?'], ['bg', 'какво беше това?'], ['ka', 'ეს რა იყო?'], ['hy', 'ի՞նչ էր դա'],
  ['ja', '何の音？'], ['ja', '地震？'], ['ja', 'あと五分…'], ['zh-CN', '什么声音？'], ['zh-TW', '什麼聲音？'], ['zh-HK', '咩聲呀？'], ['ko', '무슨 소리야?'], ['ko', '뭐지?'],
  ['hi', 'ये क्या था?'], ['hi-Latn', 'kya tha yeh?'], ['ur', 'یہ کیا تھا؟'], ['bn', 'ওটা কী ছিল?'], ['pa', 'ਇਹ ਕੀ ਸੀ?'], ['ta', 'அது என்ன சத்தம்?'], ['te', 'ఏంటి ఆ శబ్దం?'], ['ne', 'के हो त्यो?'],
  ['ar', 'ما هذا الصوت؟'], ['he', 'מה זה היה?'], ['fa', 'صدای چی بود؟'],
  ['vi', 'tiếng gì vậy?'], ['th', 'เสียงอะไรน่ะ'], ['id', 'suara apa itu?'], ['ms', 'bunyi apa tu?'], ['fil', 'ano ’yun?'],
  ['sw', 'ni nini hiyo?'], ['zu', 'yini leyo?'], ['am', 'ምንድን ነው?'], ['cy', 'be’ oedd hwnna?'], ['ga', 'cad é sin?'], ['mi', 'he aha tērā?'],
];
export const RTL = new Set(['ar', 'he', 'fa', 'ur']);

export const CAUGHT = {
  statue: ['Just a statue.', 'Been here for years.', 'Holding a shoe. As statues do.'],
  lighthouse: ['Just a lighthouse.', 'The sea is around here somewhere.', 'Ships love this one.'],
  tree: ['Just a tree.', 'Rustle. Rustle.', 'Very old. Very wooden.'],
  mountain: ['Just a mountain.', 'Lovely views. Go back to bed.', 'It has always been there.'],
};

/** What Mum has to say about it, once the town has had a good look. # is how many are awake. She works through the whole list before she repeats herself. */
export const SCOLDS = [
  'Somebody rang me. # awake.', 'I knitted that jumper. # awake.', '# awake, and one of them is the vicar.', 'I can see you from the window. # awake.',
  'Very good, dear. # awake.', '# awake. I am putting the kettle on.', 'Stand up straight, at least. # awake.', 'I know my own son. # awake.',
  'The whole street has seen your socks. # awake.', '# awake. I counted twice.', 'I can hear you blushing. # awake.', '# awake. Try again, love.',
  'Your aunt is on the phone. # awake.', '# awake. Gary is on the landing.', 'You get this from your father. # awake.', '# awake. The baby had only just gone down.',
];
export const scold = (k, n) => SCOLDS[((k % SCOLDS.length) + SCOLDS.length) % SCOLDS.length].replace('#', n.toLocaleString('en'));

/** The third statue of a night. The pigeons take him at his word, and he wears it home. */
export const NEST = 'The pigeons have moved in.';

// Up to this many people woken, Mum says you sneak like... (cut points from dev/population.mjs, simulated players)
export const RANKS = [
  [0, 'a cloud'], [8, 'a cat in slippers'], [25, 'a very polite ghost'], [50, 'a careful elephant'], [90, 'a wardrobe on the stairs'],
  [160, 'a brass band'], [320, 'a brass band on a trampoline'], [600, 'the weather'], [1000, 'the end of the world, in socks'], [Infinity, 'you want to be found'],
];
/** Every statue costs a rank, and the two best are for nights without one. */
export const rankFor = (n, caught = 0) => RANKS[Math.min(RANKS.length - 1, Math.max(RANKS.findIndex(r => n <= r[0]) + caught, caught ? 2 : 0))][1];

const plural = (n, one, many) => `${n.toLocaleString('en')} ${n === 1 ? one : many}`;
const word = n => ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'][n] ?? n.toLocaleString('en');
const cap = s => s[0].toUpperCase() + s.slice(1);
/** He should have been home at ten. The night starts at 2:47 and really passes. */
export const clockAt = seconds => { const m = 167 + Math.floor((seconds || 0) / 60); return `${Math.floor(m / 60) % 12 || 12}:${String(m % 60).padStart(2, '0')}`; };

// ---- one night after another. Everything here copes with a game that has only one night.
export const NIGHTS = ['A clear night', 'The night it snowed', 'A dark and stormy night'];
const FORECAST = ['Clear skies tomorrow. No excuses.', 'Snow tomorrow. Wear both socks.', 'Storm tomorrow. Take a hat.'];
export const nightName = (n, kind) => NIGHTS[Math.max(-1, ['clear', 'snow', 'storm'].indexOf(kind))] || NIGHTS[(n - 1) % NIGHTS.length];
export const forecastAfter = n => FORECAST[n % FORECAST.length];
export const PLACES = { oldtown: 'The Old Town', canals: 'The Canals', tramtown: 'Tram Town', hills: 'The Hills', home: 'Nearly home' };

/** What Mum writes down. Every number is what really happened tonight. */
export function noteFor({ woken, steps, silent, seconds, pose, cats = 0, dogs = 0, trams = 0, houses = 0, caught = 0, bestStreak = 0, sneezed = false }) {
  // Nobody woke, so nobody told her. She wrote this before she nodded off, and he has added his own line underneath.
  if (!woken) return { secret: true, head: 'If you can read this, I fell asleep.', me: '', rank: '', lines: ['Wipe your feet. Both of them.'], bye: 'Dinner is in the oven.', sign: 'Mum x', him: [`${steps} steps. I woke NOBODY.`, 'Not even Mum.'] };
  const as = { statue: 'statue', lighthouse: 'lighthouse', tree: 'tree', mountain: 'mountain' }[pose] || 'statue', news = [];
  if (caught) news.push(caught === 1 ? `Somebody saw a ${as} on our street. We do not own a ${as}.` : caught === 2 ? 'Two statues in one night. The mayor rang.' : caught === 3 ? 'Three statues in one night. There is a nest in your hair.' : `${cap(word(caught))} statues in one night. There is a nest in your hair, and a tour bus outside.`);
  if (sneezed) news.push('Bless you, by the way.');
  if (cats) news.push(cats > 3 ? `${cap(word(cats))} cats are writing me a letter.` : `${cap(word(cats))} ${cats === 1 ? 'cat is' : 'cats are'} offended.`);
  if (bestStreak > 3) news.push(`${cap(word(bestStreak))} silent in a row. ${bestStreak > 9 ? 'I have goosebumps.' : bestStreak > 6 ? 'You get that from me.' : 'I was almost proud.'}`);
  if (woken > 420) news.push('They have all come round to tell me.');
  if (trams) news.push('The tram driver wants a word.');
  if (houses) news.push(`${cap(word(houses))} ${houses === 1 ? 'roof' : 'roofs'} to straighten in the morning.`);
  if (dogs) news.push('Next door’s dog told everybody.');
  if (!news.length) news.push('The cats send their thanks.');
  return {
    head: `You woke ${plural(woken, 'person', 'people')}.`, me: woken <= 25 && !caught ? 'And me. Only just.' : woken > 420 ? 'And me, obviously.' : 'And me.', rank: rankFor(woken, caught) === RANKS.at(-1)[1] || woken > 1000 ? 'You sneak like you want to be found.' : `You sneak like ${rankFor(woken, caught)}.`,
    lines: [silent === 0 ? `${cap(word(steps))} ${steps === 1 ? 'step' : 'steps'}. I heard them all.` : silent >= steps ? `${cap(word(steps))} steps, all of them silent.` : `${cap(word(steps))} steps, ${word(silent)} of them silent.`, ...news.slice(0, 2), `Home at ${clockAt(seconds)}. I said ten.`],
    bye: woken <= 25 && !caught ? 'I saved you the big piece.' : woken <= 130 ? 'Dinner is in the oven.' : woken <= 420 ? 'Dinner is in the oven. It was hot at ten.' : 'Dinner is gone. Everybody was hungry.', sign: woken <= 25 && !caught ? 'Mum xx' : woken <= 420 && caught < 3 ? 'Mum x' : 'Your mother x',
  };
}
export const LINK = 'https://aidanallman.github.io/tiptoe/';
export const shareText = ({ woken, steps, caught = 0 }) => woken ? `My mile-high giant tiptoed home in ${plural(steps, 'step', 'steps')} and woke ${plural(woken, 'person', 'people')}. And Mum. She says I sneak like ${rankFor(woken, caught)}.` : `My mile-high giant tiptoed home in ${plural(steps, 'step', 'steps')} and woke nobody. Not even Mum.`;
