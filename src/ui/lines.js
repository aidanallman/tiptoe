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

// Up to this many people woken, Mum says you sneak like... (cut points from dev/population.mjs, simulated players)
export const RANKS = [
  [0, 'a cloud'], [8, 'a cat in slippers'], [25, 'a very polite ghost'], [50, 'a careful elephant'], [90, 'a wardrobe on the stairs'],
  [160, 'a brass band'], [320, 'a brass band on a trampoline'], [Infinity, 'the weather'],
];
export const rankFor = n => RANKS.find(r => n <= r[0])[1];

const plural = (n, one, many) => `${n.toLocaleString('en')} ${n === 1 ? one : many}`;
const word = n => ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][n] ?? n.toLocaleString('en');
const cap = s => s[0].toUpperCase() + s.slice(1);
const spell = s => { s = Math.round(s); const m = Math.floor(s / 60), r = s % 60; return m ? `${m} min ${String(r).padStart(2, '0')}` : `${r} seconds`; };

/** What Mum writes down. Only things that really happened tonight. */
export function noteFor({ woken, steps, silent, seconds, pose, cats = 0, dogs = 0, trams = 0, houses = 0, caught = 0, bestStreak = 0, sneezed = false }) {
  const as = { statue: 'statue', lighthouse: 'lighthouse', tree: 'tree', mountain: 'mountain' }[pose] || 'statue', news = [];
  if (sneezed) news.push('Bless you, by the way.');
  if (cats) news.push(`${cap(word(cats))} ${cats === 1 ? 'cat is' : 'cats are'} offended.`);
  if (caught) news.push(caught === 1 ? `You made a lovely ${as}.` : caught === 2 ? 'You hid in plain sight twice.' : `You hid in plain sight ${word(caught)} times.`);
  if (trams) news.push('The tram driver wants a word.');
  if (houses) news.push(`${cap(word(houses))} ${houses === 1 ? 'roof' : 'roofs'} to straighten in the morning.`);
  if (bestStreak > 3) news.push(`${cap(word(bestStreak))} silent in a row. I was almost proud.`);
  if (dogs) news.push('Next door’s dog told everybody.');
  if (!news.length) news.push('The cats send their thanks.');
  return {
    head: woken ? `You woke ${plural(woken, 'person', 'people')}.` : 'You woke nobody.', me: woken ? 'And me.' : 'Except me.', rank: `You sneak like ${rankFor(woken)}.`,
    lines: [silent === 0 ? `${cap(word(steps))} ${steps === 1 ? 'step' : 'steps'}. I heard them all.` : silent >= steps ? `${cap(word(steps))} steps, all of them silent.` : `${cap(word(steps))} steps, ${word(silent)} of them silent.`, ...news.slice(0, 2), `Home in ${spell(seconds)}.`],
  };
}
export const shareText = ({ woken }) => woken ? `I crossed a sleeping city and woke ${plural(woken, 'person', 'people')}. And Mum.` : 'I crossed a sleeping city and woke nobody. Except Mum.';
