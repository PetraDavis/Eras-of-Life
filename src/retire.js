// ===== RETIRED SPECIES (Petra 2026-12-15): Grinners, Felisari, Dryad, Half-giant (and Dwarf, Petra 2026-12-15).
// They stay in SP so old saves and NPCs keep working, but they are removed from SPK, so no new ones are born,
// met, offered by fae deals or the Rite, rolled in the quiz, or taught at magic school. Their books are hidden.
var SPGONE=['grinner','felisari','dryad','giant','dwarf','demon','elf','merfolk','angel','vampire'];
// the hiding-from-hunters class stays; its dwarf teacher is replaced by a vampire teacher
{const t=TEACH.find(t=>t.k==='powers');if(t&&(t.sp==='elf'||t.sp==='angel')){t.sp='ekoni';t.d='Calm and patient, with very light blonde hair and sky blue eyes. She never raises her voice, and she always knows who is not paying attention.'}}
{const t=TEACH.find(t=>t.k==='hunters');if(t&&(t.sp==='dwarf'||t.sp==='vampire')){t.sp='dacika';t.n='Master Orrin Greycloak';t.d='Gruff and strict, with eyes so dark they swallow the light. He has hidden hundreds of students in the shadows from hunters, and he never lets anyone forget it.'}}
// Petra 2026-12-16: vampires retired. Sable, the hidden-world history teacher, is now a Prisani (old and patient).
{const t=TEACH.find(t=>t.k==='history');if(t&&t.sp==='vampire'){t.sp='prisani';t.d='Was actually there for most of it. She speaks very slowly, and you can hear a faint chime when she laughs.'}}
for(const k of SPGONE){const i=SPK.indexOf(k);if(i>=0)SPK.splice(i,1)}
var TEACHGONE=[];for(let i=TEACH.length-1;i>=0;i--)if(SPGONE.includes(TEACH[i].sp))TEACHGONE.push(...TEACH.splice(i,1));
{for(const b of LIBB){if(b.t==='Old Earth Fairy Tales, Restored Archive')b.sp=['fae'];}}
{const L=LIBB;for(let i=L.length-1;i>=0;i--){const b=L[i];if(b.sp.includes('*'))continue;const left=b.sp.filter(x=>!SPGONE.includes(x));if(!left.length)L.splice(i,1);else b.sp=left}
 const fix={"Hunting tips thread (pinned)":"Sea folk: check who smells like the ocean in a landlocked town. Check the pool cameras for faint scales. And watch who always finds an excuse to go swimming.",
 "Brother Aldous's Secret Bestiary":"The spider-dragon in our cellar was gentle and spun silk for the altar cloths. She asked for nothing but a quiet corner and a little warmth. I hid this book so the bishop would never find her.",
 "A Lady Naturalist's Unpublished Notebook":"My nephew gives everyone little shocks and loves thunderstorms. When he is upset, the sky goes gray over the garden. I shall never publish this. He is my family, not my specimen.",
 "Old Earth Fairy Tales, Restored Archive":"Long ago on Old Earth, the fae danced in rings of light and sang to the stars on midsummer nights. Nobody knows if they were ever real.",
 "Signs of the Hidden Among Us":"If the child cannot tell a lie, even to save itself, note it. If a star fell the night it was born and its hair shines white under the moon, note it. Report every note to the bishop.",
 "The Burned Diary of a Witchfinder":"The golden boy healed my horse with his hands. I was told to report him. I could not do it. [pages missing]",
 "Marks on the Tally Stick":"Water beading off the skin like rain off a leaf: the lotus-kin. Frost on summer grass: the cold one. Little gems where someone rested: the clear ones.",
 "The Saga of the Hidden Kinds":"Know your kin by small signs. The lotus-folk must visit the water. The fire-folk must stay out of the rain. The clear ones must stay away from loud horns. The mirror-faced ones are not welcome at the fae court, but they are kin all the same. Shelter any of us who knock at your door.",
 "Which Magical Species Are You? Take the Quiz!":"Do you like pizza? You're a Saela! Do you love the color purple? Definitely a fae. Do you stay up late on your phone? Sorry, you're a Dacika.",
 "Anomalous Lifespans in Hidden Populations":"Estimated extra years beyond a human life: wechuge 40, Blank 50, Calune 120, Tempestari 150, Saela 150, Ekoni 180, Loluria 200, Slaemira 200, Dacika 220, Halcyra 250, Pystra 250, Veirora 250, Umbral 300, fae 375, Aracinia 400, Prisani 400, Starborn 450, Quamirii 500. The human children of long-lived subjects age normally.",
 "SafeHaven":"Tonight: clear skies, good for Starborn. Heat warning Saturday, Veirora and wechuge stay cool. Hunter sighting near the old church; Umbral, stay in the shadows. Fireworks downtown Friday, so Prisani and Slaemira friends, find somewhere quiet. Reminder: changing your name too often gets noticed. Stay safe.",
 "OmniPedia: Magical Species (auto-written)":"Fae are a type of insect. Aracinia are robots built in 2089. Pystra love swimming and are the best divers in the solar system. Starborn come from the planet Neptune.",
 "The Collector's Catalogue, Private Edition":"One bolt of spider-silk: a fortune. One pinch of star-dust: a larger fortune. One ribbon of living aurora: name your price. A real fae for the glass room: inquire in person.",
 "The Lost Roll of the Shining Ones":"Little cousins, sing to calm a frightened crowd. Do not lie, fae children, for you cannot, and do not try to, for it hurts to fail. [the rest is crumbled away]",
 "Mars Medical Bay, Case Notes":"The Saela patient overheats in the warm domes and asks for ice water every few hours. The Tempestari patient is miserable in the sealed domes; there is no wind on Mars."};
 fix["Welcome, New Citizens: A Guide for Magical Residents"]="Saela and Loluria residents on Mars may book free time in the colony reservoir. Starborn and Veirora pilots are welcome on solar-storm routes. Vampire residents get shaded housing on the Moon's night side. Please report hunters to colony security.";
 fix["Ship's Log of the Mary Ellen, 1874"]="Our compass spun and the telegraph went silent the night the sky turned green. A young passenger with strange teal eyes was found weeping on deck. She would not say a word to anyone until we reached port.";
 fix["Charms Against the Night"]="Smear honey on the door and the shadow-walkers will pass you by. The black-winged ones are bird demons sent by an angry god; a clay owl on the roof scares them off.";
 fix["Phrenology of the Unnatural"]="By measuring the bumps on the skull, any trained man can tell a fairy from a human. A large bump above the left ear means one of the star-born.";
 fix["The Mirror Test"]="A subject was shown a mirror. The reflection showed a completely different face from the one we saw, smooth and silver like the mirror itself. The subject asked to leave.";
 fix["Grandma's Handwritten Book of Signs"]="Recipe: honey cakes for a fae guest. Note: keep the curtains shut when your Dacika neighbor visits for coffee. Note: the Starborn girl down the street gets sad on cloudy nights, so bring her a pie. Note: never ask a Blank to describe their face. They can't, and it makes them sad.";
 fix["Welcome, New Citizens: A Guide for Magical Residents"]="Saela and Loluria residents on Mars may book free time in the colony reservoir. Starborn and Veirora pilots are welcome on solar-storm routes. Dacika residents get shaded housing on the Moon's night side. Please report hunters to colony security.";
 for(const b of L){if(fix[b.t])b.x=fix[b.t];b.x=b.x.replace(' The angel-touched may feel uneasy around you; it is not your fault.','');b.x=b.x.replace(/ Modern museum card: "A 19th-century physician's casebook describing a patient who could shrink at will\.[^"]*"/,'')}}
// an old save whose mentor or classes were with a retired teacher keeps that teacher
{const _r=render;render=function(){try{const s=st.p&&st.p.ms;if(s)for(const t of TEACHGONE)if((s.mentor===t.k||(s.tc&&s.tc[t.k]))&&!TEACH.includes(t))TEACH.push(t)}catch(e){}return _r.apply(this,arguments)}}

