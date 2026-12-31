// WORDS: one per line. [brackets] mark the tricky part used in night battles.
// Format: word | clue sentence with _ for the gap | two wrong choices for the tricky part
const RAW = [`
r[ai]n|The clouds are dark. Here comes the _.|ay,a
n[igh]t|The moon comes out at _.|ie,y
b[oa]t|We sailed the _ across the lake.|ow,oe
tr[ee]|An owl lives in that tall _.|ea,e
m[oo]n|The _ is bright tonight.|ew,ue
st[ar]|I can see one bright _ in the sky.|er,or
f[ar]m|The cows live on the _.|er,ur
b[ir]d|The _ sat on her nest.|er,ur
sn[ow]|We made a big man out of _.|oa,oe
cl[ou]d|A fluffy white _ floated by.|ow,oo
ca[ve]|The bats sleep in a dark _.|v,ff
ro[ck]|The _ was too heavy to lift.|k,c
du[ck]|The _ swam on the pond.|k,c
[sh]ip|The pirate _ has black sails.|ch,s
[ch]est|The gold is locked in a _.|sh,c
s[ea]|Fish swim in the _.|ee,e
gr[ee]n|The grass is _.|ea,e
t[ea]m|My _ won the match.|ee,e
f[ire]|The _ kept us warm.|ier,yre
h[ou]se|I live in a _.|ow,oo
bl[ue]|The sky is _.|oo,ew
c[oi]n|I found a gold _.|oy,oe
b[oy]|The _ kicked his ball.|oi,oe
pl[ay]|Come out and _ with me.|ai,a
l[igh]t|Please turn on the _.|ie,y
f[oo]d|I am hungry. I need some _.|ue,ew
t[or]ch|It is dark, so use your _.|aw,ore
sti[ck]|The dog ran to get the _.|k,c
[qu]een|The king and _ wore gold crowns.|kw,cw
[th]ree|One, two, _!|f,v
`, `
d[oor]|Please shut the _.|ore,or
fl[oor]|My toys are on the bedroom _.|ore,or
p[oor]|The _ dog had no home.|ore,or
bec[au]se|I stayed in _ it was raining.|or,o
f[i]nd|I can't _ my other shoe.|igh,ie
k[i]nd|Always be _ to your friends.|igh,ie
m[i]nd|Do you _ if I sit here?|igh,ie
beh[i]nd|The cat hid _ the sofa.|igh,ie
ch[i]ld|The _ played in the park.|igh,ie
w[i]ld|A lion is a _ animal.|igh,ie
cl[imb]|I can _ to the top of the tree.|ime,im
b[o]th|Hold on with _ hands.|oa,ow
c[o]ld|Snow is very _.|oa,ow
g[o]ld|The crown is made of _.|oa,ow
h[o]ld|Please _ my hand.|oa,ow
t[o]ld|She _ me a funny joke.|oa,ow
ev[e]ry|I brush my teeth _ day.|a,i
gr[ea]t|We had a _ day at the beach.|ay,ai
br[ea]k|Be careful or the cup will _.|ay,ai
pr[e]tty|What a _ flower!|i,u
p[a]st|We walked _ the shop.|ar,er
l[a]st|I ate the very _ biscuit.|ar,er
f[a]st|A cheetah can run very _.|ar,er
w[a]ter|Fish live in _.|or,o
ag[ai]n|That was fun. Let's do it _!|e,ay
ha[lf]|Cut the cake in _.|rf,f
m[o]ney|I save my _ in a piggy bank.|u,a
s[u]gar|Too much _ is bad for your teeth.|oo,o
cou[ld]|I wish I _ fly.|d,ed
p[eo]ple|Lots of _ came to the party.|ee,ea
[kn]ight|The _ fights the dragon.|n,gn
[kn]ee|I fell and cut my _.|n,gn
[wr]ite|Use a pencil to _ your name.|r,wh
bri[dge]|The troll lives under the _.|ge,j
ma[g]ic|The wizard did a _ trick.|j,dg
[g]iant|The _ was as tall as a house.|j,dg
ca[stle]|The king lives in a _.|sle,ssle
ta[ble]|Put the plates on the _.|bel,bul
app[le]|I ate a crunchy red _.|el,al
w[a]tch|Let's _ a film.|o,or
m[o]nkey|The _ swung from tree to tree.|u,a
w[or]ld|I want to sail around the _.|er,ir
w[or]m|The bird ate a wiggly _.|er,ir
cr[y]|Don't _. You are safe now.|ie,igh
fl[y]|Most birds can _.|ie,igh
w[ar]m|My bed is soft and _.|or,aw
`, `
b[eau]tiful|The sunset was _.|ew,u
tr[ea]sure|The map shows where the _ is.|e,ai
drag[o]n|The _ breathes fire.|a,i
monst[er]|A _ is hiding in the dark.|a,ar
dan[ger]|Look out! There is _ ahead.|jer,dger
expl[ore]|Let's _ the deep cave.|or,aw
adven[ture]|We went on a big _.|cher,chure
pic[ture]|I drew a _ of my family.|cher,chure
crea[ture]|A strange _ came out of the sea.|cher,chure
fr[ie]nd|My best _ came to play.|e,ei
s[ch]ool|We learn to read at _.|k,c
sta[tion]|The train stopped at the _.|shun,sion
diff[er]ent|My socks don't match. They are _.|a,ar
fav[our]ite|Blue is my _ colour.|er,or
impor[tant]|It is _ to drink water.|tent,tunt
s[ur]prise|Shh! The party is a _.|er,ir
n[eigh]bour|My _ lives next door.|ay,ai
th[ough]t|I _ I heard a noise.|or,aw
c[augh]t|I jumped up and _ the ball.|or,aw
en[ough]|Stop! That is _ ketchup.|uff,uf
lau[gh]|That joke made me _.|f,ff
care[ful]|Be _. It is very hot.|full,fal
sudden[ly]|The door _ banged shut.|ley,lee
qu[ie]t|Please be _. The baby is asleep.|ee,ei
vill[age]|Ten small houses make a _.|ige,idge
sc[are]|The ghost tried to _ us.|air,ear
[wr]ong|Two and two make five. That is _!|r,wh
[gn]ome|A little _ sits in our garden.|n,kn
bu[sy]|Mum is _ on the phone.|zy,zzy
j[our]ney|We went on a long _ by train.|er,or
tou[gh]|The old meat was very _.|f,ff
c[ou]sin|My _ is my aunt's son.|u,o
spe[cial]|Today is a very _ day.|shul,tial
[kn]ock|I heard a loud _ at the door.|n,gn
whis[tle]|The referee blew his _.|sle,sel
jung[le]|Tigers live in the _.|el,al
plan[et]|Mars is the red _.|it,ut
ma[ch]ine|The washing _ is very loud.|sh,tch
shoul[der]|The parrot sat on the pirate's _.|dur,dor
`, `
diffic[ult]|This puzzle is very _.|olt,alt
choc[o]late|I love a mug of hot _.|a,e
brea[the]|Fish can _ under the water.|th,ve
cen[tre]|The arrow hit the _ of the target.|ter,tur
cir[cle]|A wheel is shaped like a _.|cul,kle
de[ci]de|I can't _ which cake to pick.|si,sy
dis[app]ear|The magician made the rabbit _.|ap,upp
[ear]th|The worm dug down into the soft _.|er,ur
[eigh]t|A spider has _ legs.|ay,ai
fam[ous]|The _ singer waved at the crowd.|us,ess
gr[ou]p|Stay with your _ on the school trip.|oo,ew
gu[ar]d|The knight stood on _ by the gate.|or,er
h[ear]t|My _ beats fast when I run.|ar,are
his[tory]|In _ we learned about castles.|tary,tery
i[sl]and|The pirates sailed to a desert _.|l,ll
knowle[dge]|A wise owl has lots of _.|ge,j
lib[rar]y|I borrowed a book from the _.|er,ar
min[ute]|Please wait for just one _.|it,et
myst[ery]|Who took the crown? It is a _!|ary,ry
ques[tion]|Put your hand up to ask a _.|chun,sion
po[ss]ible|Is it _ to walk on the moon?|s,z
prom[ise]|I _ to keep your secret.|iss,ice
rem[em]ber|Did you _ to bring your coat?|am,im
sep[a]rate|Put the red bricks in a _ box.|e,i
str[aigh]t|Use a ruler to draw a _ line.|ai,ay
str[eng]th|The giant used all of his _.|ing,enk
ton[gue]|The frog has a long, sticky _.|g,ge
vol[ca]no|Hot lava came out of the _.|ka,cay
w[eigh]t|The scales showed the _ of the pumpkin.|ay,ai
invis[ible]|Nobody could see the _ man.|able,ibul
tempera[ture]|The _ dropped and it began to snow.|cher,chure
explo[sion]|The volcano made a huge _.|tion,shun
danger[ous]|It is _ to play near a cliff.|us,ess
r[hy]me|The words cat and hat _.|i,y
calend[ar]|We marked my birthday on the _.|er,or
`];
const WORDS = {};
RAW.forEach((block, i) => block.trim().split('\n').forEach(line => {
  const [w, clue, bad] = line.split('|'), m = w.match(/^(.*)\[(.*)\](.*)$/);
  const word = m[1] + m[2] + m[3];
  WORDS[word] = { word, tier: i + 1, pre: m[1], mid: m[2], post: m[3], clue, bad: bad.split(',') };
}));

// Treasure notes: [text, right chest, wrong chests]
const NOTES = [
  ['My treasure is in the chest that is the same colour as grass.', 'green', ['red', 'blue']],
  ['Do not open the red chest. It is full of slime! My gems are in the blue one.', 'blue', ['red', 'yellow']],
  ['Look for the colour of a banana. That is where I hid my gems.', 'yellow', ['purple', 'green']],
  ['The blue chest has old socks in it. The green chest has a sleepy frog. The gems are in the other one.', 'red', ['blue', 'green']],
  ['I was going to use the yellow chest, but it was too small. So I used the purple chest.', 'purple', ['yellow', 'red']],
  ['Think of the sky on a sunny day. Open the chest that matches.', 'blue', ['purple', 'green']],
  ['A Grumble is hiding in the purple chest! The yellow chest is empty. You know what to do.', 'green', ['purple', 'yellow']],
  ['My favourite fruit is a strawberry. My treasure chest is the same colour.', 'red', ['green', 'yellow']],
  ['First I put the gems in the green chest. Then I moved them to the yellow chest. I did not move them again.', 'yellow', ['green', 'red']],
  ['Mix red paint and blue paint. What colour do you get? Open that chest!', 'purple', ['red', 'blue']],
  ['Mix blue paint and yellow paint. What colour do you get? Open that chest!', 'green', ['blue', 'yellow']],
  ['The gems are not in the blue chest. They are not in the red chest either.', 'purple', ['blue', 'red']],
  ['A frog, a leaf and a pea are all the same colour. My chest is that colour too.', 'green', ['purple', 'red']],
  ['Everyone thinks the gems are in the red chest. They are wrong! The gems are in the chest that matches the sea.', 'blue', ['red', 'green']],
  ['Fire engines and post boxes are the same colour as my treasure chest.', 'red', ['blue', 'purple']],
  ['I looked in the blue chest, but it was empty. Then I saw the red chest. It had a big spider in it! So I hid my gems in the last one.', 'yellow', ['blue', 'red']],
  // harder notes, for Hard and Expert (the last value marks them)
  ['The gems are not in a chest the colour of the sky. They are not in a chest the colour of blood. The yellow chest is full of bees!', 'purple', ['blue', 'red', 'yellow'], 2],
  ['Here is a riddle. I am a colour, and I am also a round, juicy fruit. Open the chest that matches me.', 'orange', ['green', 'purple', 'blue'], 2],
  ['The red chest is a trap. Think of a rainbow. The colour that comes straight after red is the one you want.', 'orange', ['red', 'blue', 'green'], 2],
  ['I painted my chest blue. Later I spilled yellow paint all over it and mixed the two together. What colour is it now?', 'green', ['blue', 'yellow', 'purple'], 2],
  ['Captain Moss never tells the truth. He told me that the gems are not in the white chest. So where are they really?', 'white', ['green', 'red', 'yellow'], 2],
  ['On Monday Ben hid the gems in the purple chest. On Tuesday he moved them to the white chest. On Wednesday he put them back where they started.', 'purple', ['white', 'blue', 'red'], 2],
  ['If a snowman stood in front of my chest holding a glass of milk, you would hardly be able to see him.', 'white', ['red', 'green', 'orange'], 2],
  ['My chest is the colour of something you can eat. It is not red and it is not green. Monkeys peel it before they eat it.', 'yellow', ['red', 'green', 'blue'], 2],
  ['I was about to use the orange chest when a crab pinched my toe! I ran off and hid the gems in the chest that matches the place where the crab swims.', 'blue', ['orange', 'red', 'white'], 2],
  ['Read this word backwards: neerg. That is the colour you need.', 'green', ['red', 'blue', 'white'], 2],
  ['You can make my colour by mixing red and yellow. Do not open the red one or the yellow one by mistake!', 'orange', ['red', 'yellow', 'purple'], 2],
  ['Mum said I must look in the red chest first, but it was empty. The blue chest was empty too. There was only one left to try.', 'green', ['red', 'blue'], 2],
];
// Villagers: [text, right item, wrong items]
const ASKS = [
  ['Brrr! I am so cold. The snow got in my boots. I want to light a fire.', 'wood', ['fish', 'key']],
  ['My puppy is hungry. He does not like fish. He wants something to chew.', 'bone', ['fish', 'flower']],
  ["It is my mum's birthday. I want to give her something that smells nice.", 'flower', ['bone', 'stone']],
  ["I locked my front door. Now I can't get back in!", 'key', ['berry', 'bed']],
  ['It is very dark in my cave. I keep bumping my head.', 'torch', ['fish', 'bucket']],
  ['My garden is too dry. The plants need a drink.', 'bucket', ['torch', 'stone']],
  ['I have been walking all night. My eyes keep closing.', 'bed', ['key', 'wood']],
  ['I am lost! I do not know which way to go.', 'map', ['berry', 'bone']],
  ['My wall fell down in the storm. I want to build it again and make it very strong. Wood is no good.', 'stone', ['wood', 'flower']],
  ['My cat wants her tea. She loves to eat things that swim.', 'fish', ['berry', 'bone']],
  ['I want to bake a sweet pie. I have the flour and the sugar, but I do not have any fruit.', 'berry', ['fish', 'bone']],
  ["The queen's crown used to sparkle, but something fell out of it.", 'gem', ['bone', 'berry']],
  ['A little bird wants to make a nest. She needs lots of sticks.', 'wood', ['stone', 'fish']],
  ['Do not give me water. I am a fire wizard! I need something that burns with a bright light.', 'torch', ['bucket', 'stone']],
  ['I have walked through the desert since sunrise. My bottle is empty and my throat feels like sand.', 'bucket', ['torch', 'bone', 'map'], 2],
  ['I read a book in bed every evening. Last night all the lights went off, so I could not finish my chapter.', 'torch', ['bucket', 'key', 'fish'], 2],
  ['The captain says the island is somewhere to the north, but nobody can agree which way that is.', 'map', ['bed', 'gem', 'bone'], 2],
  ['My dog dug up the whole garden looking for something tasty that he buried last week. He still has not found it.', 'bone', ['key', 'stone', 'flower'], 2],
  ['I am building a dam to slow the river down. Sticks just float away, so I need something much heavier.', 'stone', ['wood', 'flower', 'berry'], 2],
  ['Flowers make the princess sneeze, so I cannot give her a bunch of those. She does love things that sparkle.', 'gem', ['flower', 'fish', 'bone'], 2],
  ['I can hear treasure rattling inside this box, but the lid will not open, however hard I pull.', 'key', ['bucket', 'bed', 'map'], 2],
  ['The penguins have been waiting by the ice all morning. They are not interested in berries or bread.', 'fish', ['berry', 'bone', 'flower'], 2],
  ['My sister has a cold and cannot smell a thing, but she still wants something pretty for the vase by her bed.', 'flower', ['torch', 'bone', 'bucket'], 2],
  ['The beaver lost his home in the flood. He will not use stone, because it is too heavy for him to carry.', 'wood', ['stone', 'map', 'fish'], 2],
];
const SIGNS = [
  'What do you call a sleeping bull? A bulldozer!',
  "What is a Grumble's favourite pudding? Ice scream!",
  'What do rocks like to listen to? Rock music!',
  'Why was the crystal so clever? Because it was very bright!',
  'Why did the slime cross the bridge? To get to the other slime!',
  'Why did the tree go to the dentist? It had a bad root!',
];
// Things to make: cost [wood, stone, gems]
const MAKES = [
  { id: 'fence', word: 'fence', clue: 'Build a _ to keep the Grumbles out.', cost: [8, 0, 0], what: 'One more heart at night' },
  { id: 'lamp', word: 'lamp', clue: 'The _ will light up our camp.', cost: [4, 4, 2], what: 'Grumbles walk more slowly' },
  { id: 'bridge', word: 'bridge', clue: 'Walk over the _ to get to the snow.', cost: [12, 6, 2], what: 'Opens Snow Island' },
  { id: 'puppy', word: 'puppy', clue: 'My _ has a waggy tail.', cost: [0, 0, 8], what: 'A pet that digs up a gem each day' },
  { id: 'cannon', word: 'cannon', clue: 'Fire the _ with a big bang!', cost: [6, 14, 5], what: 'Your shots hit two Grumbles' },
  { id: 'balloon', word: 'balloon', clue: 'Fly up high in the hot air _.', cost: [16, 0, 10], what: 'Opens Desert Island' },
  { id: 'horse', word: 'horse', clue: 'I can ride fast on my _.', cost: [12, 0, 14], what: 'Ride it to go much faster' },
  { id: 'robot', word: 'robot', clue: 'Beep beep! The metal _ can help us.', cost: [0, 24, 12], what: 'Builds, collects and zaps Grumbles' },
  { id: 'castle', word: 'castle', clue: 'We will live in a big stone _.', cost: [20, 40, 15], what: 'Two more hearts at night' },
  { id: 'rocket', word: 'rocket', clue: 'The _ zooms up into the sky.', cost: [20, 30, 20], what: 'Opens Moon Island' },
  { id: 'dragon', word: 'dragon', clue: 'My pet _ can breathe fire.', cost: [0, 0, 40], what: 'Fly on its back and breathe fire' },
];
// Animals: spell the name to add it to the Animal book. isle: 0 home, 1 snow, 2 desert, 3 moon
const ANIMALS = [
  { word: 'sheep', clue: 'We get wool from a _.', isle: 0, many: 6, say: 420, fact: 'Sheep can remember the faces of other sheep for years.' },
  { word: 'pig', clue: 'The _ rolled in the mud.', isle: 0, many: 3, say: 240, fact: 'Pigs roll in mud to keep cool.' },
  { word: 'cow', clue: 'We get milk from a _.', isle: 0, many: 3, say: 170, fact: 'A cow has best friends in her herd.' },
  { word: 'chicken', clue: 'The _ laid an egg.', isle: 0, many: 5, say: 700, fact: 'Chickens can run as fast as you can.' },
  { word: 'rabbit', clue: 'The _ has long ears and a fluffy tail.', isle: 0, many: 5, say: 900, fact: 'A happy rabbit jumps and twists in the air.' },
  { word: 'fox', clue: 'The sly _ has a bushy orange tail.', isle: 0, many: 3, say: 520, fact: 'A fox can hear a mouse moving under the snow.' },
  { word: 'duck', clue: 'The _ swam on the pond.', isle: 0, many: 4, say: 330, fact: 'Ducks have special feathers that keep out the water.' },
  { word: 'penguin', clue: 'A _ is a bird that swims but cannot fly.', isle: 1, many: 6, say: 480, fact: 'Penguins slide on their tummies to go faster.' },
  { word: 'bear', clue: 'The big white _ lives in the snow.', isle: 1, many: 2, say: 110, fact: 'Under its white fur, a polar bear has black skin.' },
  { word: 'camel', clue: 'A _ has a hump on its back.', isle: 2, many: 3, say: 150, fact: 'A camel stores fat in its hump, not water.' },
  { word: 'lizard', clue: 'The green _ sat on a hot rock.', isle: 2, many: 5, say: 1100, fact: 'Some lizards can drop their tail and grow a new one.' },
  { word: 'alien', clue: 'A green _ came out of the spaceship.', isle: 3, many: 5, say: 1300, fact: 'This one is made up. Nobody has found a real alien yet!' },
];
// Heroes: the first four are free. Spell the name to unlock the rest.
const HEROES = [
  { word: 'explorer', cost: 0 }, { word: 'racer', cost: 0 }, { word: 'gardener', cost: 0 }, { word: 'footballer', cost: 0 },
  { word: 'ninja', cost: 8, clue: 'The _ moves without a sound.' }, { word: 'pirate', cost: 10, clue: 'The _ has a parrot and a ship.' },
  { word: 'knight', cost: 12, clue: 'The _ wears shiny armour.' }, { word: 'wizard', cost: 15, clue: 'The _ waved his wand.' },
  { word: 'astronaut', cost: 20, clue: 'An _ flies into space.' }, { word: 'spaceman', cost: 22, clue: 'The _ bounced along on the moon.' }, { word: 'dinosaur', cost: 25, clue: 'The _ had huge teeth and a long tail.' },
  { word: 'skeleton', cost: 30, clue: 'The _ rattled its bones.' }, { word: 'superhero', cost: 40, clue: 'The _ wears a cape and saves the day.' },
];
const LEVELS = [
  { name: 'Easy', what: 'Short words. Slow Grumbles.' },
  { name: 'Normal', what: 'Year 2 words. Some sneaky Grumbles.' },
  { name: 'Hard', what: 'Longer words. Tricky notes. Fast Grumbles.', more: 1 },
  { name: 'Expert', what: 'The hardest words, with no peeking first. A huge Grumble army!', more: 2 },
];
// People who live in the world. at: where they live, roam: how far they walk, plays: the game they like
const PEOPLE = [
  { who: 'Nim', at: [-27, 8], roam: 12, plays: 'word', lines: ['Have you climbed the mountain yet? You can see all the islands from the top!', 'I saw a fox in the dark forest. It was looking at me!', 'I am digging a hole. I do not know why. It is just fun.'] },
  { who: 'Tilly', at: [-22, 9], roam: 40, plays: 'hide', lines: ['The lake is lovely and warm. Jump in!', 'My house is the one with the blue roof. I painted it myself.', 'I am the best at hide and seek. Do you want to play?'] },
  { who: 'Chef Bun', at: [-28, 14], roam: 9, plays: 'trade', lines: ['I made a cake as big as a sheep. Then a sheep ate it.', 'What do you call a cheese that is not yours? Nacho cheese!', 'I need wood for my oven. I will swap you some gems!'] },
  { who: 'Granny Oak', at: [-21, 13], roam: 8, plays: 'word', lines: ['When I was little, there were no Grumbles. They came from under the sea.', 'Red sky at night? That means the Grumbles are on their way.', 'I know lots of long words. Shall I teach you one?'] },
  { who: 'Zed', at: [-25, 17], roam: 40, plays: 'race', lines: ['I am going to build a rocket out of old teapots.', 'On the moon you can jump right over a house!', 'I have the fastest shoes in the village.'] },
  { who: 'Captain Salt', at: [-18, 9], roam: 40, plays: 'trade', lines: ['Arrr! There be penguins on Snow Island.', 'Why are pirates called pirates? Because they arrr!', 'I lost my parrot. If you see him, tell him his dinner is ready.'] },
  { who: 'Queen Ivy', at: [7, 15], roam: 30, plays: 'word', lines: ['I am the queen of this island. But you may call me Ivy.', 'My crown is made of real gold. It is very heavy!', 'I am looking for a brave knight. Is it you?'] },
  { who: 'Sir Clank', at: [16, -8], roam: 40, plays: 'race', look: 'knight', lines: ['Clank, clank, clank. That is the sound of my boots.', 'I will help you fight the monsters. Just ask me to walk with you!', 'I tried to tickle a troll once. It was a bad idea.'] },
  { who: 'Milo', at: [14, 9], roam: 30, plays: 'race', look: 'footballer', lines: ['I scored ten goals today! There was nobody else playing.', 'Do you want to race? I bet I can beat you.', 'Why did the football pitch get wet? The players dribbled!'] },
  { who: 'Wink', at: [-20, -8], roam: 40, plays: 'hide', look: 'wizard', lines: ['I turned my brother into a frog. He likes it.', 'A huge troll lives in the old ruins. Take a good sword!', 'Abracadabra! Oh dear. It did not work.'] },
  { who: 'Fern', at: [-8, -28], roam: 30, plays: 'hide', look: 'gardener', lines: ['Shh! There is a fox behind that tree.', 'I plant a new tree every day. I have lost count!', 'The forest is full of good places to hide.'] },
  { who: 'Shadow', at: [26, 8], roam: 60, plays: 'hide', look: 'ninja', lines: ['You did not see me. I am a ninja.', 'I can walk without making a sound. Listen! See?', 'I am hiding from my mum. It is bath time.'] },
  { who: 'Frost', at: [75, 5], isle: 1, roam: 20, plays: 'word', lines: ['Brrr! My nose has turned blue.', 'What do snowmen eat for lunch? Ice burgers!', 'The yeti only wants a hug. But he hugs far too hard.'] },
  { who: 'Penny', at: [82, -5], isle: 1, roam: 30, plays: 'race', look: 'racer', lines: ['The penguins and I have a sliding race every morning.', 'I drove here in a car. It is stuck in the snow.', 'Ready, steady, slide!'] },
  { who: 'Sandy', at: [4, -84], isle: 2, roam: 20, plays: 'trade', look: 'explorer', lines: ['I have been looking for treasure for ten years.', 'Do not sit on a cactus. Trust me.', 'I need stone to build a pyramid. Will you swap some with me?'] },
  { who: 'Bones', at: [-6, -78], isle: 2, roam: 30, plays: 'word', look: 'skeleton', lines: ['Do not be scared! I am a nice skeleton.', 'Why did the skeleton not go to the party? He had no body to go with!', 'I am so hungry. I am just skin and bones. Well, just bones.'] },
  { who: 'Luna', at: [-81, 6], isle: 3, roam: 20, plays: 'race', look: 'astronaut', lines: ['One small step for me, one giant leap for my dog.', 'You can see your camp from here. It looks tiny!', 'How do you put a baby astronaut to sleep? You rocket!'] },
  { who: 'Bleep', at: [-88, -5], isle: 3, roam: 30, plays: 'hide', lines: ['Bleep bloop. Hello, small human.', 'My battery is full. Let us play!', 'I ate a clock. It was very time consuming.'] },
];
const HELLO = ['Hello!', 'Hi there!', 'Come and talk to me!', 'Nice day!', 'Do you want to play?', 'What are you building?', 'I like your outfit!', 'Over here!'];
// Weapons: spell the word to make one. cost is wood, stone, gems. far = how far it reaches, all = hits everything near
const WEAPONS = [
  { word: 'pickaxe', cost: [0, 0, 0], hit: 1, far: 2.3, cool: .34, what: 'Good for mining and bopping' },
  { word: 'sword', clue: 'The knight has a sharp _.', cost: [8, 6, 0], hit: 2, far: 2.6, cool: .34, what: 'Fast and strong' },
  { word: 'bow', clue: 'She shot an arrow from her _.', cost: [14, 0, 6], hit: 2, far: 12, cool: .55, shot: '#c98f4e', what: 'Hits from far away' },
  { word: 'hammer', clue: 'Hit the nail with a _.', cost: [6, 16, 6], hit: 4, far: 2.7, cool: .7, push: 3, what: 'Slow, but it knocks them flying' },
  { word: 'wand', clue: 'The wizard waved his magic _.', cost: [6, 0, 18], hit: 2, far: 4.6, cool: .6, all: true, what: 'Hits every monster near you' },
  { word: 'laser', clue: 'The robot fired a bright green _.', cost: [0, 20, 30], hit: 4, far: 14, cool: .45, shot: '#7dff6a', what: 'The best one of all' },
];
// Monsters. isle: 0 home, 1 snow, 2 desert, 3 moon
const FOES = [
  { word: 'slime', clue: 'The green _ is wet and wobbly.', isle: [0, 1], hp: 3, sp: 1.7, gem: 1, c: '#6fd84a', size: 1 },
  { word: 'spider', clue: 'A _ has eight legs.', isle: [0], hp: 4, sp: 3, gem: 1, c: '#4a3a5e', size: .9 },
  { word: 'zombie', clue: 'The _ walks with its arms out.', isle: [0], hp: 6, sp: 1.9, gem: 2, c: '#5f9e5a', size: 1.05 },
  { word: 'yeti', clue: 'The _ is a big, hairy snow monster.', isle: [1], hp: 10, sp: 2, gem: 3, c: '#eef4fa', size: 1.5 },
  { word: 'mummy', clue: 'The _ is wrapped in bandages.', isle: [2], hp: 8, sp: 1.9, gem: 3, c: '#e6dcc0', size: 1.05 },
  { word: 'scorpion', clue: 'A _ has a sting in its tail.', isle: [2], hp: 6, sp: 2.8, gem: 2, c: '#c2542f', size: 1 },
  { word: 'ghost', clue: 'The _ went through the wall and said boo.', isle: [3], hp: 7, sp: 2.4, gem: 3, c: '#e9e4ff', size: 1.1 },
  { word: 'troll', clue: 'A big _ lives under the bridge.', isle: [0], hp: 28, sp: 1.7, gem: 12, c: '#5d7f4a', size: 2.1, boss: true },
];
// Things to build. cost: what and how many. h: how high it stands (0 means you can walk through). Free ones have no clue.
const ITEMS = [
  { word: 'door', tab: 'Doors', cost: ['wood', 2], h: 1, tall: 2, verb: 'door' },
  { word: 'window', tab: 'Doors', cost: ['stone', 1], h: 1 },
  { word: 'fence', tab: 'Doors', cost: ['wood', 1], h: 1 },
  { word: 'gate', tab: 'Doors', cost: ['wood', 1], h: 1, verb: 'door' },
  { word: 'ladder', tab: 'Doors', cost: ['wood', 1], h: 0, clue: 'Climb up the _ to the roof.' },
  { word: 'stairs', tab: 'Doors', cost: ['stone', 1], h: .5, clue: 'Walk up the _ to bed.' },
  { word: 'table', tab: 'Home', cost: ['wood', 1], h: .8 },
  { word: 'chair', tab: 'Home', cost: ['wood', 1], h: .5 },
  { word: 'bed', tab: 'Home', cost: ['wood', 2], h: .5, verb: 'Rest' },
  { word: 'sofa', tab: 'Home', cost: ['wood', 2], h: .5, clue: 'Sit on the soft _ to watch a film.' },
  { word: 'carpet', tab: 'Home', cost: ['wood', 1], h: 0, clue: 'Wipe your feet before you step on the _.' },
  { word: 'shelf', tab: 'Home', cost: ['wood', 1], h: 1, clue: 'Put the books back on the _.' },
  { word: 'clock', tab: 'Home', cost: ['wood', 1], h: 1, clue: 'The _ says it is four o\'clock.' },
  { word: 'oven', tab: 'Home', cost: ['stone', 2], h: 1, clue: 'The pizza is cooking in the _.' },
  { word: 'bath', tab: 'Home', cost: ['stone', 2], h: .5, clue: 'I splash in the _ before bed.' },
  { word: 'chest', tab: 'Home', cost: ['wood', 2], h: .8, verb: 'Open', clue: 'The pirate hid gold in a _.' },
  { word: 'torch', tab: 'Garden', cost: ['wood', 1], h: 0 },
  { word: 'flower', tab: 'Garden', cost: ['wood', 1], h: 0 },
  { word: 'bush', tab: 'Garden', cost: ['wood', 1], h: 1, clue: 'The rabbit hid under a _.' },
  { word: 'bench', tab: 'Garden', cost: ['wood', 1], h: .5, clue: 'We sat on a _ in the park.' },
  { word: 'mushroom', tab: 'Garden', cost: ['wood', 1], h: 1, clue: 'A red _ with white spots grew in the wood.' },
  { word: 'pumpkin', tab: 'Garden', cost: ['wood', 1], h: 1, clue: 'We put a face on the orange _.' },
  { word: 'statue', tab: 'Garden', cost: ['stone', 3], h: 1, tall: 2, clue: 'The stone _ stands very still.' },
  { word: 'cake', tab: 'Fun', cost: ['wood', 1], h: .6, verb: 'Eat' },
  { word: 'trampoline', tab: 'Fun', cost: ['wood', 3], h: .4, clue: 'I can bounce high on the _.' },
  { word: 'radio', tab: 'Fun', cost: ['stone', 2], h: .7, verb: 'Play', clue: 'We danced to a song on the _.' },
  { word: 'flag', tab: 'Fun', cost: ['wood', 1], h: 0, tall: 2, clue: 'The _ flaps in the wind.' },
  { word: 'firework', tab: 'Fun', cost: ['gem', 1], h: .7, verb: 'Launch', clue: 'The _ went whizz, bang and pop.' },
  { word: 'trap', tab: 'Defend', cost: ['stone', 2], h: 0, clue: 'The Grumble fell into the _.', what: 'Hurts Grumbles at night' },
  { word: 'turret', tab: 'Defend', cost: ['stone', 6], h: 1, clue: 'The _ on the castle fires at the enemy.', what: 'Shoots Grumbles at night' },
];
// Ready-made builds
const KITS = [
  { word: 'house', clue: 'I live in a _ with a red roof.', cost: [20, 8, 0] },
  { word: 'garden', clue: 'We grow flowers in the _.', cost: [14, 0, 0] },
  { word: 'tower', clue: 'The princess was at the top of the tall _.', cost: [4, 24, 0] },
  { word: 'ship', clue: 'The pirate sailed away on his _.', cost: [30, 6, 0] },
  { word: 'fort', clue: 'The soldiers kept safe inside the _.', cost: [10, 30, 0] },
];

// What the robot understands. The first word in each list is the one it uses itself, the others mean the same
const ORDERS = {
  verb: { build: ['make', 'create', 'construct'], collect: ['get', 'find', 'fetch', 'gather', 'bring', 'chop', 'mine', 'dig'], follow: ['come'], home: [], stop: ['wait'] },
  size: { small: ['little', 'tiny', 'short'], big: ['large', 'tall', 'long', 'wide', 'high'], giant: ['huge', 'enormous', 'massive', 'gigantic'] },
  colour: { wood: ['wooden'], stone: ['grey', 'rock'], red: [], orange: [], yellow: [], green: [], blue: [], purple: [], pink: [], white: [], black: [], brown: [], glass: [], brick: [], ice: [], gold: ['golden'], sand: [] },
  thing: { wall: ['walls'], tower: ['towers'], house: ['home', 'hut', 'houses'], bridge: ['bridges'], stairs: ['steps', 'stair'], pyramid: ['pyramids'], castle: ['castles', 'fort'], heart: ['hearts'] },
  much: { some: ['few'], 'lots of': ['lots', 'loads', 'more', 'many'] },
  load: { wood: ['trees', 'logs', 'tree'], stone: ['stones', 'rocks', 'rock'], gems: ['gem', 'diamonds', 'diamond', 'jewels'] },
  skip: ['a', 'an', 'the', 'me', 'us', 'to', 'of', 'please', 'robot', 'and', 'go', 'my', 'for', 'now', 'here', 'with', 'out', 'made', 'some', 'can', 'you', 'i', 'want', 'in', 'on', 'it', 'colour', 'block', 'blocks', 'hello'],
};

// The lands, in order. crystal: the colour of the crystal hidden there
const LANDS = [
  { name: 'Home', crystal: '#e23d4b' }, { name: 'Snow Island', crystal: '#7fd4ff' }, { name: 'Desert Island', crystal: '#ff8a1f' }, { name: 'Moon Island', crystal: '#c9f56a' },
  { name: 'Jungle Island', crystal: '#2fb457' }, { name: 'Pirate Island', crystal: '#ffd23f' }, { name: 'Candy Land', crystal: '#ff6fc0' }, { name: 'Lava Land', crystal: '#9a4fd8' },
];
MAKES.push(
  { id: 'plane', word: 'plane', clue: 'The _ has two wings.', cost: [14, 10, 8], what: 'Opens Jungle Island' },
  { id: 'ship', word: 'ship', clue: 'The _ sails over the sea.', cost: [26, 6, 10], what: 'Opens Pirate Island' },
  { id: 'train', word: 'train', clue: 'The _ goes choo choo!', cost: [16, 20, 14], what: 'Opens Candy Land' },
  { id: 'carpet', word: 'carpet', clue: 'We flew away on a magic _.', cost: [12, 0, 18], what: 'Opens Lava Land' });
ANIMALS.push(
  { word: 'monkey', clue: 'The _ swings from tree to tree.', isle: 4, many: 5, say: 900, fact: 'Monkeys comb each other to say "I like you".' },
  { word: 'parrot', clue: 'The _ can copy what you say.', isle: 4, many: 4, say: 1200, fact: 'Some parrots can learn more than a hundred words.' },
  { word: 'tiger', clue: 'A _ is a big cat with stripes.', isle: 4, many: 2, say: 130, fact: 'No two tigers have the same stripes.' },
  { word: 'crab', clue: 'The _ walks sideways on the sand.', isle: 5, many: 6, say: 1000, fact: 'Crabs wave their claws to talk to each other.' },
  { word: 'turtle', clue: 'A _ has a hard shell on its back.', isle: 5, many: 3, say: 200, fact: 'A sea turtle goes back to the beach where it was born to lay its eggs.' },
  { word: 'unicorn', clue: 'A _ has one horn on its head.', isle: 6, many: 3, say: 600, fact: 'Unicorns are made up, but they are the national animal of Scotland!' },
  { word: 'mouse', clue: 'The _ nibbled the cheese.', isle: 6, many: 5, say: 1500, fact: 'A mouse can fit through a hole as small as a pen top.' },
  { word: 'dinosaur', clue: 'A _ lived a very long time ago.', isle: 7, many: 3, say: 90, fact: 'Birds are the living family of the dinosaurs.' },
  { word: 'beetle', clue: 'The shiny _ has six legs.', isle: 7, many: 5, say: 1100, fact: 'There are more kinds of beetle than any other animal.' });
FOES.push(
  { word: 'snake', clue: 'The _ hissed and slid in the grass.', isle: [4], hp: 6, sp: 2.6, gem: 3, c: '#3faa3c', size: 1 },
  { word: 'bandit', clue: 'The _ stole the gold and ran away.', isle: [5], hp: 7, sp: 2.4, gem: 3, c: '#7a2f3f', size: 1.05 },
  { word: 'jelly', clue: 'The pink _ wobbles on the plate.', isle: [6], hp: 7, sp: 2, gem: 3, c: '#ff6fc0', size: 1.15 },
  { word: 'flame', clue: 'The _ is hot and bright.', isle: [7], hp: 8, sp: 2.8, gem: 4, c: '#ff7a2f', size: 1 },
  { word: 'gorilla', clue: 'The _ beats its big chest.', isle: [4], hp: 24, sp: 2, gem: 10, c: '#4a4a5c', size: 1.9, big: true },
  { word: 'octopus', clue: 'An _ has eight long arms.', isle: [5], hp: 26, sp: 1.8, gem: 10, c: '#a55be0', size: 1.8, big: true },
  { word: 'witch', clue: 'The _ has a pointy hat and a black cat.', isle: [6], hp: 24, sp: 2.2, gem: 10, c: '#6a2f9a', size: 1.6, big: true },
  { word: 'giant', clue: 'The _ is as tall as a house.', isle: [7], hp: 32, sp: 1.7, gem: 14, c: '#5a4a4a', size: 2.3, big: true });
SIGNS.push('Why did the banana go to the doctor? It was not peeling well!', "What is a pirate's favourite letter? You may think it is R, but it is the C!", 'What is brown and sticky? A stick!', 'What do you call a sleeping dinosaur? A dino-snore!');
PEOPLE.push(
  { who: 'Professor Fig', at: [79, -76], isle: 4, roam: 20, plays: 'word', look: 'explorer', lines: ['I came here to count the monkeys. They will not stand still!', 'Did you hear a drum? Or was that my tummy?', 'The old temple has been shut for a thousand years.'] },
  { who: 'Kiki', at: [88, -84], isle: 4, roam: 30, plays: 'hide', look: 'gardener', lines: ['I live in a tree house. The lift is a rope!', 'A parrot copied me all day. It was so rude. It was so rude.', 'Watch out for snakes in the long grass.'] },
  { who: 'Captain Kipper', at: [79, 88], isle: 5, roam: 20, plays: 'trade', look: 'pirate', lines: ['My ship hit a rock. The rock is fine.', 'I have a map, but I had it upside down for a year.', 'Never play cards with a crab. He will pinch them all.'] },
  { who: 'Polly Jones', at: [88, 80], isle: 5, roam: 30, plays: 'race', look: 'racer', lines: ['I can swim faster than a fish. A slow fish.', 'There is something with lots of arms in the bay...', 'I found a shell. If you listen, you can hear the sea!'] },
  { who: 'Baker Bonbon', at: [-85, 88], isle: 6, roam: 20, plays: 'trade', look: 'superhero', lines: ['Please do not lick the trees. Well, just one lick.', 'It rained jam last week. I needed a lot of toast.', 'My house is made of cake. I ate the back door.'] },
  { who: 'Princess Fizz', at: [-76, 80], isle: 6, roam: 30, plays: 'word', look: 'wizard', lines: ['My bath is full of lemonade. It tickles!', 'The witch turned my shoes into sprouts. Yuck!', 'I ride a unicorn to school.'] },
  { who: 'Doctor Dig', at: [-85, -76], isle: 7, roam: 20, plays: 'word', look: 'footballer', lines: ['I dig up old bones. They are much older than Granny Oak.', 'Do not step on the lava. It will make you hop!', 'I found a dinosaur tooth as big as my foot.'] },
  { who: 'Ember', at: [-76, -84], isle: 7, roam: 30, plays: 'race', look: 'ninja', lines: ['I toast my marshmallows on the volcano.', 'It is never cold here. I sold my coat.', 'The ground is shaking. The giant must be awake!'] });
/* Quests. Each has a person who gives it, a story, some steps and an ending. needs: the quest that has to come first. crystal: this one ends with the crystal
   steps: find things, beat monsters, pick a chest, open something by spelling, talk to someone, bring materials, build blocks, find an animal */
const QUESTS = [
  { id: 'home1', isle: 0, who: 'Queen Ivy', name: 'The broken crystal', gem: 6, intro: 'The Rainbow Crystal kept us safe. Last night it broke into eight bits, and they flew away to eight lands! Some stars fell down too. Will you help me?',
    steps: [{ t: 'find', thing: 'star', n: 4, d: 'Find the fallen stars' }, { t: 'talk', who: 'Wink', d: 'Talk to Wink the wizard', text: 'I know about the crystal! There is one bit in each land. The people there will give it to you, but only if you are kind and help them.', ask: 'How can you get the bits of crystal?', a: 'By helping people', b: ['By buying them', 'By digging a hole'] }],
    end: 'So that is how we can fix it! You are very brave. Granny Oak saw something red shining in her garden. Go and see her next.' },
  { id: 'home2', isle: 0, who: 'Granny Oak', name: 'Granny Oak\'s soup', needs: 'home1', gem: 10, crystal: true, intro: 'Hello, dear. I will tell you about the red crystal, but first I must make my soup. I need mushrooms, and wood for the fire. Can you help?',
    steps: [{ t: 'find', thing: 'mushroom', n: 5, d: 'Find mushrooms' }, { t: 'bring', who: 'Granny Oak', k: 'wood', n: 8, d: 'Bring Granny Oak 8 wood', text: 'Lovely mushrooms! Now I need 8 wood for my fire.' }, { t: 'pick', d: 'Open the right chest', read: 'I put the crystal in a chest. It is not in the blue chest. It is the same colour as a banana.', a: 'yellow', b: ['blue', 'green'] }],
    end: 'Mmm, this soup is good. And you found the red crystal! Keep it safe. Now look for the other seven.' },
  { id: 'snow1', isle: 1, who: 'Frost', name: 'The sad snowman', gem: 8, intro: 'My snowman is very sad. The wind blew his carrot noses away. He had three, one for each day of the weekend and a spare!',
    steps: [{ t: 'find', thing: 'carrot', n: 3, d: 'Find the carrot noses' }, { t: 'build', n: 8, d: 'Build a wall to stop the wind', read: 'The wind will blow them away again! Build a wall here on Snow Island. Use 8 blocks or more.' }],
    end: 'Now he is warm, and he has a nose. Look, he is smiling! Penny needs help too.' },
  { id: 'snow2', isle: 1, who: 'Penny', name: 'The ice cave', needs: 'snow1', gem: 14, crystal: true, intro: 'I saw a blue light in the ice cave. I think it is the crystal! But a yeti stands in front of it, and the door is frozen shut.',
    steps: [{ t: 'beat', foe: 'yeti', n: 1, d: 'Beat a yeti' }, { t: 'open', look: 'ice', word: 'frozen', clue: 'The door was _ shut with ice.', d: 'Open the frozen door' }],
    end: 'You did it! The yeti ran home to his mum, and we have the blue crystal. Brrr... I mean hooray!' },
  { id: 'sand1', isle: 2, who: 'Sandy', name: 'The torn map', gem: 10, intro: 'After ten years I found a treasure map! Then a camel sneezed, and now my map is in four bits. Can you find them?',
    steps: [{ t: 'find', thing: 'map', n: 4, d: 'Find the bits of map' }, { t: 'pick', d: 'Open the right chest', read: 'The map says: the treasure is not in the red chest. The white chest is full of sand. Open the other one.', a: 'purple', b: ['red', 'white'] }],
    end: 'Gold! Well, one gold button. It is still the best day of my life. Bones was looking for you.' },
  { id: 'sand2', isle: 2, who: 'Bones', name: 'Bones has lost his bones', needs: 'sand1', gem: 16, crystal: true, intro: 'This is silly, but I have lost some of my bones. I think the mummies took them to make a drum. I will give you a crystal if you help me.',
    steps: [{ t: 'beat', foe: 'mummy', n: 2, d: 'Beat the mummies' }, { t: 'find', thing: 'bone', n: 5, d: 'Find the bones' }],
    end: 'Thank you! I can dance again. Here is the orange crystal. I was using it as a hat.' },
  { id: 'moon1', isle: 3, who: 'Luna', name: 'Fix the spaceship', gem: 12, intro: 'My spaceship will not start. I hit it with a spoon and lots of bolts fell out. Can you find them? Take big jumps!',
    steps: [{ t: 'find', thing: 'bolt', n: 5, d: 'Find the bolts' }, { t: 'open', look: 'ship', word: 'engine', clue: 'The _ makes the spaceship go.', d: 'Start the spaceship' }],
    end: 'Listen to that! It purrs like a cat. Bleep says he can see something shining.' },
  { id: 'moon2', isle: 3, who: 'Bleep', name: 'Ghosts in space', needs: 'moon1', gem: 18, crystal: true, intro: 'Bleep! Three ghosts have hidden the green crystal. They say "boo" all night, so I cannot charge my battery.',
    steps: [{ t: 'beat', foe: 'ghost', n: 3, d: 'Beat the ghosts' }, { t: 'pick', d: 'Open the right chest', read: 'The ghosts left a note. It says: "We did not use the white chest, because white is our colour. We did not use the red one. It is too bright."', a: 'blue', b: ['white', 'red'] }],
    end: 'Bloop! Peace and quiet. The green crystal is yours. My battery is so happy.' },
  { id: 'jungle1', isle: 4, who: 'Professor Fig', name: 'Monkey business', gem: 14, intro: 'A cheeky monkey took my lunch! He dropped my bananas all over the jungle. Please find them. Then go and make friends with him.',
    steps: [{ t: 'find', thing: 'banana', n: 6, d: 'Find the bananas' }, { t: 'animal', word: 'monkey', d: 'Meet a monkey' }],
    end: 'He says sorry! I think he only wanted a friend. We will share the bananas. Go and see Kiki. She knows about the temple.' },
  { id: 'jungle2', isle: 4, who: 'Kiki', name: 'The secret temple', needs: 'jungle1', gem: 22, crystal: true, intro: 'The old temple has a crystal inside. The door will open if you spell the magic word. But a huge gorilla sleeps there. Shh!',
    steps: [{ t: 'open', look: 'door', at: [74, -84], word: 'temple', clue: 'The old _ is hidden in the jungle.', d: 'Open the temple door' }, { t: 'beat', foe: 'gorilla', n: 1, d: 'Beat the giant gorilla' }],
    end: 'Wow! The gorilla was only guarding it. He says you are strong enough to have the crystal now.' },
  { id: 'pirate1', isle: 5, who: 'Captain Kipper', name: 'The pirate gold', gem: 14, intro: 'Arrr! There was a hole in my pocket, and all my gold fell out. If ye find it, I will tell ye a secret.',
    steps: [{ t: 'find', thing: 'coin', n: 7, d: 'Find the gold coins' }, { t: 'talk', who: 'Polly Jones', d: 'Talk to Polly Jones', text: 'So he told you to ask me! Here is the secret. Every night an octopus comes out of the bay. It loves shiny things, so it took the yellow crystal.', ask: 'Why did the octopus take the crystal?', a: 'It is shiny', b: ['It was hungry', 'It was lost'] }],
    end: 'So ye know the secret now. Polly has a plan to get the crystal back. Go and ask her!' },
  { id: 'pirate2', isle: 5, who: 'Polly Jones', name: 'Eight long arms', needs: 'pirate1', gem: 24, crystal: true, intro: 'Here is my plan. We build a lookout tower. When the octopus comes to look at it, you jump out and beat it. Are you ready?',
    steps: [{ t: 'build', n: 12, d: 'Build a lookout tower', read: 'Build a tall tower here on Pirate Island. Use 12 blocks or more. Your robot can help!' }, { t: 'beat', foe: 'octopus', n: 1, d: 'Beat the octopus' }],
    end: 'Eight arms, and you beat them all! The yellow crystal is yours. The octopus will get a shiny spoon.' },
  { id: 'candy1', isle: 6, who: 'Baker Bonbon', name: 'The giant cake', gem: 14, intro: 'It is the princess\'s birthday! I must bake a giant cake, but the jellies ran off with my sweets. I need wood for my oven too.',
    steps: [{ t: 'find', thing: 'sweet', n: 6, d: 'Find the sweets' }, { t: 'beat', foe: 'jelly', n: 2, d: 'Beat the jellies' }, { t: 'bring', who: 'Baker Bonbon', k: 'wood', n: 10, d: 'Bring the baker 10 wood', text: 'You got the sweets! Now I need 10 wood to make my oven hot.' }],
    end: 'Look at that cake! It is taller than me. Go and wish Princess Fizz a happy birthday.' },
  { id: 'candy2', isle: 6, who: 'Princess Fizz', name: 'The witch\'s spell', needs: 'candy1', gem: 26, crystal: true, intro: 'Thank you for my cake! But a witch came to my party. She took the pink crystal, and she turned the cake into a sprout!',
    steps: [{ t: 'pick', d: 'Open the right chest', read: 'The witch hid her magic hat in a chest. She does not like green, and she never uses orange. Find her hat to make her come out.', a: 'purple', b: ['green', 'orange'] }, { t: 'beat', foe: 'witch', n: 1, d: 'Beat the witch' }],
    end: 'The spell is broken and my cake is back! Have a big slice, and the pink crystal too.' },
  { id: 'lava1', isle: 7, who: 'Doctor Dig', name: 'Dinosaur bones', gem: 16, intro: 'I am looking for very old bones. They are called fossils. Some are close to the lava, so be careful. It is hot, hot, hot!',
    steps: [{ t: 'find', thing: 'bone', n: 6, d: 'Find the fossils' }, { t: 'animal', word: 'dinosaur', d: 'Meet a dinosaur' }],
    end: 'A real, live dinosaur! All my books are wrong. Ember is looking for some eggs. Can you help her?' },
  { id: 'lava2', isle: 7, who: 'Ember', name: 'The sleeping giant', needs: 'lava1', gem: 30, crystal: true, intro: 'The giant in the volcano woke up in a bad mood. He stamped so hard that the dinosaur eggs rolled away! Get the eggs first. Then we must stop him.',
    steps: [{ t: 'find', thing: 'egg', n: 5, d: 'Find the dinosaur eggs' }, { t: 'open', look: 'door', at: [-90, -80], word: 'volcano', clue: 'Smoke came out of the top of the _.', d: 'Open the volcano door' }, { t: 'beat', foe: 'giant', n: 1, d: 'Beat the lava giant' }],
    end: 'He is going back to sleep. Listen to him snore! The eggs are safe, and here is the purple crystal.' },
];

// The spaceship: he gets it from a quest, not from the yellow table
MAKES.push({ id: 'spaceship', word: 'spaceship', clue: 'Put space and ship together to make _.', cost: [0, 0, 0], what: 'Fly into space', quest: true });
LANDS.push({ name: 'Space', crystal: '#241a45' });
QUESTS.push(
  { id: 'space1', isle: 0, land: 8, who: 'Zed', name: 'Zed builds a spaceship', gem: 10, gives: 'spaceship', intro: 'Guess what? I am building a real spaceship! But I sneezed, and all the bolts flew off. Will you help me? You can be the pilot!',
    steps: [{ t: 'find', thing: 'bolt', n: 5, d: 'Find the bolts' }, { t: 'bring', who: 'Zed', k: 'stone', n: 10, d: 'Bring Zed 10 stone', text: 'Now it will not fall to bits! Next I need 10 stone to make the walls strong.' }, { t: 'open', look: 'ship', word: 'spaceship', clue: 'Put space and ship together to make _.', d: 'Turn on the computer' }],
    end: 'It works! The spaceship is yours, pilot. Climb in and hold "Up". Then come back to me. I have a job for you in space!' },
  { id: 'space2', isle: 0, land: 8, who: 'Zed', name: 'Look down from space', needs: 'space1', gem: 40, intro: 'Are you ready, pilot? I want to know what our world looks like from space. Fly up high and look down. Then tell me all about it!',
    steps: [{ t: 'space', d: 'Fly up into space', read: 'Get in your spaceship. Hold "Up" until the sky goes black and the stars come out.' },
      { t: 'over', isle: 6, d: 'Find the pink land', read: 'Look down! One land is as pink as a strawberry sweet. Can you see it? Fly over the top of it.' },
      { t: 'over', isle: 7, d: 'Find the land of fire', read: 'Now look for a dark land. It has a volcano and hot orange lava. Fly over the top of it.' },
      { t: 'find', thing: 'star', n: 6, space: true, d: 'Catch the space stars', read: 'Some stars are floating near you. Fly into them to catch them all!' },
      { t: 'talk', who: 'Zed', d: 'Land and talk to Zed', text: 'You are back! From space, our world looks like a big blue ball. It is blue because there is so much sea. The lands look like tiny crumbs!', ask: 'Why does the world look blue from space?', a: 'There is a lot of sea', b: ['It is very cold', 'Zed painted it'] }],
    end: 'You are the best pilot in Blockwild! I have made your engine better. Now it has rainbow fire!' });

// Things for the puzzles. An item is 'picture name'. The picture can be left out.
const SORTS = [
  { s: 'science', q: 'Which things are alive?', a: 'Alive', b: 'Not alive', A: ['🌳 tree', '🐝 bee', '🐟 fish', '🌻 flower', '🐈 cat', '🐌 snail'], B: ['🚗 car', '⚽ ball', '📕 book', '🔑 key', '🧸 teddy', '🥄 spoon'], f: 'Living things grow, eat and have babies.' },
  { s: 'science', q: 'What do they eat?', a: 'Eats plants', b: 'Eats meat', A: ['🐄 cow', '🐇 rabbit', '🐘 elephant', '🐑 sheep', '🐎 horse'], B: ['🦁 lion', '🦈 shark', '🐊 crocodile', '🦅 eagle', '🐺 wolf'], f: 'Meat eaters have sharp teeth or claws.' },
  { s: 'science', q: 'Will it float or sink?', a: 'Floats', b: 'Sinks', A: ['⛵ boat', '🍃 leaf', '🦆 duck', '🏐 beach ball', 'wood'], B: ['🔑 key', '⚓ anchor', 'stone', '🔨 hammer', '🥄 metal spoon'], f: 'Things full of air float well.' },
  { s: 'science', q: 'Who is awake at night?', a: 'Awake at night', b: 'Asleep at night', A: ['🦉 owl', '🦇 bat', '🦊 fox', '🦔 hedgehog', 'moth'], B: ['🐓 hen', '🐝 bee', '🦋 butterfly', '🐿️ squirrel', '🐄 cow'], f: 'Animals that wake up at night are called nocturnal.' },
  { s: 'science', q: 'Which things make their own light?', a: 'Makes light', b: 'Makes no light', A: ['☀️ sun', '🔥 fire', '🔦 torch', '🕯️ candle', '⭐ star'], B: ['🌙 moon', '🥄 spoon', '📕 book', 'mirror', '👟 shoe'], f: 'The moon makes no light. The sun shines on it!', l: 1 },
  { s: 'science', q: 'What will stick to a magnet?', a: 'Sticks', b: 'Does not stick', A: ['📎 paper clip', 'iron nail', 'steel tin', 'iron gate'], B: ['🧦 sock', 'glass', '📕 book', '🍎 apple', 'wood'], f: 'Magnets pull iron and steel.', l: 1 },
  { s: 'science', q: 'Where do they live?', a: 'Hot places', b: 'Cold places', A: ['🐪 camel', '🦂 scorpion', '🦁 lion', '🐒 monkey'], B: ['🐧 penguin', 'polar bear', 'snowy owl', 'walrus'], f: 'Thick fur or fat keeps animals warm in the snow.' },
  { s: 'maths', q: 'Is the shape flat or solid?', a: 'Flat shape', b: 'Solid shape', A: ['circle', 'square', 'triangle', 'hexagon', 'rectangle'], B: ['cube', 'ball', 'cone', 'pyramid', 'cylinder'], f: 'You can pick up a solid shape and hold it.' },
  { s: 'places', q: 'Is it a country or a city?', a: 'Country', b: 'City', A: ['England', 'France', 'Wales', 'Spain', 'India'], B: ['London', 'Paris', 'Cardiff', 'Rome', 'Edinburgh'], f: 'A country has lots of cities in it.', l: 1 },
];
const SEQS = [
  { s: 'science', q: 'How does a butterfly grow?', o: ['🥚 egg', '🐛 caterpillar', 'chrysalis', '🦋 butterfly'] },
  { s: 'science', q: 'How does a frog grow?', o: ['frogspawn', 'tadpole', 'froglet', '🐸 frog'] },
  { s: 'science', q: 'How does a plant grow?', o: ['seed', '🌱 shoot', '🌿 plant', '🌻 flower'] },
  { s: 'science', q: 'Who eats who? Start with the plant.', o: ['🌿 grass', '🐇 rabbit', '🦊 fox'] },
  { s: 'science', q: 'Put them in order. Start with the smallest.', o: ['🐜 ant', '🐁 mouse', '🐈 cat', '🐎 horse', '🐋 whale'] },
  { s: 'science', q: 'Start with the planet nearest the sun.', o: ['Mercury', 'Venus', '🌍 Earth', 'Mars', 'Jupiter'], l: 2 },
  { s: 'time', q: 'Put the days in order.', o: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] },
  { s: 'time', q: 'Put the months in order.', o: ['January', 'February', 'March', 'April', 'May'], l: 1 },
  { s: 'time', q: 'Put the seasons in order. Start with spring.', o: ['🌸 spring', '☀️ summer', '🍂 autumn', '❄️ winter'] },
  { s: 'time', q: 'Which came first? Start long ago.', o: ['🏰 castles', '🚂 steam trains', '🚗 cars', '🚀 space rockets'], l: 1 },
  { s: 'time', q: 'Start with the shortest time.', o: ['second', 'minute', 'hour', 'day', 'week'], l: 1 },
];
const MATCHES = [
  { s: 'places', q: 'Match each country to its capital city.', p: [['England', 'London'], ['Scotland', 'Edinburgh'], ['Wales', 'Cardiff'], ['Northern Ireland', 'Belfast'], ['France', 'Paris']] },
  { s: 'places', q: 'Where in the world do they live?', p: [['🐨 koala', 'Australia'], ['🐧 penguin', 'Antarctica'], ['🐼 panda', 'China'], ['🦁 lion', 'Africa']] },
  { s: 'science', q: 'Match each animal to its baby.', p: [['🐕 dog', 'puppy'], ['🐄 cow', 'calf'], ['🐑 sheep', 'lamb'], ['🐎 horse', 'foal'], ['🐸 frog', 'tadpole'], ['🦆 duck', 'duckling']] },
  { s: 'science', q: 'What is it made of?', p: [['window', 'glass'], ['jumper', 'wool'], ['nail', 'metal'], ['newspaper', 'paper'], ['tree trunk', 'wood']] },
  { s: 'science', q: 'What do we use to do it?', p: [['see', '👁️ eyes'], ['hear', '👂 ears'], ['smell', '👃 nose'], ['taste', '👅 tongue']] },
  { s: 'science', q: 'Where do they live?', p: [['🐝 bee', 'hive'], ['🐦 bird', 'nest'], ['🕷️ spider', 'web'], ['🐇 rabbit', 'burrow']] },
  { s: 'maths', q: 'How many sides does it have?', p: [['triangle', '3'], ['square', '4'], ['pentagon', '5'], ['hexagon', '6'], ['octagon', '8']] },
];
const TRUES = [['A spider has eight legs.', 1], ['An insect has six legs.', 1], ['The sun is a star.', 1], ['Plants need light to grow.', 1], ['Ice is frozen water.', 1], ['Bats are birds.', 0], ['Whales are fish.', 0], ['The moon is bigger than the Earth.', 0], ['Penguins can fly.', 0], ['There are seven days in a week.', 1], ['There are 60 minutes in an hour.', 1], ['There are ten months in a year.', 0], ['London is in England.', 1], ['A triangle has four sides.', 0], ['A cube has six faces.', 1], ['Snakes have legs.', 0], ['Your heart pumps blood.', 1], ['Wood comes from trees.', 1], ['Glass is made from wool.', 0], ['The Earth goes round the sun.', 1]];
const SUBJECTS = { maths: 'Maths', time: 'Time and order', science: 'Science', places: 'Maps and places', logic: 'Logic and coding' };
const STONES = [
  { name: 'Number Stone', c: '#3f73e0', k: ['hop', 'scale', 'rows', 'count'] }, { name: 'Clock Stone', c: '#58b8e8', k: ['clock', 'order', 'mirror', 'clock'] }, { name: 'Shop Stone', c: '#e0a020', k: ['coins', 'graph', 'share', 'coins'] },
  { name: 'Robot Stone', c: '#8a63d8', k: ['code', 'pattern', 'code', 'order'] }, { name: 'Nature Stone', c: '#2fa050', k: ['sort', 'match', 'order', 'sort'] }, { name: 'Map Stone', c: '#c2742f', k: ['map', 'match', 'map', 'coins'] },
  { name: 'Sharing Stone', c: '#e85fa8', k: ['share', 'fraction', 'rows', 'fraction'] }, { name: 'Power Stone', c: '#e0502f', k: ['pipes', 'code', 'scale', 'pipes'] },
];

// The gem shop. cat: gear, pet, hat, trail or fun. The clue is for spelling the word at the till.
const SHOP = [
  { word: 'jetpack', cat: 'gear', cost: 100, clue: 'She put on her _ and shot into the sky.', what: 'Hold Fly to zoom into the sky' },
  { word: 'boots', cat: 'gear', cost: 40, clue: 'I jump in puddles in my _.', what: 'Run faster and jump higher' },
  { word: 'magnet', cat: 'gear', cost: 50, clue: 'The _ pulled the nail towards it.', what: 'Pulls coins and gems to you' },
  { word: 'shield', cat: 'gear', cost: 60, clue: 'The knight hid behind a _.', what: 'Blocks a hit, then needs a rest' },
  { word: 'kitten', cat: 'pet', cost: 30, clue: 'The fluffy _ said meow.', what: 'Follows you everywhere' },
  { word: 'parrot', cat: 'pet', cost: 45, clue: 'The green _ can talk.', what: 'Flies by your side' },
  { word: 'monkey', cat: 'pet', cost: 60, clue: 'The _ ate a banana.', what: 'A cheeky friend' },
  { word: 'panda', cat: 'pet', cost: 80, clue: 'The black and white _ ate bamboo.', what: 'A cuddly friend' },
  { word: 'unicorn', cat: 'pet', cost: 120, clue: 'The _ has a magic horn.', what: 'A magic baby unicorn' },
  { word: 'party', cat: 'hat', name: 'party hat', cost: 15, clue: 'We ate cake at the _.', what: 'Every day is a party' },
  { word: 'horns', cat: 'hat', cost: 25, clue: 'The bull has two sharp _.', what: 'Look big and brave' },
  { word: 'pumpkin', cat: 'hat', cost: 30, clue: 'We put a face on the orange _.', what: 'Spooky!' },
  { word: 'halo', cat: 'hat', cost: 35, clue: 'The angel has a gold _.', what: 'It glows' },
  { word: 'crown', cat: 'hat', cost: 60, clue: 'The queen wears a gold _.', what: 'Rule the land' },
  { word: 'sparks', cat: 'trail', cost: 20, clue: 'Hot _ flew up from the fire.', what: 'Fire at your feet' },
  { word: 'bubbles', cat: 'trail', cost: 25, clue: 'I like to pop _ in the bath.', what: 'Float up behind you' },
  { word: 'hearts', cat: 'trail', cost: 30, clue: 'She drew two red _ on the card.', what: 'Leave love behind you' },
  { word: 'rainbow', cat: 'trail', cost: 50, clue: 'I saw a _ after the rain.', what: 'Paint the air' },
  { word: 'fireworks', cat: 'fun', cost: 5, what: 'A big sky show' },
  { word: 'fast', cat: 'fun', name: 'speed drink', cost: 8, what: 'Zoom for one minute' },
  { word: 'giant', cat: 'fun', name: 'giant drink', cost: 10, what: 'Be huge for one minute' },
];
WEAPONS.push(
  { word: 'boomerang', clue: 'I threw the _ and it came back.', cost: [0, 0, 45], hit: 3, far: 9, cool: .5, shot: '#ffb52e', multi: 3, what: 'Hits up to three monsters' },
  { word: 'snowball', clue: 'I threw a cold _ at Dad.', cost: [0, 0, 60], hit: 3, far: 12, cool: .5, shot: '#dff4ff', fx: 'ice', what: 'Freezes monsters' },
  { word: 'trident', clue: 'The sea king holds a _.', cost: [0, 0, 80], hit: 6, far: 3.4, cool: .5, push: 1.5, what: 'Very strong and long' },
  { word: 'blaster', clue: 'The robot has a loud _.', cost: [0, 0, 120], hit: 5, far: 15, cool: .55, shot: '#ff5a1f', fx: 'boom', what: 'A blast that hits a whole group' },
  { word: 'thunder', clue: 'After the lightning came the _.', cost: [0, 0, 160], hit: 7, far: 8, cool: .8, all: true, bolt: true, what: 'Lightning hits all of them' },
);


// ---------- Words for older players. Tier 5: Years 3 and 4. Tier 6: Years 5 and 6 ----------
[[5, `
a[cc]ident|She dropped the glass by _.|c,ks
a[ctu]ally|I thought it was a dog, but it was _ a fox.|chu,cu
a[dd]ress|Write your _ on the front of the envelope.|d,dr
app[ear]|Stars _ when the sky gets dark.|eer,ere
a[rr]ive|The train will _ at ten o'clock.|r,ri
bel[ie]ve|I can't _ my eyes!|ei,ee
b[i]cycle|He rode his _ to school.|y,ie
b[ui]ld|We are going to _ a den in the woods.|i,iu
b[usi]ness|She runs a small _ from her kitchen.|uzi,isi
cent[ury]|There are a hundred years in a _.|ery,uary
cert[ai]n|Are you _ that you locked the door?|ia,e
compl[ete]|One more piece and the puzzle is _.|eat,eet
consid[er]|Please _ my idea before you say no.|or,ar
contin[ue]|After lunch we will _ the story.|ew,oo
de[scr]ibe|Can you _ what the thief looked like?|skr,sr
di[ff]erent|No two snowflakes are the same. They are all _.|f,ffr
exer[cise]|Running is good _ for your heart.|size,sice
exper[ience]|Riding an elephant was an amazing _.|iance,ence
exper[iment]|In science we did an _ with magnets.|ament,imant
extr[eme]|Only a few plants survive in the _ heat.|eem,eam
favou[rite]|Pizza is my _ food.|right,ret
Febr[uary]|The shortest month of the year is _.|ary,uery
forw[ard]|Take two steps _ and then turn left.|erd,ord
gramm[ar]|Good _ helps people to understand your writing.|er,or
h[eigh]t|The nurse measured my _ against the wall.|igh,ei
imag[ine]|Close your eyes and _ you are on a beach.|in,een
import[ant]|Remember to breathe. That is very _!|ent,unt
int[ere]st|She has a real _ in fossils.|re,eri
l[ear]n|I want to _ how to swim.|er,ur
l[eng]th|Measure the _ of the table with a ruler.|en,ing
mat[eri]al|Wool is a warm _ for a jumper.|iri,ear
med[ici]ne|The vet gave our cat some _.|isi,ace
nat[ur]al|Wood is a _ material, but plastic is not.|er,eur
n[augh]ty|The _ puppy chewed my slippers.|or,ough
not[ice]|Did you _ the owl in that tree?|iss,is
o[cc]asion|We only use the best plates on a special _.|c,k
often|How _ do you brush your teeth?
opp[osite]|Hot is the _ of cold.|esite,osit
ord[in]ary|It was just an _ day until the lion walked in.|en,an
partic[ular]|Is there a _ book that you are looking for?|uler,eler
pec[uliar]|There was a _ smell coming from the fridge.|ulier,uler
perh[aps]|If it stops raining, _ we can go out.|apps,ups
popul[ar]|Football is a very _ sport.|er,or
po[sit]ion|The goalkeeper moved into _.|zit,sish
pot[atoes]|We dug up some _ to make chips.|atos,atows
pre[ss]ure|Too much _ will burst the balloon.|sh,s
prob[ab]ly|Take a coat. It will _ rain.|erb,ub
purp[ose]|He did not trip me on _. It was an accident.|us,oze
qu[ar]ter|We ate a _ of the cake each.|or,er
recent|There has been a lot of rain in _ weeks.
regul[ar]|A square is a _ shape because all its sides are equal.|er,or
rei[gn]|The queen's _ lasted for seventy years.|n,ng
senten[ce]|Start every _ with a capital letter.|se,ss
speci[al]|This is a _ edition of the book.|el,le
str[ange]|I heard a _ noise in the attic.|ainge,anj
su[pp]ose|I _ we had better go home now.|p,b
s[ur]prise|Don't tell her about the party. It is a _.|er,ir
theref[ore]|The path was flooded, and _ we turned back.|or,our
th[ough]t|I _ it was Saturday, but it was Friday.|or,augh
var[ious]|There are _ ways to cross the river.|ius,eous
`], [6, `
acco[mm]odate|The hotel can _ two hundred guests.|m,mb
ach[ie]ve|If you work hard, you will _ your goal.|ei,ee
an[c]ient|The _ Egyptians built the pyramids.|sh,t
app[ar]ent|It soon became _ that we were lost.|er,are
appre[ciate]|I really _ your help.|shiate,tiate
att[ach]ed|He _ the wheels to the cart.|atch,ack
av[aila]ble|Sorry, there are no seats _.|ala,aili
aver[age]|To find the _, add the numbers and divide.|ige,idge
a[wk]ward|There was an _ silence after his joke.|k,uk
barg[ain]|These boots were half price. What a _!|in,en
br[ui]se|I fell over and got a _ on my knee.|oo,u
cat[e]gory|Which _ does this animal belong in?|a,i
cem[etery]|The old _ is behind the church.|etary,atry
comp[e]tition|She won first prize in the _.|i,a
con[sc]ience|My guilty _ made me own up.|s,ch
con[sc]ious|He was knocked out, but now he is _.|ch,s
contro[ver]sy|The new rule caused a lot of _.|va,vur
conven[ience]|There is a lift for your _.|iance,ence
crit[ic]ise|Try not to _ him. He did his best.|is,iss
cur[ios]ity|The locked box filled us with _.|ious,eos
def[inite]ly|I will _ be there on time.|inate,inet
desp[era]te|After days in the desert, he was _ for water.|ara,re
deter[mine]d|She was _ to finish the race.|min,mind
disas[tr]ous|The leaky tent made our holiday _.|ter,tur
emba[rr]ass|Please don't _ me in front of my friends!|r,ra
environ[ment]|Planting trees helps to protect the _.|mint,ement
equi[pped]|The explorers were well _ for the ice.|ped,pt
espe[cially]|I love fruit, _ mangoes.|shally,cialy
exa[gg]erate|He tends to _. The fish was not that big!|g,dg
exc[ell]ent|That was an _ goal!|el,ill
exist[ence]|Some people believe in the _ of aliens.|ance,anse
expl[ana]tion|I hope you have a good _ for this mess.|ena,aina
famil[iar]|That song sounds _.|ier,ar
for[eign]|She has visited many _ countries.|ein,egn
gov[ern]ment|The _ makes the laws of a country.|er,en
guar[an]tee|I _ that you will love this book.|en,in
h[ara]ss|The gulls _ people for their chips.|arra,era
hind[r]ance|The heavy bag was a _ on the climb.|er,ur
ident[ity]|The spy kept her true _ a secret.|ety,aty
i[mm]ediately|Stop that _!|m,me
indi[vid]ual|Each _ snowflake is different.|vis,ved
interf[ere]|Please do not _ with the experiment.|ear,eer
interr[upt]|It is rude to _ when someone is speaking.|up,upped
lang[uage]|French is a beautiful _.|uige,auge
l[ei]sure|What do you do in your _ time?|e,ea
light[n]ing|Thunder comes after a flash of _.|en,ne
marve[ll]ous|What a _ view from the top!|l,le
mis[chie]vous|The _ monkey stole my hat.|chei,chi
mu[sc]le|Your heart is a very strong _.|ss,s
ne[cess]ary|Is it _ to shout?|ccess,ces
n[eigh]bour|Our _ feeds the cat when we are away.|ay,aigh
nu[is]ance|That wasp is a real _.|si,s
occu[rr]ed|The accident _ late at night.|r,re
opp[or]tunity|This is a great _ to try something new.|er,ur
parl[ia]ment|New laws are debated in _.|a,i
persu[ade]|Can you _ Mum to let us stay up?|aid,ayed
phys[ical]|PE stands for _ education.|icle,icel
priv[ilege]|It was a _ to meet the astronaut.|iledge,elege
pro[f]ession|Teaching is a rewarding _.|ff,ph
pron[un]ciation|A dictionary shows the _ of each word.|oun,on
q[ueue]|We joined the end of a very long _.|eue,ue
reco[mm]end|I _ the chocolate cake.|m,mb
rel[e]vant|Only write down facts that are _.|a,i
rest[aur]ant|We ate noodles at a busy _.|er,uar
rh[y]thm|Clap your hands to the _ of the drum.|i,e
sacr[ifice]|Giving up his seat was a real _.|afice,ifise
secr[etary]|The school _ answered the phone.|atary,etery
sep[ar]ate|Please keep the raw meat _.|er,or
shou[lder]|The parrot perched on her _.|lda,ldur
sign[ature]|Please put your _ at the bottom of the form.|iture,ecture
sin[cere]ly|She _ hoped that he would get better.|cer,sere
sol[dier]|The _ marched past the palace.|jer,ger
sto[mach]|My _ rumbled before lunch.|mack,muck
su[ffi]cient|We have _ food for three days.|fi,ffe
su[gg]est|I _ that we take the other path.|g,dj
sy[mb]ol|The dove is a _ of peace.|nb,m
syst[em]|Eight planets orbit the sun in our solar _.|im,um
temp[er]ature|The _ fell below zero in the night.|ar,re
thor[ough]|The detective made a _ search of the room.|our,er
twel[f]th|December is the _ month of the year.|v,th
var[ie]ty|The market sells a wide _ of cheese.|i,ei
ve[ge]table|A carrot is a root _.|j,dge
ve[hic]le|An ambulance is an emergency _.|ic,hec
y[ach]t|They sailed around the bay in a _.|o,at
`]].forEach(([tier, t]) => t.trim().split('\n').forEach(line => { const [w, clue, bad] = line.split('|'), m = /^(.*?)\[(.*?)\](.*)$/.exec(w), word = w.replace(/[[\]]/g, ''); if (WORDS[word]) return; WORDS[word] = m && !m[3].includes('[') && bad ? { word, tier, pre: m[1], mid: m[2], post: m[3], clue, bad: bad.split(',').map(b => b.replace('_', '')) } : { word, tier, clue }; }));

// Sentences for words that often turn up on school spelling lists
const SENT = {}; `
door|Please shut the _ behind you.
floor|The cat slept on the _.
poor|The _ man had no coat.
find|I can't _ my other shoe.
kind|It was _ of you to help.
mind|Do you _ if I sit here?
behind|He hid _ the sofa.
child|Every _ got a balloon.
children|The _ played in the park.
wild|Lions are _ animals.
climb|Can you _ that tree?
most|Who has the _ sweets?
only|There is _ one biscuit left.
both|I like _ of these books.
old|My grandad is very _.
cold|Ice is _.
gold|The king had a _ crown.
hold|Please _ my hand.
told|She _ me a funny joke.
every|I brush my teeth _ day.
everybody|Hello, _!
even|Two, four and six are _ numbers.
great|We had a _ time at the beach.
break|Be careful not to _ the plate.
steak|Dad cooked a _ for tea.
pretty|What a _ flower!
beautiful|The sunset was _.
after|We went home _ the party.
fast|A cheetah is a very _ animal.
last|Z is the _ letter of the alphabet.
past|We walked _ the shop.
father|Another word for dad is _.
class|There are thirty children in my _.
grass|Cows eat _.
pass|Please _ me the salt.
plant|Water the _ or it will die.
path|Follow the _ through the woods.
bath|I had bubbles in my _.
hour|There are sixty minutes in an _.
move|Please _ your bag.
prove|Can you _ that you are right?
improve|If you practise, you will _.
sure|Are you _ about that?
sugar|He puts _ in his tea.
eye|The pirate had a patch over one _.
could|I wish I _ fly.
should|You _ always say thank you.
would|What _ you like to eat?
who|Guess _ is at the door!
whole|She ate the _ cake!
any|Are there _ apples left?
many|How _ legs does a spider have?
clothes|Put your dirty _ in the basket.
people|Lots of _ came to the show.
water|Fish live in _.
again|That was fun. Let's do it _!
half|Cut the apple in _.
money|I keep my _ in a piggy bank.
parents|My _ came to watch the play.
Christmas|We open presents at _.
because|I am happy _ it is my birthday.
Monday|The day after Sunday is _.
Tuesday|The day after Monday is _.
Wednesday|The day after Tuesday is _.
Thursday|The day after Wednesday is _.
Friday|The day after Thursday is _.
Saturday|The day after Friday is _.
Sunday|The day after Saturday is _.
don't|Please _ shout.
can't|I _ reach the top shelf.
didn't|She _ see the step.
couldn't|He _ find his hat.
hasn't|It _ stopped raining all day.
it's|I think _ time for bed.
I'll|If you wash up, _ dry.
there|The park is over _.
their|The twins put on _ coats.
they're|My friends are late, but _ on the way.
here|Come over _ and look at this.
hear|I can _ the birds singing.
see|I can _ the sea from my window.
sea|We swam in the _.
where|I don't know _ my shoes are.
when|Wake me up _ we get there.
what|Tell me _ you did today.
why|I know _ the baby is crying.
said|"Hello," _ the queen.
were|We _ late for school.
your|Is this _ hat?
some|Would you like _ cake?
come|Will you _ to my party?
one|I have _ nose.
two|I have _ ears.
too|This soup is _ hot.
to|We are going _ the zoo.
friend|She is my best _.
school|We walk to _ every day.
house|There is a red _ at the end of the road.
our|This is _ new car.
quite|It is _ windy today.
knee|I fell and cut my _.
knight|The _ rode a white horse.
write|I will _ a letter to Gran.
jumped|The frog _ into the pond.
running|He was _ to catch the bus.
happily|The dog _ wagged its tail.
badly|The team played _ and lost.
table|Please set the _ for tea.
little|A mouse is a _ animal.
station|The train stopped at the _.
fiction|A made-up story is called _.
giant|The _ lived at the top of the beanstalk.
magic|The wizard cast a _ spell.
city|London is a very big _.
race|I came first in the _.
`.trim().split('\n').forEach(l => { const [w, s] = l.split('|'); SENT[w] = s; });

// More treasure notes. The last value: 4 is for Years 3 to 6
NOTES.push(
  ['A frog sat on my chest and I could not see him. They were the same colour!', 'green', ['red', 'white']],
  ['I like snow. My chest looks like snow too.', 'white', ['blue', 'red']],
  ['The sun is out, and my chest is the same colour as the sun.', 'yellow', ['blue', 'purple']],
  ['I have three chests. The red one has a rat in it. The white one has a cat in it. Which one is left?', 'blue', ['red', 'white']],
  ['Pick a ripe strawberry and look at it. Now find the chest that matches.', 'red', ['green', 'yellow']],
  ['My gems were in the green chest. Then I moved them to the purple chest.', 'purple', ['green', 'yellow']],
  ['It is not the white chest. It is not the yellow chest. You can work it out!', 'orange', ['white', 'yellow']],
  ['A carrot and my treasure chest look the same.', 'orange', ['green', 'blue']],
  ['Dad thinks it is in the blue chest. Mum thinks it is in the red chest. Mum is right!', 'red', ['blue', 'green']],
  ['If you like grapes, open the purple chest. Oh no, wait! That one is full of grapes. The gems are in the green one.', 'green', ['purple', 'red']],
  ['Reluctant to trust anyone, the old miser told each servant a different colour. The cook, who alone was told the truth, heard him whisper "the shade of a ripe lemon".', 'yellow', ['red', 'blue', 'green'], 4],
  ['Although the scarlet chest gleams invitingly, beware! Whoever lifts its lid will be soaked. Choose instead the hue of a cloudless summer sky.', 'blue', ['red', 'white', 'green'], 4],
  ['Exactly one of these is true. The gems are in the red chest. The gems are not in the green chest. The gems are in the blue chest or the red chest.', 'white', ['red', 'green', 'blue'], 4],
  ['Combine the colour of a post box with the colour of a sunflower. Paint a chest with the result, and there my fortune lies.', 'orange', ['red', 'yellow', 'purple'], 4],
  ['The thief left emerald paint on the doorknob, and there were emerald drips all the way to the chest he had just finished painting.', 'green', ['blue', 'orange', 'white'], 4],
  ['"It was too pale to be seen against the snow," sighed the explorer, "so I walked straight past my own treasure chest."', 'white', ['blue', 'red', 'green'], 4],
  ['The first letters will guide you. Bring lanterns. Use every step.', 'blue', ['green', 'purple', 'white'], 4],
  ['My chest is neither a primary colour nor the colour of grass, and nothing about it reminds me of a carrot.', 'purple', ['red', 'green', 'orange'], 4],
  ['The king loathed yellow, distrusted white and had given away everything purple. He would only ever hide his gold in his favourite chest.', 'red', ['yellow', 'white', 'purple'], 4],
  ['Unlike the ocean or the grass, my chest is warm in colour. Unlike a tomato, it is not red.', 'yellow', ['blue', 'green', 'red'], 4],
);
ASKS.push(
  ['I want to draw the way to my house so that you can visit me.', 'map', ['bed', 'fish']],
  ['My dog did a trick! I want to give him a treat.', 'bone', ['stone', 'key']],
  ['I am making jam. I need something small, round and sweet.', 'berry', ['gem', 'wood']],
  ['There is a fire! Quick, I need to put it out!', 'bucket', ['torch', 'wood']],
  ['I am a baby penguin and I am very hungry.', 'fish', ['berry', 'flower']],
  ['Grandad is so tired that he fell asleep on the floor. Poor Grandad!', 'bed', ['bucket', 'map']],
  ['I want to make a ring for my mum. It must shine!', 'gem', ['stone', 'bone']],
  ['A bee came to my garden, but it had nowhere to land.', 'flower', ['fish', 'key']],
  ['My lantern flickered and died just as the tunnel split in two. I dare not take another step without some light.', 'torch', ['map', 'bucket', 'stone'], 4],
  ['The archaeologist frowned. "Without some idea of where the ruins lie, we could wander this desert for a month."', 'map', ['torch', 'bed', 'bucket'], 4],
  ['Exhausted by the night shift, the nurse longed for just one thing, and it was not breakfast.', 'bed', ['berry', 'fish', 'flower'], 4],
  ['The old lock was rusty but unbroken. "Somebody must have it," muttered the jailer, patting his empty pockets.', 'key', ['bone', 'gem', 'torch'], 4],
  ['The otter is a carnivore, so do not insult him by offering him fruit.', 'fish', ['berry', 'flower', 'wood'], 4],
  ['We have flint and dry leaves, but once the leaves burn away we shall need fuel that lasts until dawn.', 'wood', ['bucket', 'stone', 'map'], 4],
  ['The jeweller examined the empty setting. "The band is undamaged," she said, "but the centrepiece has vanished."', 'gem', ['key', 'bone', 'flower'], 4],
  ['Our crops are withering and the stream is a mile away. We can fetch it ourselves if you give us something to carry it in.', 'bucket', ['torch', 'map', 'stone'], 4],
  ['Mortar alone will not hold back the sea. Bring me something the tide cannot wash away.', 'stone', ['wood', 'flower', 'bed'], 4],
  ['The bees have abandoned the meadow since the last bloom faded. Could you tempt them back?', 'flower', ['berry', 'gem', 'bone'], 4],
);

// Harder things for the puzzles. y: 4 is for Years 3 and 4 and up, 6 is for Years 5 and 6
SORTS.push(
  { y: 4, s: 'science', q: 'Is it a solid or a liquid?', a: 'Solid', b: 'Liquid', A: ['ice', 'sand', 'steel', 'wood', 'chalk'], B: ['milk', 'oil', 'honey', 'rain', 'vinegar'], f: 'Sand pours, but every grain is a tiny solid.' },
  { y: 4, s: 'science', q: 'Does it have a backbone?', a: 'Vertebrate', b: 'Invertebrate', A: ['🐟 trout', '🐍 snake', '🐸 frog', '🦉 owl', '🦇 bat'], B: ['🐙 octopus', '🐌 snail', '🕷️ spider', '🪱 worm', '🦋 butterfly'], f: 'About 95 out of 100 kinds of animal have no backbone.' },
  { y: 4, s: 'science', q: 'Will electricity flow through it?', a: 'Conductor', b: 'Insulator', A: ['copper wire', 'steel spoon', 'gold ring', 'iron nail'], B: ['rubber glove', 'plastic ruler', 'wooden stick', 'glass jar'], f: 'Metals conduct electricity. That is why wires are copper inside and plastic outside.' },
  { y: 4, s: 'maths', q: 'Is it more or less than one half?', a: 'Less than half', b: 'More than half', A: ['1/3', '2/5', '3/8', '4/10', '2/9'], B: ['2/3', '3/5', '5/8', '6/10', '7/9'], f: 'Double the top number. If it is bigger than the bottom one, the fraction is more than a half.' },
  { y: 4, s: 'english', q: 'What kind of word is it?', a: 'Noun', b: 'Adverb', A: ['castle', 'happiness', 'teacher', 'London', 'idea'], B: ['quickly', 'often', 'soon', 'carefully', 'yesterday'], f: 'A noun names something. An adverb tells you how, when or where.' },
  { y: 6, s: 'maths', q: 'Is it a prime number?', a: 'Prime', b: 'Not prime', A: ['2', '7', '13', '19', '23', '31', '37'], B: ['1', '9', '15', '21', '27', '33', '39', '51'], f: 'A prime number has exactly two factors, itself and 1. So 1 is not prime.' },
  { y: 6, s: 'science', q: 'Can the change be undone?', a: 'Reversible', b: 'Irreversible', A: ['melting ice', 'dissolving salt', 'freezing juice', 'mixing sand and water'], B: ['burning wood', 'baking a cake', 'rusting iron', 'frying an egg'], f: 'An irreversible change makes a new material.' },
  { y: 6, s: 'english', q: 'Is the verb active or passive?', a: 'Active', b: 'Passive', A: ['The dog chased me.', 'Rain filled the pond.', 'She won the cup.'], B: ['I was chased.', 'The pond was filled.', 'The cup was won.'], f: 'In the passive, something is done to the subject.' });
SEQS.push(
  { y: 4, s: 'time', q: 'Start with the longest ago.', o: ['Stone Age', 'Romans', 'Vikings', 'Tudors', 'Victorians'] },
  { y: 4, s: 'science', q: 'Follow your food. Start at the top.', o: ['mouth', 'food pipe', 'stomach', 'small intestine', 'large intestine'] },
  { y: 4, s: 'science', q: 'Who eats who? Start with the producer.', o: ['🌿 grass', 'grasshopper', '🐸 frog', '🐍 snake', '🦅 hawk'] },
  { y: 4, s: 'maths', q: 'Start with the smallest.', o: ['0.09', '0.4', '0.45', '0.5', '1.2'] },
  { y: 4, s: 'science', q: 'Start with the planet nearest the sun.', o: ['Mercury', 'Venus', '🌍 Earth', 'Mars', 'Jupiter', 'Saturn'] },
  { y: 6, s: 'maths', q: 'Start with the smallest.', o: ['1/4', '30%', '0.5', '3/5', '75%'] },
  { y: 6, s: 'maths', q: 'Start with the coldest.', o: ['-12°C', '-7°C', '-3°C', '0°C', '5°C'] },
  { y: 6, s: 'science', q: 'Follow the blood. Start at the heart.', o: ['heart', 'lungs', 'back to the heart', 'body'] });
MATCHES.push(
  { y: 4, s: 'places', q: 'Match each river to a city on it.', p: [['Thames', 'London'], ['Seine', 'Paris'], ['Nile', 'Cairo'], ['Tiber', 'Rome'], ['Severn', 'Worcester']] },
  { y: 4, s: 'science', q: 'What does each part do?', p: [['heart', 'pumps blood'], ['lungs', 'take in air'], ['stomach', 'breaks down food'], ['skeleton', 'holds you up'], ['brain', 'thinks']] },
  { y: 4, s: 'maths', q: 'Match the ones that are equal.', p: [['1/2', '0.5'], ['1/4', '0.25'], ['3/4', '0.75'], ['1/10', '0.1'], ['7/10', '0.7']] },
  { y: 4, s: 'english', q: 'Match the words that mean the same.', p: [['enormous', 'huge'], ['ancient', 'very old'], ['furious', 'very angry'], ['silent', 'without a sound'], ['swift', 'fast']] },
  { y: 6, s: 'maths', q: 'Match the ones that are equal.', p: [['1/5', '20%'], ['3/8', '37.5%'], ['3/5', '60%'], ['1/8', '12.5%'], ['7/10', '70%']] },
  { y: 6, s: 'english', q: 'Match each word to its opposite.', p: [['ancient', 'modern'], ['generous', 'selfish'], ['expand', 'shrink'], ['scarce', 'plentiful'], ['transparent', 'opaque']] },
  { y: 6, s: 'places', q: 'Which continent is it in?', p: [['Brazil', 'South America'], ['Egypt', 'Africa'], ['Japan', 'Asia'], ['Norway', 'Europe'], ['Canada', 'North America']] });
TRUES.push(['Sound travels faster than light.', 0, 4], ['A spider is an insect.', 0, 4], ['Roots take in water.', 1, 4], ['All metals are magnetic.', 0, 4], ['The Romans built roads in Britain.', 1, 4], ['A right angle is 90 degrees.', 1, 4], ['0.5 is bigger than 0.35.', 1, 4], ['1/4 is bigger than 1/3.', 0, 4], ['Shadows are longest at midday.', 0, 4], ['A decade is ten years.', 1, 4],
  ['Every multiple of 6 is a multiple of 3.', 1, 6], ['The moon makes its own light.', 0, 6], ['25% is the same as 1/4.', 1, 6], ['The angles in a triangle add up to 180 degrees.', 1, 6], ['Arteries carry blood away from the heart.', 1, 6], ['1 is a prime number.', 0, 6], ['-8 is warmer than -3.', 0, 6], ['Fungi are plants.', 0, 6]);
SUBJECTS.english = 'Grammar and words';
const YEARS = { 2: 'Year 2 (age 6 to 7)', 4: 'Years 3 and 4 (age 7 to 9)', 6: 'Years 5 and 6 (age 9 to 11)' };
// Which puzzles older players get, and which ones each Puzzle Stone uses for them
const OLD_KINDS = ['area', 'coord', 'line', 'machine', 'story', 'gram', 'angle', 'clock', 'order', 'sort', 'match', 'code', 'pipes', 'fraction', 'area', 'line', 'machine', 'story', 'gram'];
const OLD_STONES = [['area', 'machine', 'line', 'match'], ['clock', 'angle', 'order', 'story'], ['story', 'coins', 'line', 'story'], ['code', 'machine', 'pipes', 'code'], ['sort', 'match', 'order', 'sort'], ['coord', 'match', 'coord', 'angle'], ['fraction', 'line', 'story', 'gram'], ['pipes', 'code', 'machine', 'gram']];
// Tap the word: [question, sentence, the word or words to tap, year, why]
const GRAMMAR = [
  ['adverb', 'The old tortoise walked slowly to the pond.', 'slowly', 4, 'It tells you how he walked.'],
  ['adjective', 'A fierce dragon slept in the cave.', 'fierce', 4, 'It describes the dragon.'],
  ['verb', 'The pirates buried their gold at night.', 'buried', 4, 'It is what the pirates did.'],
  ['conjunction', 'We stayed inside because the storm was close.', 'because', 4, 'It joins two parts of the sentence.'],
  ['preposition', 'The key was hidden under the mat.', 'under', 4, 'It tells you where the key was.'],
  ['pronoun', 'Sam waved when she saw the ship.', 'she', 4, 'It is used in place of Sam.'],
  ['adverb', 'Yesterday the wizard lost a slipper.', 'Yesterday', 4, 'It tells you when.'],
  ['possessive noun', "The giant's boots were on the stairs.", "giant's", 4, 'The boots belong to the giant.'],
  ['conjunction', 'I will wait here until the bell rings.', 'until', 4, 'It joins two parts of the sentence.'],
  ['determiner', 'I ate an enormous pancake.', 'an', 4, 'It comes before the noun and starts to tell you about it.'],
  ['verb that shows it might happen', 'It might snow in the mountains tonight.', 'might', 6, 'It is a modal verb.'],
  ['relative pronoun', 'The knight who saved us has vanished.', 'who', 6, 'It starts a relative clause about the knight.'],
  ['subject', 'Slowly the ancient machine began to hum.', 'machine', 6, 'The machine is what began to hum.'],
  ['object', 'The curious fox watched the campers.', 'campers', 6, 'The campers are what the fox watched.'],
  ['adverb', 'Perhaps the treasure is fake.', 'Perhaps', 6, 'It tells you how likely something is.'],
  ['abstract noun', 'Her courage amazed the whole crew.', 'courage', 6, 'You cannot touch courage.'],
  ['modal verb', 'You should always check the map.', 'should', 6, 'It shows how strongly something is advised.'],
  ['preposition', 'After the feast we sailed home.', 'After', 6, 'Here it is followed by a noun, the feast.'],
];

// ---------- Dinosaur Island: the time machine goes there. It is land 8, so Space moves up to 9 ----------
LANDS.splice(8, 0, { name: 'Dinosaur Island', crystal: '#9be04a' }); for (const q of QUESTS) if (q.land === 8) q.land = 9;
// syl: the tiles he spells it with. how: how to say it. mya: millions of years ago. len: metres long (for the pteranodon it is wing tip to wing tip)
ANIMALS.push(
  { word: 'triceratops', clue: 'A _ has three horns on its face.', isle: 8, dino: 1, many: 3, say: 110, fact: 'Triceratops means "three horned face". Its head was longer than a grown-up is tall!', syl: ['tri', 'cer', 'a', 'tops'], how: 'try SERRA tops', eats: 'plants', mya: 67, len: 9 },
  { word: 'stegosaurus', clue: 'The _ has big plates along its back.', isle: 8, dino: 1, many: 3, say: 130, fact: 'Stegosaurus died out about 80 million years before T. rex. They never met!', syl: ['steg', 'o', 'saur', 'us'], how: 'STEG oh SORE us', eats: 'plants', mya: 150, len: 9 },
  { word: 'diplodocus', clue: 'The _ has a very long neck and a very long tail.', isle: 8, dino: 1, many: 2, say: 70, fact: 'Diplodocus was longer than two buses. Most of it was neck and tail!', syl: ['dip', 'lod', 'o', 'cus'], how: 'dip LOD oh cus', eats: 'plants', mya: 152, len: 26 },
  { word: 'ankylosaurus', clue: 'An _ has a hard club on the end of its tail.', isle: 8, dino: 1, many: 2, say: 100, fact: 'Ankylosaurus had bony armour. A swing of its tail club could break bones!', syl: ['an', 'ky', 'lo', 'saur', 'us'], how: 'an KY loh SORE us', eats: 'plants', mya: 67, len: 8 },
  { word: 'iguanodon', clue: 'The _ has a sharp spike on each thumb.', isle: 8, dino: 1, many: 3, say: 180, fact: 'Iguanodon was found in England about 200 years ago. At first, people put its thumb spike on its nose!', syl: ['i', 'gua', 'no', 'don'], how: 'ig WAH no don', eats: 'plants', mya: 125, len: 10 },
  { word: 'velociraptor', clue: 'A _ is small and quick, and it has feathers.', isle: 8, dino: 1, many: 3, say: 700, fact: 'A real velociraptor was only as big as a turkey, and it had feathers!', syl: ['ve', 'loc', 'i', 'rap', 'tor'], how: 'vel OSS ee RAP tor', eats: 'meat', mya: 73, len: 2 },
  { word: 'pteranodon', clue: 'The _ glides over the sea on huge wings.', isle: 8, dino: 1, many: 2, say: 900, fact: 'A pteranodon is not a dinosaur. It is a flying reptile! The first letter in its name is silent.', syl: ['pter', 'an', 'o', 'don'], how: 'teh RAN oh don', eats: 'fish', mya: 85, len: 6 },
  { word: 'spinosaurus', clue: 'The _ has a tall sail on its back.', isle: 8, dino: 1, many: 2, say: 90, fact: 'Spinosaurus was even longer than T. rex. It stood in rivers and ate fish.', syl: ['spi', 'no', 'saur', 'us'], how: 'SPY no SORE us', eats: 'fish', mya: 97, len: 14 },
  { word: 'tyrannosaurus', clue: 'The mighty _ has huge teeth and tiny arms.', isle: 8, dino: 1, many: 1, say: 55, fact: 'Tyrannosaurus rex means "tyrant lizard king". Its longest teeth were as long as bananas!', syl: ['ty', 'ran', 'no', 'saur', 'us'], how: 'tie RAN oh SORE us', eats: 'meat', mya: 67, len: 12 });
PEOPLE.push(
  { who: 'Tansy', at: [5, 306], isle: 8, roam: 10, plays: 'hide', look: 'explorer', lines: ['I can tell who has walked past by looking at the mud. You had toast for breakfast. That one was a guess.', 'If a footprint is bigger than a bath, walk the other way.', 'I followed some tracks all morning. They were mine.'] },
  { who: 'Digby', at: [12, 312], isle: 8, roam: 10, plays: 'trade', look: 'racer', lines: ['I found a very old bone! Then I found out it was my lunch.', 'You have to brush the dirt off slowly. Bones do not like to be tickled.', 'I have dug ninety nine holes today. I fell in most of them.'] },
  { who: 'Nell', at: [-12, 312], isle: 8, roam: 10, plays: 'word', look: 'gardener', lines: ['Shh! The eggs are asleep. I read them a story.', 'A baby stegosaurus sneezed on me today. I need a new hat.', 'Do not sit on the nest. That is my job.'] },
  { who: 'Ash', at: [4, 295], isle: 8, roam: 10, plays: 'race', look: 'knight', lines: ['The volcano is only grumbling. It has not had its breakfast.', 'I wear metal boots because the ground is hot. Now my feet are hot and loud.', 'There are three secret doors up there. I have opened none of them.'] });
QUESTS.push(
  { id: 'dino1', isle: 8, who: 'Tansy', name: 'The giant footprints', gem: 16, intro: 'Look at these giant footprints! Someone big is hiding in the jungle. I have a compass, but my legs are tired. Will you follow the tracks for me?',
    steps: [{ t: 'track', n: 4, d: 'Follow the footprints', read: 'Walk to the footprints and look at them. Work out which way they go: north, east, south or west. Then follow them!' },
      { t: 'animal', word: 'stegosaurus', d: 'Meet the hidden dinosaur', read: 'The tracks stop here. Can you see something with big plates along its back? Go and say hello!' }],
    end: 'A stegosaurus! Did you know it never met T. rex? T. rex came about 80 million years later. The time machine got in a muddle, and it brought dinosaurs from different times to one island!' },
  { id: 'dino2', isle: 8, who: 'Digby', name: 'The bone puzzle', gem: 18, intro: 'I am making a dinosaur museum! I have a sign and a desk, but I have no dinosaurs. The bones are under the dirt. Will you help me dig?',
    steps: [{ t: 'dig', n: 4, d: 'Dig up fossils', read: 'Go to a pile of dirt with a red flag. My map will tell you which square to dig. Old bones like these are called fossils.' },
      { t: 'bones', n: 1, d: 'Build the skeleton', read: 'Take the bones to the museum desk. Put each bone in the right place to build a skeleton!' },
      { t: 'teeth', n: 1, d: 'Sort the teeth', read: 'I found some teeth too! Go back to the museum desk. Flat teeth grind up plants. Sharp teeth cut meat. Can you sort them?' }],
    end: 'Look at that! A real skeleton in my museum. You can come back to the desk and build more. Nell could use your help too. She is by the nest.' },
  { id: 'dino3', isle: 8, who: 'Nell', name: 'The last eggs', gem: 20, intro: 'I found three eggs all on their own. No mum, no dad! I can only keep two of them warm. Will you look after the other one?',
    steps: [{ t: 'egg', n: 3, d: 'Look after the egg', read: 'Go to the nest. First, choose an egg. Next, keep it warm until the right time. Then help it to hatch!' },
      { t: 'feed', n: 3, d: 'Feed your baby dinosaur', read: 'Your baby is hungry! Feed it three times. It grows a little bit each time.' }],
    end: 'Look how big you both are! Your dinosaur is strong enough to ride now. It will follow you, even in the time machine. Ash is by the volcano and looks worried. Can you go and see what is wrong?' },
  { id: 'dino4', isle: 8, who: 'Ash', name: 'Wake up, T. rex!', needs: 'dino3', gem: 40, intro: 'Can you hear that roar? T. rex has been roaring in his sleep for days. I think the fire stone will help, but it is behind three secret doors. Are you brave enough?',
    steps: [{ t: 'doors', n: 3, d: 'Open the secret doors', read: 'The doors are in the rocks next to the volcano. Each one has a number code. Crack the code to open it!' },
      { t: 'find', thing: 'firestone', n: 1, at: [0, 283], d: 'Get the fire stone', read: 'The doors are open! The fire stone is glowing in the secret cave. Go in and pick it up.' },
      { t: 'chase', n: 5, d: 'Run to the stone gates', read: 'T. rex is awake, and he is coming! Run to the stone gates. Answer quickly at each gate to shut it behind you!' },
      { t: 'tooth', d: 'Find out what is wrong', read: 'T. rex has stopped. He is crying! Go up to him very slowly and find out why.' }],
    end: 'So he was not angry at all. He only had toothache! Now the island is quiet, and you have a T. rex for a friend. You can ride him! You are a real dinosaur explorer.' });
STONES.push({ name: 'Dino Stone', c: '#7fb83a', k: ['size', 'teeth', 'dig', 'bones'] }); OLD_STONES.push(['size', 'teeth', 'dig', 'bones']);
SORTS.push(
  { s: 'science', q: 'What did they eat?', a: 'Ate plants', b: 'Ate meat', A: ['triceratops', 'stegosaurus', 'diplodocus', 'iguanodon'], B: ['T. rex', 'velociraptor', 'allosaurus', 'megalosaurus'], f: 'Plant eaters had flat teeth. Meat eaters had sharp teeth.', l: 1 },
  { s: 'science', q: 'Is it alive today?', a: 'Alive today', b: 'Died out', A: ['🐊 crocodile', '🦈 shark', '🐢 turtle', '🐓 hen'], B: ['T. rex', 'mammoth', 'dodo', 'triceratops'], f: 'When every one of an animal has died, we say it is extinct.' },
  { y: 4, s: 'science', q: 'Is it a dinosaur or a different reptile?', a: 'Dinosaur', b: 'Not a dinosaur', A: ['ankylosaurus', 'spinosaurus', 'iguanodon', 'velociraptor'], B: ['pteranodon', 'plesiosaur', 'ichthyosaur', '🐊 crocodile'], f: 'Dinosaurs lived on land with their legs straight under them. Flying and sea reptiles were different animals.' },
  { y: 6, s: 'science', q: 'When did it live?', a: 'Jurassic', b: 'Cretaceous', A: ['stegosaurus', 'diplodocus', 'allosaurus', 'brachiosaurus'], B: ['T. rex', 'triceratops', 'velociraptor', 'ankylosaurus'], f: 'The Jurassic ended about 145 million years ago. Then the Cretaceous began.' });
SEQS.push(
  { s: 'science', q: 'How does a dinosaur grow?', o: ['nest', '🥚 egg', 'baby', 'big dinosaur'] },
  { s: 'time', q: 'Which came first? Start long ago.', o: ['🦕 dinosaurs', 'mammoths', '🏰 castles', '🚗 cars'], l: 1 },
  { y: 4, s: 'science', q: 'How is a fossil made?', o: ['the animal dies', 'mud covers it', 'the mud turns to rock', 'bones turn to stone', 'someone digs it up'] },
  { y: 4, s: 'maths', q: 'Start with the shortest.', o: ['velociraptor 2 m', 'triceratops 9 m', 'iguanodon 10 m', 'T. rex 12 m', 'diplodocus 26 m'] },
  { y: 6, s: 'time', q: 'Start with the longest ago.', o: ['Triassic', 'Jurassic', 'Cretaceous', 'Ice Age', 'Stone Age farmers'] });
MATCHES.push(
  { s: 'science', q: 'What did it have on its body?', p: [['triceratops', 'three horns'], ['stegosaurus', 'back plates'], ['ankylosaurus', 'tail club'], ['diplodocus', 'long neck'], ['T. rex', 'tiny arms']], l: 1 },
  { y: 4, s: 'english', q: 'What does each part of the name mean?', p: [['saurus', 'lizard'], ['tri', 'three'], ['rex', 'king'], ['raptor', 'thief'], ['ptero', 'wing']] },
  { y: 6, s: 'science', q: 'What did it use it for?', p: [['sharp teeth', 'slicing meat'], ['flat teeth', 'grinding plants'], ['tail club', 'fighting back'], ['long neck', 'reaching leaves'], ['hollow bones', 'being light']] });
TRUES.push(['T. rex had tiny arms.', 1], ['Dinosaurs hatched from eggs.', 1], ['People lived at the same time as T. rex.', 0], ['Triceratops ate meat.', 0], ['Fossils can be very old bones.', 1], ['Dinosaur means "terrible lizard".', 1, 4], ['Pteranodon was a dinosaur.', 0, 4], ['Stegosaurus lived before T. rex.', 1, 4], ['Birds are the living family of the dinosaurs.', 1, 6], ['Most kinds of dinosaur died out about 66 years ago.', 0, 6]);
SIGNS.push('What do you call a dinosaur with one eye? Do you think he saw us!', 'Why can you never hear a pterodactyl in the toilet? Because the P is silent!', 'What is a T. rex\'s favourite number? Eight. He ate everything!', 'What do you get if a dinosaur scores a goal? A dino score!');
const BABY = ['Spike', 'Rocky', 'Biscuit', 'Stompy', 'Bean', 'Comet'];
const DTALK = {
  arrive: ['Welcome to the time of the dinosaurs!', 'You have gone back millions of years, long before there were any people. Look for footprints, dig for bones and find secret doors. The dinosaurs here are friendly, but do not wake T. rex!'],
  sleep: ['Shh! T. rex is asleep', 'He is snoring very loudly. Walk away on your tiptoes! Ash, by the volcano, knows more about him.'],
  tooth: { text: 'T. rex sits down with a bump. A big tear rolls down his nose. He opens his mouth, and you see a wobbly brown tooth at the back. He holds his cheek with one tiny arm and says, "Owww!"', ask: 'Why was T. rex roaring?', a: 'His tooth hurts', b: ['He wants to eat you', 'He lost his teddy'], then: 'You are right! He is not angry. That bad tooth has to come out. Spell the magic word and pull!', word: 'tooth', clue: 'The dentist pulled out the bad _.', after: 'Pop! Out it comes. T. rex gives you a huge, wet lick. Yuck! He wants to be your friend.' },
  eggs: [{ c: '#e23d4b', k: 'triceratops', clue: 'The egg with red spots is a triceratops. It will have three horns.' }, { c: '#3f73e0', k: 'stegosaurus', clue: 'The egg with blue spots is a stegosaurus. It will have plates on its back.' }, { c: '#4fae3a', k: 'iguanodon', clue: 'The egg with green spots is an iguanodon. It will have spiky thumbs.' }],
};

for (const f of FOES) if (f.word === 'slime' || f.word === 'spider') f.isle.push(8);


// ---------- Extra challenge: the level above Years 5 and 6. Everything here is marked 8, so younger players never see it ----------
YEARS[8] = 'Extra challenge (beyond Year 6)';
// Tier 7: words from Years 7 to 9
`
a[cqu]aintance|He is only an _. I hardly know him.|qu,cq
ach[ieve]ment|Climbing the tower was a great _.|eive,iev
adol[esc]ent|Another word for a teenager is an _.|ess,ec
all[eg]iance|The knight swore _ to his queen.|ig,ag
an[aly]sis|The _ of the soil showed tiny traces of gold.|ali,ala
ano[ny]mous|The letter was _, so nobody knew who had sent it.|ni,na
a[ppall]ing|The weather was so _ that the race was called off.|pall,ppal
arch[aeo]logist|The _ brushed the sand from an ancient pot.|ao,eao
be[nef]icial|A good night's sleep is _ to your health.|nif,niff
bi[zarre]|I had a _ dream about a singing teapot.|zzare,zare
bur[eau]cracy|There was so much _ that we filled in nine forms.|o,ea
caff[ei]ne|There is _ in coffee, and it keeps people awake.|ie,ee
cam[ouf]lage|The chameleon uses _ to hide from its enemies.|of,uf
cata[strophe]|The flood was a _ for the whole valley.|strophy,strofe
char[act]eristic|Having hair is a _ of all mammals.|ect,ict
coll[ea]gue|She shares an office with a _ from work.|e,ee
c[oloss]al|A _ statue stood beside the harbour.|olos,ollos
conc[ei]ted|He was so _ that he clapped for himself.|ie,ee
cons[equ]ence|Being late was a _ of missing the bus.|iqu,aqu
cont[empora]ry|A _ artist is one who is working today.|empo,empre
corro[sion]|Rust is a kind of _.|tion,ssion
cyl[in]der|A tin can is shaped like a _.|en,an
dec[ei]ve|The spy used a false beard to _ the guards.|ie,ee
deter[ior]ate|The old bridge began to _ in the damp air.|or,ier
di[ssat]isfied|The _ customer asked for his money back.|sat,sset
ecc[e]ntric|The _ inventor wore a teapot as a hat.|i,a
entrepren[eur]|A person who starts a business is an _.|uer,eer
etiq[uette]|Good _ means minding your manners at the table.|uet,ette
ext[ra]ordinary|Nobody had ever seen such an _ creature.|r,re
extr[ava]gant|A solid gold bath is far too _ for me.|avi,eva
fa[sc]inating|I could read about volcanoes all day. They are _.|c,ss
fl[uor]escent|The _ paint was so bright that it seemed to glow.|our,or
forf[ei]t|They had to _ the match because their team was too small.|ie,i
gr[ue]some|The ghost story had a _ ending.|u,ew
hier[ar]chy|In a castle _, the king is at the top.|er,a
hum[or]ous|The _ poem made everyone giggle.|our,er
h[ypocr]ite|Only a _ breaks the rules that he makes for others.|ipocr,ypicr
hyp[o]thesis|A _ is an idea that a scientist can test.|a,i
illeg[ible]|His handwriting was so messy that it was _.|able,eble
indispens[able]|A rope is _ when you climb a cliff.|ible,eble
irresist[ible]|The smell of warm bread was _.|able,eble
jeop[ar]dy|The leak put the whole mission in _.|er,or
kal[ei]doscope|Turn the _ and watch the patterns change.|i,ie
lab[yr]inth|The Minotaur lived in the middle of a _.|ry,er
l[iais]on|She is the _ between the two teams.|ias,ais
maint[en]ance|The spaceship needs regular _ to keep it flying.|ain,in
man[oeu]vre|It took great skill to _ the ship into the harbour.|eu,oue
med[iev]al|The _ castle was built eight hundred years ago.|ev,eiv
met[eor]ologist|The _ warned us that a storm was coming.|er,ior
mill[enn]ium|A thousand years is called a _.|en,ann
min[ia]ture|The doll's house had a _ piano inside.|a,ai
[mnem]onic|A _ is a clever trick for remembering something.|nem,mem
notic[ea]ble|The crack was so thin that it was hardly _.|a,ia
obs[ol]ete|Fast computers have made typewriters _.|al,il
omniv[orous]|Bears are _, so they eat both plants and meat.|erous,ourous
p[arall]el|The two rails of a train track are _.|aral,arral
para[chute]|She jumped from the plane and opened her _.|shute,chut
per[sev]erance|With _, she solved the puzzle on her tenth try.|serv,sav
phen[om]enon|An eclipse is a rare natural _.|am,um
plag[iar]ism|Copying someone else's story is called _.|ar,er
[pn]eumonia|He was in hospital with _, an illness of the lungs.|n,kn
p[ossess]ion|The gold coin was his most prized _.|osess,osses
prej[ud]ice|It is _ to dislike people you have never met.|id,ad
[psy]chology|The study of how people think is called _.|sy,pys
que[stionnaire]|Please fill in this _ about your favourite foods.|stionaire,stionnare
rec[eip]t|The shopkeeper gave me a _ for my new boots.|iep,ei
ref[err]ed|The doctor _ her to a hospital.|er,ir
rhet[or]ical|A _ question does not need an answer.|er,ar
resil[ient]|A _ person bounces back when things go wrong.|iant,ent
[rhin]oceros|The _ has thick grey skin and a horn.|rin,ryn
s[ched]ule|We are two days behind _.|hed,ked
s[ei]ze|The pirates planned to _ the ship at dawn.|ie,ee
sil[hou]ette|I saw the dark _ of a wolf against the moon.|ou,uo
sover[ei]gn|A king or queen is called a _.|ie,i
spont[aneous]|Nobody planned it. The dance was completely _.|anious,enous
str[ateg]y|You need a clever _ to win at chess.|atag,atig
su[bt]le|There was only a _ hint of lemon in the cake.|tt,btt
super[sede]|The new map will _ the old one.|cede,seed
surv[ei]llance|The cameras keep the bank under _.|ie,ai
syn[chron]ise|Before the mission, let's _ our watches.|cron,kron
t[ech]nique|She has a clever _ for juggling five balls.|eck,eq
tempor[ary]|This tent is only a _ home.|ery,y
thre[sh]old|He stepped over the _ and into the dark hall.|shh,ch
tranq[uil]|The lake was so _ that it looked like glass.|uill,ual
turb[ul]ent|The plane shook as it flew through _ air.|al,il
un[an]imous|Everyone voted yes, so the vote was _.|on,en
unne[cess]ary|Taking an umbrella into a submarine is _.|ces,sess
vac[uum]|Sound cannot travel through a _.|cuum,um
ven[gea]nce|The ghost swore _ on the thief.|ge,ga
ventr[ilo]quist|The _ made his puppet tell a joke.|iol,olo
w[ei]rd|I heard a _ noise coming from the cellar.|ie,ee
`.trim().split('\n').forEach(line => { const [w, clue, bad] = line.split('|'), m = /^(.*?)\[(.*?)\](.*)$/.exec(w), word = w.replace(/[[\]]/g, ''); if (!WORDS[word]) WORDS[word] = { word, tier: 7, pre: m[1], mid: m[2], post: m[3], clue, bad: bad.split(',') }; });

TRUES.push(['Every square is also a rectangle.', 1, 8], ['Every rectangle is also a square.', 0, 8], ['Two odd numbers always add up to an even number.', 1, 8], ['Two odd numbers multiplied together make an even number.', 0, 8], ['2 is the only even prime number.', 1, 8], ['91 is a prime number.', 0, 8], ['97 is a prime number.', 1, 8], ['0.3 squared is 0.9.', 0, 8],
  ['Only square numbers have an odd number of factors.', 1, 8], ['Multiplying always makes a number bigger.', 0, 8], ['Half of 1/3 is 1/6.', 1, 8], ['10% of 50 is the same as 50% of 10.', 1, 8], ['-7 multiplied by -2 is -14.', 0, 8], ['The angles in any quadrilateral add up to 360 degrees.', 1, 8], ['A triangle can have two obtuse angles.', 0, 8], ['If you double the sides of a square, its area doubles.', 0, 8],
  ['An electron has a negative charge.', 1, 8], ['Atoms are bigger than cells.', 0, 8], ['Sound can travel through empty space.', 0, 8], ['Mercury is the hottest planet in the solar system.', 0, 8], ['Water expands when it freezes.', 1, 8], ['Diamonds are made of carbon.', 1, 8], ['Water is an element.', 0, 8], ['Gold is an element.', 1, 8],
  ['Your mass is the same on the moon as it is on Earth.', 1, 8], ['In a vacuum, a hammer falls faster than a feather.', 0, 8], ['Light from the sun takes about eight minutes to reach us.', 1, 8], ['Most viruses are smaller than bacteria.', 1, 8], ['Plants only respire at night.', 0, 8], ['The right side of the heart pumps blood to the lungs.', 1, 8], ['Your DNA is found only in your blood.', 0, 8], ['A whale shark is a mammal.', 0, 8],
  ['Lines of latitude run from pole to pole.', 0, 8], ['The equator passes through Brazil.', 1, 8], ['Magna Carta was sealed in 1215.', 1, 8], ['The Great Fire of London was in the 1500s.', 0, 8], ['The moon has weaker gravity than Earth.', 1, 8], ['An adverb can describe an adjective.', 1, 8]);
SORTS.push(
  { y: 8, s: 'science', q: 'Is it an element or a compound?', a: 'Element', b: 'Compound', A: ['oxygen', 'gold', 'carbon', 'iron', 'helium'], B: ['water', 'table salt', 'rust', 'carbon dioxide', 'sugar'], f: 'An element is made of just one kind of atom. A compound has two or more kinds joined together.' },
  { y: 8, s: 'maths', q: 'Which numbers are prime?', a: 'Prime', b: 'Not prime', A: ['41', '53', '61', '67', '71', '79', '83', '97'], B: ['51', '57', '63', '77', '87', '91', '93', '119'], f: 'Try dividing by 3, 7 and 11. For example, 51 is 3 times 17, and 91 is 7 times 13.' },
  { y: 8, s: 'english', q: 'Is it a simile or a metaphor?', a: 'Simile', b: 'Metaphor', A: ['as cold as ice', 'he ran like the wind', 'as quiet as a mouse', 'she sang like a bird'], B: ['the moon was a lamp', 'time is a thief', 'he has a heart of stone', 'the world is a stage'], f: 'A simile says that one thing is like another. A metaphor says that it is the other thing.' },
  { y: 8, s: 'maths', q: 'Is the answer positive or negative?', a: 'Positive', b: 'Negative', A: ['-3 × -4', '-2 + 7', '5 - (-1)', '-12 ÷ -3', '(-5)²'], B: ['-3 × 4', '2 - 9', '-6 + 1', '12 ÷ -3', '-5 - 5'], f: 'Two negatives multiplied or divided make a positive. Taking away a negative is the same as adding.' },
  { y: 8, s: 'maths', q: 'Is it more or less than two thirds?', a: 'Less than 2/3', b: 'More than 2/3', A: ['3/5', '0.6', '5/8', '65%', '4/7'], B: ['3/4', '0.7', '7/10', '68%', '5/6'], f: 'Two thirds is about 0.667, or 66.7%.' },
  { y: 8, s: 'science', q: 'Is it a physical or a chemical change?', a: 'Physical', b: 'Chemical', A: ['water boiling', 'glass breaking', 'wax melting', 'sugar dissolving'], B: ['milk going sour', 'paper burning', 'a nail rusting', 'bread toasting'], f: 'A chemical change makes a new substance. A physical change does not.' },
  { y: 8, s: 'places', q: 'Which side of the equator is it on?', a: 'Northern', b: 'Southern', A: ['Canada', 'Japan', 'Egypt', 'India', 'Iceland'], B: ['Australia', 'New Zealand', 'South Africa', 'Argentina', 'Madagascar'], f: 'The equator is the line round the middle of the Earth.' },
  { y: 8, s: 'english', q: 'Is it a fact or an opinion?', a: 'Fact', b: 'Opinion', A: ['Iron is a metal.', 'Paris is in France.', 'Bats are mammals.', 'Ice floats on water.'], B: ['Gold looks best.', 'Paris is lovely.', 'Bats are creepy.', 'Winter is too long.'], f: 'A fact can be checked. An opinion is what someone thinks.' },
  { y: 8, s: 'maths', q: 'Is it a square number or a cube number?', a: 'Square', b: 'Cube', A: ['16', '36', '49', '81', '100', '144'], B: ['8', '27', '125', '216', '343'], f: 'A square number is a number times itself. A cube number is a number times itself, and then times itself again.' });
SEQS.push(
  { y: 8, s: 'science', q: 'Start with the smallest.', o: ['electron', 'atom', 'cell', 'ant', 'whale'] },
  { y: 8, s: 'maths', q: 'Start with the smallest.', o: ['0.6', '5/8', '66%', '0.7', '3/4'] },
  { y: 8, s: 'maths', q: 'Start with the smallest.', o: ['-9', '-3.5', '-3', '-1/2', '0.1'] },
  { y: 8, s: 'maths', q: 'Work them out. Start with the smallest.', o: ['3²', '√100', '4²', '3³', '2⁵'] },
  { y: 8, s: 'time', q: 'Start with the longest ago.', o: ['Battle of Hastings', 'Magna Carta', 'Spanish Armada', 'Great Fire of London', 'First World War'] },
  { y: 8, s: 'science', q: 'Start with the smallest part.', o: ['cell', 'tissue', 'organ', 'organ system', 'whole animal'] },
  { y: 8, s: 'places', q: 'Start with the smallest place.', o: ['London', 'England', 'United Kingdom', 'Europe', 'the world'] },
  { y: 8, s: 'science', q: 'Start with the longest wavelength.', o: ['red', 'yellow', 'green', 'blue', 'violet'] },
  { y: 8, s: 'maths', q: 'Start with the fewest sides.', o: ['quadrilateral', 'pentagon', 'heptagon', 'octagon', 'decagon'] });
MATCHES.push(
  { y: 8, s: 'maths', q: 'Match the ones that are equal.', p: [['2⁵', '32'], ['3³', '27'], ['√169', '13'], ['5³', '125'], ['4² + 4', '20']] },
  { y: 8, s: 'maths', q: 'If x is 5, match the ones that are equal.', p: [['3x', '15'], ['x²', '25'], ['2x + 7', '17'], ['4(x + 1)', '24'], ['x ÷ 5', '1']] },
  { y: 8, s: 'english', q: 'Match each word to its meaning.', p: [['reluctant', 'not keen'], ['meticulous', 'very careful'], ['obstinate', 'stubborn'], ['serene', 'calm'], ['candid', 'honest']] },
  { y: 8, s: 'english', q: 'What does each root mean?', p: [['aqua', 'water'], ['chron', 'time'], ['bio', 'life'], ['photo', 'light'], ['geo', 'earth']] },
  { y: 8, s: 'english', q: 'What is each one an example of?', p: [['buzz and hiss', 'onomatopoeia'], ['the wind sang', 'personification'], ['six silly seals', 'alliteration'], ['as brave as a lion', 'simile'], ['I told you a million times', 'exaggeration']] },
  { y: 8, s: 'science', q: 'Match each symbol to its element.', p: [['Fe', 'iron'], ['Au', 'gold'], ['Ag', 'silver'], ['Na', 'sodium'], ['He', 'helium']] },
  { y: 8, s: 'science', q: 'What does each scientist study?', p: [['botanist', 'plants'], ['geologist', 'rocks'], ['astronomer', 'stars'], ['zoologist', 'animals'], ['meteorologist', 'weather']] },
  { y: 8, s: 'places', q: 'Match each country to its capital city.', p: [['Australia', 'Canberra'], ['Canada', 'Ottawa'], ['Turkey', 'Ankara'], ['Brazil', 'Brasilia'], ['Norway', 'Oslo']] },
  { y: 8, s: 'science', q: 'What do we measure in each unit?', p: [['newtons', 'force'], ['volts', 'voltage'], ['joules', 'energy'], ['hertz', 'frequency'], ['litres', 'volume']] });
GRAMMAR.push(
  ['subordinating conjunction', 'Although the bridge creaked, the knights marched across it.', 'Although', 8, 'It begins the subordinate clause.'],
  ['adjective', 'The surprisingly cheerful ghost offered us biscuits.', 'cheerful', 8, 'It describes the ghost. "Surprisingly" is an adverb, because it describes "cheerful".'],
  ['adverb', 'The friendly giant spoke quietly to the ugly silly toad.', 'quietly', 8, 'Not every word that ends in "ly" is an adverb. "Friendly", "ugly" and "silly" are adjectives.'],
  ['object', 'After the storm the captain counted his sailors.', 'sailors', 8, 'The captain is the subject. The sailors are what he counted.'],
  ['subject', 'Under the bridge lived an enormous troll.', 'troll', 8, 'Ask who lived there. It was the troll, even though it comes last.'],
  ['noun made from a verb', 'Her sudden arrival startled the sleepy cat.', 'arrival', 8, 'It comes from the verb "arrive".'],
  ['relative pronoun', 'The map that we found was drawn by a pirate.', 'that', 8, 'It links the clause "we found" to the map.'],
  ['modal verb', 'The dragon must have eaten the last pancake.', 'must', 8, 'It shows that we are nearly certain.'],
  ['possessive pronoun', 'That rusty old sword is mine.', 'mine', 8, 'It means "my sword", so it takes the place of the noun.'],
  ['auxiliary verb', 'The robot was polishing its helmet.', 'was', 8, 'It helps the main verb, "polishing".'],
  ['abstract noun', 'The brave squire was rewarded for his loyalty.', 'loyalty', 8, 'You cannot see or touch loyalty. "Brave" is an adjective.'],
  ['preposition', 'The owl glided silently between the ruined towers.', 'between', 8, 'It shows where the owl was in relation to the towers.'],
  ['superlative', 'The youngest wizard cast a better spell than her teacher.', 'youngest', 8, 'Superlatives often end in "est". "Better" is a comparative.'],
  ['collective noun', 'A swarm of bees chased the greedy bear.', 'swarm', 8, 'One word names the whole group.'],
  ['reflexive pronoun', 'The mirror showed the queen herself as a child.', 'herself', 8, 'It ends in "self" and refers back to the queen.'],
  ['past participle', 'By sunset the thieves had vanished.', 'vanished', 8, 'It goes with "had" to make the past perfect.'],
  ['proper noun', 'On our trip the captain sailed past Iceland at dawn.', 'Iceland', 8, 'It is the name of one place, so it has a capital letter.'],
  ['conjunction', 'Nobody moved until the last echo had faded.', 'until', 8, 'It joins the two clauses.']);

// The new puzzles. [message, the riddle's answer or a last word]
const SECRETS = [['MEET ME AT MIDNIGHT', 'Bring a lantern!'], ['THE GOLD IS IN THE WELL', 'Now, who has a long rope?'], ['TRUST THE OLD ROBOT', 'He never tells a lie.'], ['LOOK BEHIND THE CLOCK', 'It was hidden there the whole time.'], ['THE DRAGON IS ASLEEP', 'Tiptoe!'], ['THE KEY IS IN THE CAKE', 'Chew carefully.'], ['DIG UNDER THE TALL PALM', 'Do not forget your spade.'], ['THE QUEEN IS A SPY', 'So that is why she wears a false nose.'],
  ['HIDE THE MAP IN A BOOT', 'A smelly one, so nobody will look.'], ['FOLLOW THE WHITE OWL', 'She knows the way.'], ['THE WIZARD LOST HIS HAT', 'And his rabbit.'], ['WE SAIL WHEN IT IS DARK', 'Nobody will see us go.'], ['NEVER WAKE THE TROLL', 'He is grumpy before breakfast.'], ['THE BRIDGE IS A TRAP', 'Better swim.'], ['COUNT THE STONE STEPS', 'There are always thirteen.'], ['THE SHIP HAS A SECRET', 'It can fly!'],
  ['ASK THE CAT FOR A CLUE', 'She only wants a fish in return.'], ['THE CROWN IS A FAKE', 'It is painted cheese.'], ['TAKE THE LEFT TUNNEL', 'The right one is full of bats.'], ['BURN THIS AFTER READING', 'Whoosh!'], ['THE MOON DOOR IS OPEN', 'It only opens once a month.'], ['A SPY IS IN THE KITCHEN', 'He is eating all the pies.'], ['SEND MORE CUSTARD', 'It is an emergency.'], ['THE STATUE CAN SEE YOU', 'Wave politely.'],
  ['KNOCK THREE TIMES', 'Then say the magic word.'], ['THE TREASURE IS A BOOK', 'The best kind.'], ['WAIT FOR THE GREEN FLAG', 'Then run!'], ['THERE IS NO MONSTER', 'It was only the wind. Probably.'], ['BEWARE THE PINK SLIME', 'It tickles.'], ['THE CAPTAIN IS A GHOST', 'He walks through doors.'], ['TURN THE WHEEL TWICE', 'Listen for the click.'], ['THE PARROT KNOWS TOO', 'And he never stops talking.']];
// Read between the lines: [text, question, answer, three wrong ones, why]
const INFER = [
  ['Mira pulled her scarf over her nose. Each breath made a small cloud, and the bucket by the well was solid all the way through.', 'What was the weather like?', 'Freezing cold', ['Foggy', 'Windy', 'Wet'], 'You can see your breath when it is cold, and the water in the bucket had turned to ice.'],
  ['"What a lovely jumper," said Tom, looking at the ceiling. "I have always wanted one with a flashing pig on it."', 'What did Tom really think?', 'He did not like it', ['He wanted another one', 'He was afraid of pigs', 'He had one already'], 'He looked at the ceiling and not at the present. He was being polite.'],
  ['The candle was still warm. A half-eaten plum lay on the desk, and the window banged open and shut in the wind.', 'What had probably just happened?', 'Someone left in a hurry', ['Nobody had been there for years', 'Someone had gone to bed', 'There had been a fire'], 'The candle was warm and the plum was not finished, so they had only just gone. The window was the way out.'],
  ['Every time the bell rang, Captain Storm checked the door, then his watch, then the door again. His tea had a skin on it.', 'What was the captain doing?', 'Waiting for someone', ['Mending a watch', 'Hiding from someone', 'Enjoying his tea'], 'He kept looking at the door and the time. He had waited so long that his tea had gone cold.'],
  ['The guard swore that he had not left his post all night. Snow had fallen since dusk. A single line of footprints led from his hut to the bakery and back.', 'What does this tell you about the guard?', 'He was not telling the truth', ['He was a good guard', 'He was afraid of snow', 'The baker had visited him'], 'The footprints started at his hut and came back to it, so he did leave.'],
  ['"One more race?" panted Finn, holding the fence. His legs shook. Ada, who was not even pink in the face, shrugged and smiled.', 'Who is the fitter runner?', 'Ada', ['Finn', 'They are the same', 'It does not say anything about it'], 'Finn was panting and shaking. Ada was not even pink.'],
  ['The old sailor would talk about any storm but one. When a child asked about the Silver Gull, he folded his hands, said it was late, and blew out the lamp.', 'How did he feel about the Silver Gull?', 'It was a painful memory', ['He had never heard of it', 'He thought it was funny', 'He was proud of it'], 'He was happy to talk about everything else, but this question made him end the evening.'],
  ['The museum guide tapped the glass. "Notice," she said, "that the handle is worn smooth on the left side only."', 'What does the clue suggest about the owner?', 'They were left-handed', ['They were very rich', 'They never used it', 'They were a child'], 'Years of holding wear a handle smooth. It was always held on the left.'],
  ['When the results were read out, Kofi clapped the winner loudly. Then he went to the cloakroom and stayed there until his eyes were no longer red.', 'How did Kofi feel?', 'Disappointed, but he hid it', ['Angry with the winner', 'Bored by the results', 'Pleased that he had won'], 'He clapped to be kind. His red eyes show that he had been crying.'],
  ['The inn had forty rooms and one guest. Dust lay on the piano, and the menu still offered soup for a penny.', 'What is true about the inn?', 'It used to be much busier', ['It has just opened', 'It is full of music', 'It is very expensive'], 'Forty rooms and a piano were meant for lots of people. The dust and the old price show that those days have gone.'],
  ['"I am sure the bridge is perfectly safe," said the mayor. "After you."', 'What did the mayor really think?', 'The bridge might not be safe', ['The view was lovely', 'It was rude to go first', 'The bridge was too short'], 'If the mayor were sure, he would not mind going first.'],
  ['All the dogs in the village began to howl at noon. The birds went silent. Ten minutes later, the cups started to rattle on the shelves.', 'What was happening?', 'An earthquake', ['A thunderstorm', 'A birthday party', 'A burglary'], 'The animals felt it first. Then the ground shook enough to rattle the cups.'],
  ['Grandad read the letter twice. He put it in his shirt pocket, not in the drawer with the others, and he hummed all through supper.', 'What sort of letter was it?', 'Good news', ['A bill', 'Bad news', 'A letter for someone else'], 'He read it twice, kept it close to him and hummed. All three show that he was happy.'],
  ['The knight polished his armour every evening. There was not one scratch on it. "I have fought a hundred battles," he told the new recruits.', 'What might a clever recruit think?', 'He has not really been in battle', ['He must be very brave', 'His armour is too heavy', 'Polish is expensive'], 'After a hundred battles, armour would have at least one scratch.'],
  ['Lin set out two plates, as she had every evening for years. Then she looked at them, and slowly put one back.', 'What has probably changed?', 'She now eats alone', ['She has a new plate', 'She is not hungry', 'She is having a party'], 'She laid two plates out of habit. Then she remembered that only one was needed.'],
  ['The explorer drank the last drop, shook the bottle, and looked again at the lake that never seemed to get any closer.', 'What was the lake?', 'A mirage', ['A frozen lake', 'A painting', 'A swimming pool'], 'In a hot desert, light can play a trick that looks like water. You never reach it.'],
  ['"The dog ate my homework," said Sam. His teacher raised one eyebrow. "Is that the same dog that ate it last week? The one your mother says you do not have?"', 'What did the teacher think?', 'Sam was making it up', ['The dog was ill', 'Sam should feed his dog', 'The homework was excellent'], 'She already knew that Sam did not have a dog.'],
  ['The thief knew which stair creaked. She stepped over it in the dark without slowing down.', 'What can you work out?', 'She had been there before', ['She was afraid of the dark', 'She was very heavy', 'The stairs were new'], 'Only someone who knew the house would know about that stair.'],
  ['Nobody told Ned that the picnic was off. He sat on the wall with his basket, watching the puddles grow.', 'Why was the picnic off?', 'It was raining', ['He forgot the food', 'It was too hot', 'He was too early'], 'The puddles were growing, so rain was falling.'],
  ['The king asked for the honest opinion of his advisers. The last man to give one was now cleaning the stables. "It is a wonderful plan, your majesty," they all said.', 'Why did they praise the plan?', 'They were afraid of the king', ['It was the best plan ever', 'They wanted to clean stables', 'They had not heard the plan'], 'The last honest adviser was punished, so nobody dared to tell the truth.'],
  ['The lighthouse keeper marked the wall each time the supply boat came. There were fifty-two marks, and the boat came once a week.', 'How long had the keeper been there?', 'About a year', ['About a month', 'About five years', 'Fifty-two days'], 'The boat came once a week, and there are fifty-two weeks in a year.'],
  ['"Oh good," said Priya, as the rain ran down her neck and the bus drove away without her. "This day just keeps getting better."', 'What did Priya mean?', 'The day was going badly', ['She loves the rain', 'She likes walking', 'The bus was early'], 'She said the opposite of what she meant. That is called sarcasm.'],
  ['The baker counted the buns again. There should have been a dozen. He looked at his son, who was very busy sweeping the same bit of floor, with sugar on his chin.', 'What had happened?', 'The son had eaten some buns', ['The buns were burnt', 'The baker could not count', 'A customer had bought them all'], 'The sugar on his chin gives him away, and he was trying hard to look busy.'],
  ['Long after the others had stopped laughing at her drawing of a flying machine, she was still at her desk, adding a tail to keep it steady.', 'Which word describes her best?', 'Determined', ['Lazy', 'Cruel', 'Forgetful'], 'She did not let the laughter stop her. She kept making her idea better.'],
  ['The two brothers sat at opposite ends of the long table. "Please tell him to pass the salt," said one to the cook.', 'What can you tell about the brothers?', 'They had fallen out', ['They were both cooks', 'They had lost their voices', 'They were twins'], 'They sat far apart, and one of them would not even speak to the other.'],
  ['"There is plenty of soup," said Mother, filling three bowls. She said that she had eaten earlier. The pot was empty, and the bread was gone.', 'Why did Mother say that she had eaten?', 'So the others would not worry', ['She did not like soup', 'She was going out', 'She had broken her bowl'], 'There was not enough for four. She gave her share away and hid it from them.']];

// ---------- Ancient Egypt. The time machine goes there. It is land 9, so Space moves up to 10 ----------
LANDS.splice(9, 0, { name: 'Ancient Egypt', crystal: '#ffcf4a' }); for (const q of QUESTS) if (q.land === 9) q.land = 10;
ANIMALS.push(
  { word: 'hippo', clue: 'The big grey _ sits in the river all day.', isle: 9, many: 3, say: 75, fact: 'A hippo is not good at swimming. It walks along the bottom of the river!' },
  { word: 'crocodile', clue: 'The _ has a long green tail and lots of teeth.', isle: 9, many: 3, say: 85, fact: 'A crocodile cannot stick out its tongue. You can!', syl: ['croc', 'o', 'dile'], how: 'CROK oh dial' },
  { word: 'ibis', clue: 'The _ is a bird with a long bendy beak.', isle: 9, many: 4, say: 800, fact: 'An ibis pokes its long beak into the mud to find its lunch.' },
  { word: 'jackal', clue: 'A _ looks like a small wild dog.', isle: 9, many: 3, say: 520, fact: 'Jackals are wild cousins of dogs. They howl to call to their family.' },
  { word: 'scarab', clue: 'The _ is a beetle that rolls a ball.', isle: 9, many: 5, say: 1250, fact: 'A scarab rolls a ball of poo, and then it eats it! The Egyptians made lucky charms that looked like scarabs.' },
  { word: 'donkey', clue: 'The _ has long ears and carries heavy bags.', isle: 9, many: 3, say: 260, fact: 'When the pyramids were built, donkeys carried the bags. Camels only became common there much later!' });
PEOPLE.push(
  { who: 'Nefret', at: [304, 308], isle: 9, roam: 10, plays: 'word', look: 'egscribe', lines: ['I am learning to be a scribe. There are hundreds of signs to learn. I know nine.', 'I wrote a letter to my friend. It was a bird, a foot and a snake. She thinks I want lunch.', 'My cat walked on my work with inky feet. My teacher gave her top marks.'] },
  { who: 'Hemi', at: [288, 313], isle: 9, roam: 10, plays: 'race', look: 'egbuilder', lines: ['It takes about twenty years to build a pyramid. I should have brought more sandwiches.', 'My friend put a block in upside down. Nobody can tell.', 'We get bread and onions for lunch. That is why nobody stands close to me.'] },
  { who: 'Meret', at: [321, 311], isle: 9, roam: 10, plays: 'trade', look: 'egfarmer', lines: ['The river floods my field every year. I say thank you! It leaves good mud behind.', 'I swapped two fish for a hat. Then the hat smelled of fish.', 'A hippo ate my beans. I did not ask for them back.'] },
  { who: 'Khaba', at: [295, 300], isle: 9, roam: 10, plays: 'hide', look: 'egguard', lines: ['I am a very brave guard. I am only a little bit scared of the dark. And moths.', 'I tried to tell the Sphinx a joke. It has not laughed for a hundred years.', 'If you hear a groan in the pyramid, it is a mummy. Or it is my tummy.'] });
QUESTS.push(
  { id: 'egypt1', isle: 9, who: 'Nefret', name: 'The missing cat', gem: 16, intro: 'My cat has run away! She left inky paw prints on three stone tablets. The tablets are written in hieroglyphs. That is our picture writing. Will you help me read them?',
    steps: [{ t: 'tablet', n: 3, d: 'Read the stone tablets', read: 'Follow the arrow to a stone tablet. Each picture stands for a sound. Use the key to read the word, and it will tell you where to look next!' },
      { t: 'find', thing: 'cat', n: 1, at: [309, 285], d: 'Find the cat', read: 'The last tablet says that the cat is close to the Sphinx. Look in the shade on the north side!' }],
    end: 'You found her! She was asleep in the shade. People in Egypt love cats, because cats catch the mice that eat our wheat. Hemi is building something huge. Go and see! He is by the builders\' yard.' },
  { id: 'egypt2', isle: 9, who: 'Hemi', name: 'The biggest pyramid', gem: 18, intro: 'The king wants a pyramid. This one is only small, but it is my first! I have three blocks left to move, and my arms feel like noodles. Will you pull them for me?',
    steps: [{ t: 'haul', n: 3, d: 'Pull the blocks to the yard', read: 'Pull the sledge to the builders\' yard. Stay on the wet sand! A sledge slides much more easily on wet sand. Then work out where the block goes.' }],
    end: 'It is finished! The Great Pyramid has more than two million blocks. We only needed a few. A very old Egyptian painting shows a man pouring water in front of a sledge, to help it slide. Meret, the farmer, needs help too. Cross the river to find her.' },
  { id: 'egypt3', isle: 9, who: 'Meret', name: 'The farmer\'s year', gem: 20, intro: 'There is hardly any rain in Egypt, so my wheat needs water from the River Nile. I have a clever machine to lift the water. But when is the right time? Can you help me?',
    steps: [{ t: 'water', n: 1, d: 'Work the water lift', read: 'Go to the water lift by the river. First the river floods. Next we plant the seeds. Then we cut the wheat. Get the farmer\'s year right, and the water will flow!' },
      { t: 'crop', n: 6, d: 'Gather the wheat', read: 'The wheat has turned gold! Walk through the field to gather it.' },
      { t: 'market', n: 2, d: 'Swap at the market', read: 'Take the wheat to the market stall. We do not use coins here. We swap things! First count with our number signs. Then make the scales level.' }],
    end: 'What a feast! We will have bread for the whole village. The river and its mud give us all our food. If you like spooky places, go and see Khaba. He guards the Great Pyramid.' },
  { id: 'egypt4', isle: 9, who: 'Khaba', name: 'The mummy who cannot sleep', needs: 'egypt1', gem: 40, intro: 'Can you hear that groaning in the pyramid? The mummies cannot sleep! Their king\'s gold mask has fallen off, and they are all in a muddle. I would go in, but it is very dark. Will you go for me?',
    steps: [{ t: 'levers', n: 3, d: 'Find the three levers', read: 'Go in and find the levers. Each lever opens a door. Watch out for the mummies! They only creep up when you are not looking at them. If one gets you, it will tickle you!' },
      { t: 'mask', n: 1, d: 'Put the gold mask back', read: 'The last door is open! Go to the king\'s stone bed. The gold mask is on the floor next to it. Put it back where it belongs.' },
      { t: 'sphinx', n: 3, d: 'Answer the Sphinx', read: 'The ground is shaking. The Sphinx is waking up! Go outside and stand in front of it. Answer its three riddles.' }],
    end: 'Listen. No groaning! Only snoring. The time machine got in a muddle again, you know. This pyramid is about 4,500 years old. Gold masks like that came more than 1,000 years later! Now the Sphinx is your friend. Go and ride it!' });
STONES.push({ name: 'Sun Stone', c: '#ffb52e', k: ['egnum', 'glyph', 'blocks', 'weigh'] }); OLD_STONES.push(['glyph', 'nile', 'blocks', 'weigh']);
SORTS.push(
  { s: 'time', q: 'Did they have it in Ancient Egypt?', a: 'Ancient Egypt', b: 'Only today', A: ['🍞 bread', '🐈 pet cat', 'reed boat', 'mirror', 'paper scroll'], B: ['📱 phone', '🚗 car', '📺 TV', '✈️ plane', '💡 light bulb'], f: 'People in Ancient Egypt had bread, boats, games and pets. They had no electricity!' },
  { s: 'places', q: 'Where would you find it?', a: 'In the desert', b: 'In the river', A: ['🏜️ sand dunes', '🦂 scorpion', '🐪 camel', 'dry rocks'], B: ['🐟 fish', '⛵ boat', '🦛 hippo', '🐊 crocodile'], f: 'Most of Egypt is dry desert. The River Nile runs through the middle of it.' },
  { y: 4, s: 'science', q: 'Could a farmer in Ancient Egypt grow it?', a: 'Yes', b: 'No, not yet', A: ['🌾 wheat', '🧅 onions', '🍇 grapes', 'lentils', 'barley'], B: ['🥔 potatoes', '🍅 tomatoes', '🌽 sweetcorn', '🍫 cocoa', '🌻 sunflowers'], f: 'Potatoes, tomatoes, sweetcorn, cocoa and sunflowers all came from the Americas, thousands of years later.' },
  { y: 6, s: 'maths', q: 'Could it be one square layer of a pyramid?', a: 'Square number', b: 'Not square', A: ['9', '16', '25', '49', '64', '81', '121'], B: ['8', '12', '20', '32', '48', '60', '90'], f: 'A layer that is 7 blocks long and 7 blocks wide has 7 × 7 = 49 blocks. That is a square number.' },
  { y: 8, s: 'time', q: 'Was it BC or AD?', a: 'BC', b: 'AD', A: ['Great Pyramid built', 'Tutankhamun is king', 'Rosetta Stone carved', 'death of Cleopatra', 'first hieroglyphs'], B: ['Rosetta Stone found', 'Tutankhamun\'s tomb found', 'Colosseum built', 'first Moon landing', 'Suez Canal opened'], f: 'Cleopatra died in 30 BC. That is about 2,500 years after the Great Pyramid was built, but only about 2,000 years before people landed on the Moon!' },
  { y: 8, s: 'english', q: 'Where did the word start?', a: 'Egyptian word', b: 'Greek word', A: ['pharaoh', 'ibis', 'ebony', 'oasis'], B: ['hieroglyph', 'sarcophagus', 'obelisk', 'archaeology'], f: 'Pharaoh began as the Egyptian words for "great house". Hieroglyph comes from the Greek words for "holy" and "carving".' },
  { y: 8, s: 'time', q: 'Old Kingdom or New Kingdom?', a: 'Old Kingdom', b: 'New Kingdom', A: ['Great Pyramid', 'Great Sphinx', 'King Khufu', 'Step Pyramid'], B: ['Tutankhamun', 'Ramesses the Great', 'Hatshepsut', 'Abu Simbel temples'], f: 'Old Kingdom kings built the great pyramids. About 1,000 years later, New Kingdom kings had hidden tombs in the Valley of the Kings.' });
SEQS.push(
  { s: 'science', q: 'How do we get bread?', o: ['🌱 plant seeds', '🌾 cut the wheat', 'make flour', '🍞 bake bread'] },
  { s: 'time', q: 'How do you build a pyramid?', o: ['cut a block', 'pull it on a sledge', 'fill each layer', 'put the top on'], l: 1 },
  { y: 4, s: 'science', q: 'Put the farmer\'s year in order.', o: ['the Nile floods', 'the water goes down', 'farmers plant seeds', 'the wheat grows', 'the wheat is cut'] },
  { y: 4, s: 'time', q: 'Start with the longest ago.', o: ['Great Pyramid', 'Tutankhamun', 'Romans in Britain', 'Vikings in Britain', 'the first trains'] },
  { y: 6, s: 'time', q: 'Start with the longest ago.', o: ['first hieroglyphs', 'Great Pyramid', 'Tutankhamun', 'Cleopatra', 'Roman York'] },
  { y: 8, s: 'time', q: 'How did people learn to read hieroglyphs again? Start with the first.', o: ['The stone is carved', 'Hieroglyphs are forgotten', 'Soldiers find the stone', 'Young reads a king\'s name', 'Champollion cracks the code'] },
  { y: 8, s: 'maths', q: 'Egyptians added unit fractions to make other fractions. Start with the smallest.', o: ['1/3 + 1/12', '1/3 + 1/6', '1/2 + 1/8', '1/2 + 1/6', '1/2 + 1/4'] },
  { y: 8, s: 'time', q: 'Start with the longest ago.', o: ['Step Pyramid', 'Great Pyramid', 'last mammoths', 'Tutankhamun', 'Cleopatra'] });
MATCHES.push(
  { s: 'time', q: 'What did they use it for?', p: [['scroll', 'writing on'], ['reed boat', 'going on the river'], ['sandals', 'walking on hot sand'], ['mirror', 'seeing your face'], ['sledge', 'moving big blocks']], l: 1 },
  { y: 4, s: 'english', q: 'What does each word mean?', p: [['pharaoh', 'king of Egypt'], ['scribe', 'person who writes'], ['hieroglyphs', 'picture writing'], ['papyrus', 'a reed used for paper'], ['tomb', 'place for a burial']] },
  { y: 6, s: 'maths', q: 'What number is each Egyptian sign?', p: [['one stroke', '1'], ['heel bone', '10'], ['coil of rope', '100'], ['lotus flower', '1,000'], ['bent finger', '10,000']] },
  { y: 8, s: 'english', q: 'Match each word to its meaning.', p: [['irrigation', 'bringing water to crops'], ['dynasty', 'a family of rulers'], ['delta', 'where a river meets the sea'], ['decipher', 'to work out a code'], ['artefact', 'an old object made by people']] },
  { y: 8, s: 'time', q: 'Who was it?', p: [['Khufu', 'had the Great Pyramid built'], ['Hatshepsut', 'a woman who ruled as pharaoh'], ['Champollion', 'worked out hieroglyphs'], ['Howard Carter', 'found Tutankhamun\'s tomb'], ['Imhotep', 'planned the Step Pyramid']] },
  { y: 8, s: 'maths', q: 'How many years apart? There was no year 0.', p: [['2560 BC to 1323 BC', '1,237 years'], ['196 BC to AD 1799', '1,994 years'], ['30 BC to AD 1969', '1,998 years'], ['1323 BC to AD 1922', '3,244 years']] });
TRUES.push(['The Sphinx has the body of a lion.', 1], ['The Nile is a very long river.', 1], ['A scribe was a person who could write.', 1], ['The pyramids are made of ice.', 0], ['Children in Ancient Egypt watched TV.', 0], ['People in Ancient Egypt kept cats.', 1],
  ['The Great Pyramid has more than two million blocks.', 1, 4], ['In Ancient Egypt, men wore eye paint too.', 1, 4], ['The Great Pyramid is about 500 years old.', 0, 4], ['The pyramid builders were paid with coins.', 0, 4], ['The word paper comes from papyrus.', 1, 4],
  ['The River Nile flows from south to north.', 1, 6], ['Tutankhamun was a child when he became king.', 1, 6], ['Tutankhamun lived before the Great Pyramid was built.', 0, 6], ['A sledge is harder to pull on wet sand than on dry sand.', 0, 6], ['The Great Pyramid has a square base.', 1, 6],
  ['Cleopatra lived nearer in time to the Moon landing than to the building of the Great Pyramid.', 1, 8], ['The Rosetta Stone has the same message in three kinds of writing.', 1, 8], ['Hieroglyphs could stand for sounds as well as whole words.', 1, 8], ['The Great Sphinx was built from blocks, just like a pyramid.', 0, 8], ['Some mammoths were still alive when the Great Pyramid was built.', 1, 8], ['Only men ever ruled as pharaoh.', 0, 8], ['Irrigation means keeping water away from crops.', 0, 8], ['The Egyptian calendar had 365 days.', 1, 8], ['The Great Pyramid was the tallest building in the world for more than 3,000 years.', 1, 8], ['The Rosetta Stone was found by Howard Carter.', 0, 8]);
SIGNS.push('What music do mummies like best? Wrap music!', 'Why do mummies never go on holiday? They are scared to unwind!', 'Where do mummies park? On a double yellow lion. No, wait. That is the Sphinx!', 'How do you ring the bell at a pharaoh\'s house? Toot and come in!');
// The eight treasures to find. He looks after each one and puts it back, because it belongs in Egypt
const RELICS = [
  { id: 'cat', word: 'cat', name: 'A bronze cat', clue: 'This little _ has gold rings in its ears.', fact: 'People in Ancient Egypt loved cats. A Greek traveller wrote that when a pet cat died, the whole family shaved off their eyebrows!' },
  { id: 'jar', word: 'jar', name: 'A jar of eye paint', clue: 'The black eye paint is kept in a small _.', fact: 'Men, women and children all wore black paint around their eyes.' },
  { id: 'scroll', word: 'scroll', name: 'A papyrus scroll', clue: 'The scribe wrote a long story on a _.', fact: 'This is made from papyrus, a tall reed that grows by the Nile. It gave us the word "paper"!' },
  { id: 'sandals', word: 'sandals', name: 'A pair of sandals', clue: 'Put _ on your feet, because the sand is hot.', fact: 'King Tutankhamun had pictures of his enemies on the bottom of his sandals. He could step on them all day!' },
  { id: 'necklace', word: 'necklace', name: 'A bead necklace', clue: 'She wore a _ of blue beads.', fact: 'The shiny blue beads were made from crushed sand and other things, baked until they shone.' },
  { id: 'mirror', word: 'mirror', name: 'A metal mirror', clue: 'You can see your face in the _.', fact: 'This mirror is made of metal. Somebody had to polish it until they could see their face!' },
  { id: 'game', word: 'game', name: 'A board game', clue: 'Two people can play this _.', fact: 'This game is called Senet. It has 30 squares. People played it more than 4,500 years ago, but nobody today is sure of the rules!' },
  { id: 'amulet', word: 'amulet', name: 'A lucky amulet', clue: 'An _ is a charm that you wear for luck.', fact: 'This eye is a lucky charm. People wore it to keep them safe and well.' }];
// tablets are for Year 2, tabletsOld for Years 3 to 6, tabletsTop for the extra challenge
const ETALK = {
  arrive: ['Welcome to Ancient Egypt!', 'You have gone back about 4,500 years, to the time when the pyramids were new. Read picture writing, pull giant blocks and explore the Great Pyramid. Look out for eight hidden treasures too!'],
  sphinxAsleep: ['Shh! The Sphinx is asleep', 'It has the body of a lion and the head of a king. It has been asleep for a very long time. Khaba, the guard, knows more about it.'],
  sphinxWake: ['The Sphinx is awake!', 'Two huge eyes blink at you. The Sphinx stretches like a cat, and sand falls off its back. "Well done, clever one," it says. "Nobody has ever got all three riddles right! Climb on, and I will show you Egypt."'],
  tickle: ['Tickle, tickle! The mummy says you were not looking!', 'Hee hee! The mummy has very tickly fingers. Try again!', 'The mummy only wanted a cuddle. Keep your eyes on it!', 'Got you! The mummy gives you a tickle and a biscuit.'],
  tablets: [{ w: 'sand', then: 'Sand! The cat ran over the sand. Go west, past the front of the Great Pyramid, to find the next tablet.' }, { w: 'lion', then: 'Lion! The cat went to see the big stone lion. That is the Sphinx! Go east to find it. The next tablet is on its north side.' }, { w: 'nap', then: 'Nap! The cat is having a nap in the shade. Look next to the Sphinx.' }],
  tabletsOld: [{ w: 'desert', then: 'Desert! The cat ran into the desert. Go west, past the front of the Great Pyramid, to find the next tablet.' }, { w: 'sphinx', then: 'Sphinx! It has a lion\'s body and a king\'s head. Go east to find it. The next tablet is on its north side.' }, { w: 'shadow', then: 'Shadow! The sun is in the south at midday, so shadows point north. Look on the north side of the Sphinx.' }],
  tabletsTop: [{ w: 'sandstorm', then: 'Sandstorm! The wind has blown sand over the paw prints. They lead west, past the south side of the Great Pyramid.' }, { w: 'guardian', then: 'Guardian! That must be the Sphinx, which seems to guard the pyramids. The next tablet is north of it.' }, { w: 'comfortable', then: 'Comfortable! In Egypt the midday sun is in the south, so the coolest, most comfortable spot is on the north side of the Sphinx.' }],
  maskBack: ['Back where it belongs', 'You put the gold mask back in its place. All the mummies stop groaning. They yawn, pull up their bandages and start to dance! The gold mask of King Tutankhamun is real. It weighs about 10 kilograms, the same as ten bags of sugar. You can see it in Egypt today.'],
};

for (const f of FOES) if (f.isle.includes(2) && !f.boss) f.isle.push(9);

// ---------- Atlantis. A little yellow submarine goes there. It is land 10, so Space moves up to 11 ----------
LANDS.splice(10, 0, { name: 'Atlantis', crystal: '#35e0c8' }); for (const q of QUESTS) if (q.land === 10) q.land = 11;
// name: what to call it on the screen. size: how long it is in blocks. alt: how high above the sea bed it swims. sp: speed when he rides it. up and back: where he sits. say: how high its voice is
const SEAPETS = [
  { word: 'dolphin', name: 'dolphin', clue: 'The _ jumped out of the sea and did a flip.', say: 1300, fact: 'Every dolphin has its own special whistle. It works a bit like a name!', syl: ['dol', 'phin'], how: 'DOL fin', size: 3.2, alt: 5, sp: 13, up: .55, back: -.1, ride: true, col: '#5b9be0' },
  { word: 'leatherback', name: 'leatherback turtle', clue: 'The _ is a huge turtle with a soft shell.', say: 210, fact: 'The leatherback is the biggest turtle in the world. It loves to eat jellyfish!', syl: ['lea', 'ther', 'back'], how: 'LEH ther back', size: 2.9, alt: 3, sp: 9, up: .32, back: -.1, ride: true, col: '#3fae8a' },
  { word: 'seahorse', name: 'seahorse', clue: 'The tiny _ holds on to the seaweed with its tail.', say: 950, fact: 'A mum seahorse gives her eggs to the dad. He keeps them safe in a pouch on his tummy!', syl: ['sea', 'horse'], how: 'SEE horss', size: 2.3, alt: 1.5, sp: 8, up: .95, back: -.42, ride: true, col: '#ffb52e' },
  { word: 'octopus', name: 'octopus', clue: 'An _ has eight arms and no bones.', say: 330, fact: 'An octopus has three hearts, eight arms and blue blood!', syl: ['oc', 'to', 'pus'], how: 'OK toh puss', size: 2.5, alt: .5, sp: 9, up: 1.36, back: -.1, ride: true, col: '#ff6f91' },
  { word: 'manta', name: 'manta ray', clue: 'A _ ray flaps its fins like a giant bird.', say: 170, fact: 'A big manta ray is wider than a car is long. It only eats tiny food, and it does not sting!', syl: ['man', 'ta'], how: 'MAN tuh', size: 3.3, alt: 6, sp: 12, up: .14, back: -.1, ride: true, col: '#4a5fc0' },
  { word: 'whale', name: 'baby blue whale', clue: 'The blue _ is the biggest animal in the world.', say: 60, fact: 'A blue whale is the biggest animal that has ever lived. This one is only a baby!', size: 6.7, alt: 12, sp: 10, up: 1.62, back: .3, ride: true, col: '#4f9fd6' },
  { word: 'clownfish', name: 'clownfish', clue: 'The _ is orange with white stripes.', say: 1500, fact: 'A clownfish lives in a sea anemone. The anemone stings other fish, but not the clownfish!', syl: ['clown', 'fish'], how: 'KLOWN fish', size: 1.3, alt: 1.5, sp: 0, up: 0, back: 0, ride: false, col: '#ff7a1f' },
  { word: 'jellyfish', name: 'jellyfish', clue: 'The see-through _ floats up and down.', say: 700, fact: 'A jellyfish has no brain, no heart and no bones!', syl: ['jell', 'y', 'fish'], how: 'JELL ee fish', size: 1.1, alt: 4, sp: 0, up: 0, back: 0, ride: false, col: '#ff9fe0' },
  { word: 'starfish', name: 'starfish', clue: 'Most kinds of _ have five arms.', say: 560, fact: 'If a starfish loses an arm, it can grow a new one!', syl: ['star', 'fish'], how: 'STAR fish', size: 1.7, alt: 0, sp: 0, up: 0, back: 0, ride: false, col: '#ff8a3f' },
  { word: 'narwhal', name: 'narwhal', clue: 'The _ has a long tusk, like a unicorn.', say: 480, fact: 'A narwhal\'s tusk is really a very long tooth!', syl: ['nar', 'whal'], how: 'NAR wul', size: 4.7, alt: 6, sp: 12, up: .68, back: -.1, ride: true, col: '#a9bcd6' },
  { word: 'seal', name: 'seal', clue: 'The grey _ claps its flippers.', say: 260, fact: 'A seal can sleep in the water. It bobs up and down like a bottle!', size: 3, alt: 3, sp: 11, up: .3, back: -.1, ride: true, col: '#d9cdbd' },
  { word: 'lobster', name: 'lobster', clue: 'The _ has two big claws.', say: 820, fact: 'A lobster can taste its food with its feet!', syl: ['lob', 'ster'], how: 'LOB ster', size: 2.4, alt: 0, sp: 0, up: 0, back: 0, ride: false, col: '#f0483a' }];
const SEANAMES = ['Bubbles', 'Splash', 'Pebble', 'Wave', 'Button', 'Squirt'];
PEOPLE.push(
  { who: 'Coral', at: [0, 604], isle: 10, roam: 4, plays: 'word', look: 'seahelper', lines: ['It is always raining outside our dome. Well, it is always wet.', 'I tried to post a letter down here. It was very soggy.', 'I know every fish by name. That one is Kevin. So is that one.'] },
  { who: 'Finn', at: [22, 609], isle: 10, roam: 8, plays: 'hide', look: 'seadiver', lines: ['I found a sock in the shipwreck. I am still looking for the other one.', 'Never try to eat a sandwich in a diving helmet. I have mayonnaise on my window.', 'Ships leave treasure behind. My sister leaves toast.'] },
  { who: 'Marina', at: [-19, 606], isle: 10, roam: 8, plays: 'trade', look: 'seakeeper', lines: ['A coral reef looks like a garden, but corals are really tiny animals!', 'I said hello to a crab. He waved both hands. So polite!', 'Please do not drop rubbish. The octopus is tired of tidying up.'] },
  { who: 'Queen Thalassa', at: [0, 588], isle: 10, roam: 6, plays: 'race', look: 'seaqueen', lines: ['I have been queen for three hundred years. My chair is very squashy now.', 'My crown is made of gold. My slippers are made of seaweed.', 'We had a bath in the palace once. Nobody could find it.'] });
QUESTS.push(
  { id: 'sea1', isle: 10, who: 'Marina', name: 'Save the reef', gem: 16, intro: 'I look after this reef, and I need help! A turtle is stuck in an old fishing net. There is rubbish all over the coral too, and the coral has lost its colour. Will you help me?',
    steps: [{ t: 'net', n: 1, d: 'Free the turtle', read: 'Swim to the turtle. It is stuck in a net! Solve the puzzle to undo the net. Be gentle, because the turtle is scared.' },
      { t: 'clean', n: 6, d: 'Pick up the rubbish', read: 'Bottles, bags and cans do not belong in the sea. Swim up to each bit of rubbish to pick it up. Look around the coral.' },
      { t: 'seapet', n: 1, d: 'Make friends with a sea creature', read: 'The reef is clean, and the animals are coming back! Swim up to one very slowly and say hello. If you can spell its name, it will be your friend.' }],
    end: 'Look, the coral is bright again! Tiny animals built all of this reef. It took them hundreds of years. Your new friend can follow you now. Finn needs help too. He is by the shipwreck.' },
  { id: 'sea2', isle: 10, who: 'Finn', name: 'The lost ship', gem: 18, intro: 'Ahoy! This ship sank a long time ago. I know there is treasure here, but it is too dark to see. I have a sonar machine. It finds things with sound, just like a dolphin does! Can you work it?',
    steps: [{ t: 'sonar', n: 3, d: 'Find three spots with the sonar', read: 'Swim to a flashing buoy. The sonar sends out a ping, and the ping bounces back. Find the right place on the grid!' },
      { t: 'schest', n: 1, d: 'Open the treasure chest', read: 'The pings all point to the back of the ship. Swim in through the hole in its side. The chest is in there!' }],
    end: 'You found it! Things from a wreck should go to a museum, so that everyone can see them. There are more treasures hidden in the sea. Can you find all eight? Coral has heard a strange noise. She is in the dome.' },
  { id: 'sea3', isle: 10, who: 'Coral', name: 'Song of the whale', gem: 20, intro: 'Shh! Can you hear that? It is a baby blue whale. It has lost its mum! If we copy its song, it will come to us. Then you can take it up to the surface. Are you good at listening?',
    steps: [{ t: 'song', n: 3, d: 'Copy the whale\'s song', read: 'Swim to the big singing shell. Listen to the notes and watch the shells light up. Then play the same tune!' },
      { t: 'whale', n: 1, d: 'Ride the whale to the surface', read: 'The whale has come to find you! Swim up to it and climb on. Then hold Up to go all the way up. Its mum is waiting at the top.' }],
    end: 'Did you see its mum? She was so happy! A whale is not a fish. It has to come up to breathe air, just like us. Blue whales call to each other from very far away. One call can travel for hundreds of miles!' },
  { id: 'sea4', isle: 10, who: 'Queen Thalassa', name: 'Wake the city', needs: 'sea1', gem: 40, intro: 'Welcome to Atlantis! My city has been asleep for a hundred years. The lights are out, and the great gate is shut. Four crystals can wake it up. You were kind to our turtle, so I trust you. Will you help us?',
    steps: [{ t: 'crystal', n: 4, d: 'Light the four crystals', read: 'Swim to the four crystals by the great gate. Solve the code to light each one. If you are playing with friends, you can do one each!' },
      { t: 'trench', n: 3, d: 'Light the lamps in the trench', read: 'The gate is open! Now swim north to the deep, dark trench. No sunlight gets down there. Light the three lamps, one by one.' },
      { t: 'squid', n: 1, d: 'Help the giant squid', read: 'Two huge eyes are looking at you! Do not be scared. The giant squid is very shy, and it has lost something. Go and find out what it is.' }],
    end: 'The whole city is awake! Look at all the lights. You are a hero of Atlantis. Now you can build a tank at home for your sea friends. Come back and see us soon!' });
STONES.push({ name: 'Sea Stone', c: '#2fc4c0', k: ['sonar', 'depth', 'food', 'shells'] }); OLD_STONES.push(['sonar', 'depth', 'crystal', 'tangle']);
SORTS.push(
  { s: 'science', q: 'Does it live in the sea?', a: 'In the sea', b: 'On land', A: ['🐙 octopus', '🐬 dolphin', '🦀 crab', '🐳 whale', 'starfish'], B: ['🐄 cow', '🐇 rabbit', '🦊 fox', '🐘 elephant', '🐓 hen'], f: 'Sea animals have fins, flippers or arms that help them to live in water.' },
  { s: 'science', q: 'Does it belong in the sea?', a: 'Yes', b: 'No, it is rubbish', A: ['🐟 fish', '🐚 shell', 'seaweed', 'coral', 'sand'], B: ['plastic bag', 'drink can', '🧦 sock', 'glass bottle', '🛞 tyre'], f: 'Animals can get stuck in rubbish, or eat it by mistake. Always take your rubbish home!' },
  { y: 4, s: 'science', q: 'Is it a fish or a mammal?', a: 'Fish', b: 'Mammal', A: ['shark', 'seahorse', 'clownfish', 'manta ray', 'tuna'], B: ['dolphin', 'seal', 'blue whale', 'narwhal', 'walrus'], f: 'Sea mammals breathe air and feed their babies milk. Fish breathe through gills.' },
  { y: 4, s: 'science', q: 'Does it have a backbone?', a: 'Backbone', b: 'No backbone', A: ['seal', 'turtle', 'cod', 'whale', 'penguin'], B: ['octopus', 'jellyfish', 'starfish', 'lobster', 'squid'], f: 'Animals with a backbone are called vertebrates. Animals without one are called invertebrates.' },
  { y: 6, s: 'science', q: 'Producer or consumer?', a: 'Producer', b: 'Consumer', A: ['seaweed', 'kelp', 'sea grass', 'plant plankton'], B: ['sea urchin', 'shrimp', 'seal', 'cod', 'shark'], f: 'Producers make their own food from sunlight. Consumers have to eat other living things.' },
  { y: 6, s: 'maths', q: 'Is it above or below sea level?', a: 'Above', b: 'Below', A: ['12 m', '0.5 m', '340 m', '7 m'], B: ['−3 m', '−40 m', '−0.5 m', '−200 m'], f: 'Sea level is 0. Anything under the sea has a negative height.' },
  { y: 8, s: 'science', q: 'Is it a sea reptile or a sea mammal?', a: 'Reptile', b: 'Mammal', A: ['leatherback turtle', 'marine iguana', 'sea snake', 'saltwater crocodile'], B: ['manatee', 'sea otter', 'porpoise', 'sea lion', 'orca'], f: 'Reptiles have scaly skin, and most of them lay eggs on land. Mammals have some hair and feed their young on milk. Even whales are born with a few hairs!' },
  { y: 8, s: 'science', q: 'Which zone of the ocean is it in?', a: 'Sunlight zone', b: 'Midnight zone', A: ['coral reef', 'kelp forest', '50 m deep', 'sea grass meadow'], B: ['1,800 m deep', 'black smoker vents', '3,000 m deep', 'no sunlight at all'], f: 'The sunlight zone goes down to about 200 m. The midnight zone starts at about 1,000 m, where no sunlight reaches.' },
  { y: 8, s: 'english', q: 'Does the word come from "water" or from "sea"?', a: 'Water', b: 'Sea', A: ['aquarium', 'hydrant', 'dehydrated', 'aqueduct'], B: ['submarine', 'maritime', 'mariner', 'marina'], f: '"Aqua" is Latin for water, and "hydro" comes from Greek. "Mare" is Latin for sea.' });
SEQS.push(
  { s: 'science', q: 'How does a turtle grow up? Start with the egg.', o: ['🥚 egg in the sand', 'egg hatches', 'baby runs to the sea', '🐢 big turtle'] },
  { s: 'maths', q: 'Which is deepest? Start at the top of the sea.', o: ['5 m', '20 m', '50 m', '100 m'], l: 1 },
  { y: 4, s: 'science', q: 'Who eats who? Start with the plant.', o: ['seaweed', 'sea urchin', 'fish', 'seal', 'shark'] },
  { y: 4, s: 'maths', q: 'Start with the shortest.', o: ['clownfish 10 cm', 'octopus 90 cm', 'dolphin 3 m', 'narwhal 5 m', 'blue whale 25 m'] },
  { y: 6, s: 'maths', q: 'Start at the bottom of the sea.', o: ['−650 m', '−65 m', '−6.5 m', '0 m', '6.5 m'] },
  { y: 6, s: 'science', q: 'How does the water go round? Start with the sun.', o: ['sun warms the sea', 'water evaporates', 'vapour cools', 'clouds form', 'rain falls'] },
  { y: 8, s: 'places', q: 'Start with the biggest ocean.', o: ['Pacific', 'Atlantic', 'Indian', 'Southern', 'Arctic'] },
  { y: 8, s: 'science', q: 'Start with the zone nearest the surface.', o: ['sunlight zone', 'twilight zone', 'midnight zone', 'abyss', 'trenches'] },
  { y: 8, s: 'maths', q: 'Start with the shallowest.', o: ['4 × 10² m', '1.2 × 10³ m', '3,800 m', '6 × 10³ m', '1.1 × 10⁴ m'] });
MATCHES.push(
  { s: 'science', q: 'What is special about it?', p: [['octopus', 'eight arms'], ['crab', 'two claws'], ['turtle', 'hard shell'], ['jellyfish', 'no bones'], ['narwhal', 'long tusk']], l: 1 },
  { y: 4, s: 'science', q: 'How does it stay safe?', p: [['octopus', 'squirts ink'], ['puffer fish', 'blows up like a ball'], ['hermit crab', 'hides in a shell'], ['clownfish', 'lives in stings'], ['sole', 'looks like sand']] },
  { y: 6, s: 'english', q: 'What does each word mean?', p: [['predator', 'hunts others'], ['prey', 'gets hunted'], ['habitat', 'where it lives'], ['nocturnal', 'awake at night'], ['extinct', 'died out']] },
  { y: 6, s: 'science', q: 'What does it do?', p: [['gills', 'take in oxygen'], ['fins', 'steer and balance'], ['blubber', 'keeps heat in'], ['blowhole', 'breathes air'], ['scales', 'protect skin']] },
  { y: 8, s: 'english', q: 'What does each word part mean?', p: [['aqua', 'water'], ['sub', 'under'], ['bio', 'life'], ['photo', 'light'], ['ology', 'study of']] },
  { y: 8, s: 'science', q: 'Match each word to its meaning.', p: [['symbiosis', 'living closely together'], ['plankton', 'tiny drifters'], ['bioluminescence', 'making light'], ['buoyancy', 'upward push'], ['salinity', 'how salty it is']] },
  { y: 8, s: 'places', q: 'Where in the world is it?', p: [['Great Barrier Reef', 'Australia'], ['Mariana Trench', 'Pacific Ocean'], ['Titanic wreck', 'Atlantic Ocean'], ['Suez Canal', 'Egypt'], ['Panama Canal', 'Central America']] });
TRUES.push(['An octopus has eight arms.', 1], ['A dolphin breathes air.', 1], ['Sea water is salty.', 1], ['A seahorse is a kind of horse.', 0], ['Coral is a kind of rock.', 0], ['A starfish has a backbone.', 0], ['A blue whale is bigger than any dinosaur we know.', 1],
  ['A dad seahorse carries the babies.', 1, 4], ['Seaweed needs sunlight to grow.', 1, 4], ['Sharks have hard bones like ours.', 0, 4], ['Most of the Earth is covered by water.', 1, 4],
  ['Sound travels faster in water than in air.', 1, 6], ['The Arctic is the biggest ocean.', 0, 6], ['Octopus blood is blue.', 1, 6], ['The sea gets warmer as you go deeper.', 0, 6],
  ['The Pacific Ocean covers more of the Earth than all the land put together.', 1, 8], ['The deepest part of the ocean is deeper than Mount Everest is tall.', 1, 8], ['Tides are caused mainly by the wind.', 0, 8], ['Water pressure gets lower as you dive deeper.', 0, 8], ['Ice floats because it is less dense than liquid water.', 1, 8], ['Fresh water makes up more than half of the water on Earth.', 0, 8], ['Some creatures at deep sea vents live without any sunlight.', 1, 8], ['Dolphins and bats both use echoes to find things.', 1, 8], ['A whale shark is a kind of whale.', 0, 8], ['An object floats if it is less dense than the water.', 1, 8]);
SIGNS.push('Why did the lobster blush? Because the sea weed!', 'What do you call a fish with no eye? A fsh!', 'Where do whales go to hear music? The orca-stra!', 'Why are fish so clever? Because they live in schools!', 'What did the sea say to the beach? Nothing. It just waved!', 'Why did the crab never share? Because he was shellfish!');
const SEARELICS = [
  { id: 'pearl', word: 'pearl', name: 'A shiny pearl', clue: 'The oyster has a round white _ in its shell.', fact: 'A tiny bit of something gets stuck inside an oyster. The oyster covers it with shiny layers, and it turns into a pearl!' },
  { id: 'shell', word: 'shell', name: 'A pink shell', clue: 'I found a pretty _ on the beach.', fact: 'Put a big shell to your ear and you hear a whoosh. It is not the sea! It is the sounds around you, bouncing about inside the shell.' },
  { id: 'bell', word: 'bell', name: 'A ship\'s bell', clue: 'Ring the _ when it is time for lunch.', fact: 'Many old ships had a bell with the ship\'s name on it. When divers find the bell, they know which ship they have found!' },
  { id: 'compass', word: 'compass', name: 'A brass compass', clue: 'The needle on a _ points to the north.', fact: 'A compass needle points to the north. Sailors used one to find their way when they could not see any land.' },
  { id: 'anchor', word: 'anchor', name: 'An iron anchor', clue: 'The ship dropped its _ to stay still.', fact: 'An anchor digs into the sea bed. It stops the ship from floating away while the sailors sleep.' },
  { id: 'coin', word: 'coin', name: 'Pieces of eight', clue: 'I put a silver _ in my money box.', fact: 'These big silver coins from Spain were called pieces of eight. Some people cut them into bits to make small change!' },
  { id: 'helmet', word: 'helmet', name: 'An old diving helmet', clue: 'Put a _ on your head to keep it safe.', fact: 'Long ago, divers wore heavy metal helmets. Air came down to them through a long pipe from the boat.' },
  { id: 'tooth', word: 'tooth', name: 'A megalodon tooth', clue: 'My wobbly _ fell out today.', fact: 'This tooth is bigger than your hand! It came from a megalodon, a giant shark. The last one died out more than 3 million years ago.' }];
const STALK = {
  arrive: ['Welcome to Atlantis!', 'You are at the bottom of the sea! Hold Up to swim up. Let go to sink slowly down. You can explore the coral reef, the kelp forest, a shipwreck and a sunken city. Look out for eight hidden treasures too!'],
  legend: ['Is Atlantis real?', 'Atlantis is a legend. That means it is a very old story. A Greek man called Plato wrote about it more than 2,300 years ago. Nobody has ever found it! But the sea creatures you meet here are all real.'],
  noAir: ['Time for some air!', 'Your air is running low. Do not worry! A big bubble picks you up and floats you gently back to the dome. Take a deep breath, and off you go again.'],
  netFree: ['The turtle is free!', 'The last knot comes undone, and the net falls away. The turtle swims round you in a big, happy circle. Then it bumps your hand with its nose. That means thank you!'],
  whaleHello: ['The whale heard you!', 'A huge shape comes out of the blue. It is the baby whale! It sings your tune right back to you. Then it lowers its tail, so that you can climb on.'],
  gateOpen: ['The great gate opens!', 'All four crystals are shining! The ground hums. Slowly, the huge doors swing open. One by one, the lights of Atlantis come on.'],
  squidHello: ['A giant squid!', 'It is as tall as a house, but it is hiding behind its own arms. "I have lost my glowing pearl," it whispers. "It is my night light. It is so dark without it. Can you help me find it?"'],
  squidDone: ['A happy squid', '"You found it!" The squid hugs its pearl with all ten arms. "Now I can sleep. Did you know that my eyes are as big as dinner plates? They help me to see in the dark. Thank you, little diver!"'],
  petYes: ['You have a new friend!', 'It wants to come with you! It will swim next to you in the sea. On land, it will float along in its own big bubble.'],
  tank: ['Your aquarium', 'All your sea friends can visit this tank. Make friends with more sea creatures, and they will come and swim in here too!'],
};

// ---------- more lands for the time machine: 11 the Romans, 12 the Vikings, 13 the castle. Space moves up to 14 ----------
// each land fills in its own ERA[n] (plain facts and small sums, no drawing). new_era.js does the joining up
const ERA = {}, eraN = n => !!ERA[n];
LANDS.splice(11, 0, { name: 'Roman Britain', crystal: '#e2574c' }, { name: 'Viking Village', crystal: '#5fb4e6' }, { name: 'The Castle', crystal: '#b79ce8' }); for (const q of QUESTS) if (q.land === 11) q.land = 14;
STONES.push(...['#e2574c', '#5fb4e6', '#b79ce8'].map(c => ({ name: 'Old Stone', c, k: ['order', 'count', 'share', 'match'] }))); OLD_STONES.push(...[0, 1, 2].map(() => ['order', 'machine', 'area', 'match']));
const eraFresh = () => Object.fromEntries(Object.values(ERA).map(E => [E.key, { seen: 0, told: 0, relics: {}, ...Object.fromEntries(Object.keys(E.save).map(k => [k, 0])) }]));
const eraClean = (o, s, num) => { for (const E of Object.values(ERA)) { const a = o[E.key] || {}, b = s[E.key]; b.seen = a.seen ? 1 : 0; b.told = a.told ? 1 : 0; for (const k in E.save) b[k] = Math.floor(num(a[k], 0, E.save[k])); for (const r of E.relics) if (a.relics?.[r.id]) b.relics[r.id] = 1; } };
// ---------- Roman Britain, about 1,900 years ago, near Hadrian's Wall. Land 11. The middle is at 300, 600 ----------
/* how high the ground is under the Wall: it climbs over the crags, just as the real one does */
const ROMG = x => { const a = Math.abs(x); return x < 0 ? a < 11 ? 1 : a < 13 ? 2 : a < 15 ? 3 : a < 20 ? 4 : 3 : a < 11 ? 1 : a < 13 ? 2 : a < 18 ? 3 : a < 19 ? 2 : a < 22 ? 1 : a < 23 ? 2 : 3; };
/* the race track is two straight sides with a half circle at each end. This is how far a place is from the wall down the middle */
const ROMT = { x: 0, z: 21.5, l: 10, r: 6, out: 9.5 }, ROMD = (x, z) => Math.hypot(Math.max(0, Math.abs(x - ROMT.x) - ROMT.l), z - ROMT.z);
ERA[11] = { key: 'rome', go: 'Roman Britain', hi: 'Welcome back to Roman Britain!', Y: ['Today', '500 years ago', '1,000 years ago', '1,500 years ago', '1,900 years ago'], news: 'New! The time machine can go to Roman Britain!', done: 'Champion of the track!', book: 'Roman Book', extra: 'Roman number maker',
  arrive: ['Welcome to Roman Britain!', 'You have gone back about 1,900 years. The Romans rule most of Britain, and Hadrian\'s Wall is nearly new. Climb it, march with the soldiers, wake up the baths and race a chariot. Look out for eight hidden treasures too!'],
  save: { road: 6, plan: 1, miles: 7, cart: 1, march: 1, shield: 99, fires: 7, turn: 16383, water: 1, mosaic: 2, chariot: 1, wins: 999, best: 9999, lit: 1 },
  pads: [[0, 21, 12]], safe: [[0, 6, 28], [-20, -10, 12], [20, -10, 12], [0, -15, 8], [0, -27, 7]], stone: [6, 1], sky: ['#4a9fe0', '#ffe9c0'], ground: '#62a848', under: '#8a6238', rock: '#8f9298', plinth: '#d8cdb4',
  height(x, z, h, d, sm) { const g = ROMG(x); if (d > 34.4 && z > -19) return 1; if (z <= -20 && z >= -23) return g; if (z > -20 && z < -15 && Math.abs(x) < 29) return Math.max(1, g - (z + 20)); if (z < -23 && Math.abs(x) < 4) return 1; if (z < -23) return Math.max(1, g - (-23 - z), d > 33 ? 1 : 1 + Math.floor(sm(x / 5 + 3, z / 5) * 2.6)); if (ROMD(x, z) < 12.5 || Math.abs(x) < 29 && z < 11) return 1; return d > 33 ? 1 : Math.min(h, 3); },
  paint(x, z, h, sm) { const q = sm(x, z), t = ROMD(x, z); if (Math.abs(x) < 2.5 && z > -25 && z < 11.5) return z > -14.5 && z < -5.5 ? q < .5 ? '#8f6b43' : '#836039' : q < .33 ? '#aaa294' : q < .66 ? '#9d9587' : '#b5ad9e'; if (t < 9.5) return x === 0 && z < 21 ? z % 2 ? '#fbf7ea' : '#4a3f46' : t < 1.4 ? '#c9a86a' : q < .5 ? '#e6c68e' : '#dfbd83'; if (Math.abs(z + 16) < 1.5 && Math.abs(x) < 23) return q < .5 ? '#c2b084' : '#b7a578'; if (x > 7 && x < 18 && z > -6 && z < 6) return (x + z) % 2 ? '#dccfae' : '#cbbd9a'; if (x > -21 && x < -11 && z > -5 && z < 3) return (x + z) % 2 ? '#efe6d2' : '#dfd3ba'; if (x > 17 && x < 21 && Math.abs(z) < 1.5) return '#cbbd9a'; if (Math.abs(x) < 1.6 && z < -24 && z > -30) return '#a58a5c'; if (z < -24) return sm(x / 4 + 7, z / 4) > .55 ? q < .5 ? '#96709e' : '#a27fae' : q < .5 ? '#7d9b4e' : '#74924a'; return ''; },
  trees: (x, z) => z < -24 ? Math.abs(x) < 5 ? -1 : .07 : ROMD(x, z) < 12.6 || z < 11.5 && Math.abs(x) < 30 ? -1 : .12, // less than nothing, so that there are no rocks there either
  tree: (B, h, pick, rnd) => { if (rnd() < .3) { B('#6b4a2a', .45, h, .45, 0, h / 2, 0); for (let i = 0; i < 4; i++) B(i % 2 ? '#2f7a45' : '#3a8a4c', 2.2 - i * .5, .7, 2.2 - i * .5, 0, h * .55 + i * .62, 0); return; } h += .4; const L = pick(['#4f9a3a', '#5fa93f', '#448a36']); B('#6b4a2a', .5, h, .5, 0, h / 2, 0); B('#6b4a2a', .9, .2, .2, .4, h * .72, 0); B(L, 2.6, 1.1, 2.4, 0, h + .1, 0); B(L, 1.7, .9, 1.7, .2, h + .9, .1); B('#74b84e', 1.2, .6, 1.2, -.9, h + .3, .5); },
  relics: [
    { id: 'coin', word: 'coin', name: 'A silver coin', clue: 'I can buy bread with this _.', fact: 'This silver coin is a denarius. It has the emperor\'s head on it. People as far away as Spain and Turkey could use the same kind of coin.', hint: 'Look among the market stalls.', at: [16, 4] },
    { id: 'letter', word: 'letter', name: 'A wooden letter', clue: 'My friend sent me a _.', fact: 'People here write in ink on thin bits of wood. A real one was found at a fort near the Wall. It asks a friend to come to a birthday party!', hint: 'Behind the soldiers\' tents.', at: [17, -13] },
    { id: 'helmet', word: 'helmet', name: 'A soldier\'s helmet', clue: 'Wear a _ to keep your head safe.', fact: 'The metal flaps keep a soldier\'s cheeks and neck safe. It is cold up here, so soldiers near the Wall wore socks too!', hint: 'Climb the tallest tower on the Wall.', at: [-18, -23, 10] },
    { id: 'lamp', word: 'lamp', name: 'An oil lamp', clue: 'Light the _, because it is dark.', fact: 'You pour in oil and light a wick, a bit like a candle. It is made of clay.', hint: 'On the flat roof of the villa.', at: [25, -8, 4] },
    { id: 'shoe', word: 'shoe', name: 'A leather shoe', clue: 'I lost one _, so I had to hop.', fact: 'Thousands of Roman shoes have been found at a fort near the Wall. Some of them are tiny, so we know that children lived there too.', hint: 'Walk along the water bridge, high in the air.', at: [-25, -13, 7] },
    { id: 'dice', word: 'dice', name: 'Some dice', clue: 'Roll the _ and move your counter.', fact: 'Romans loved dice and board games. Boards and counters have been found in forts along the Wall.', hint: 'Go through the gate, to the wild side of the Wall.', at: [9, -29] },
    { id: 'comb', word: 'comb', name: 'A wooden comb', clue: 'Use a _ to make your hair neat.', fact: 'Roman combs have been found near the Wall. Some of them still had nits in them!', hint: 'Somewhere behind the bath house.', at: [-23, 5] },
    { id: 'jug', word: 'jug', name: 'A jug of fish sauce', clue: 'Pour the milk from the _.', fact: 'Romans put a salty, smelly fish sauce on lots of their food. It came by ship in big clay jars.', hint: 'It fell off a ship! Sail to the rock in the sea.', at: [-46, 2, 1.1] }] };
ANIMALS.push(
  { word: 'boar', clue: 'The wild _ has two short tusks.', isle: 11, many: 2, say: 130, fact: 'A boar is a wild pig. The Twentieth Legion had a boar on its badge, and it helped to build Hadrian\'s Wall!' },
  { word: 'stag', clue: 'The _ has big antlers on his head.', isle: 11, many: 2, say: 240, fact: 'A stag is a male deer. His antlers fall off every year. Then he grows new ones!' },
  { word: 'goose', clue: 'The white _ said honk.', isle: 11, many: 4, say: 480, fact: 'An old story says that geese once saved Rome. Enemies came at night, but the geese honked and woke everybody up!' },
  { word: 'beaver', clue: 'The _ cuts down trees with its teeth.', isle: 11, many: 2, say: 330, fact: 'Lots of beavers lived in Britain in Roman times. They build dams out of sticks and mud.' },
  { word: 'ox', clue: 'A strong _ can pull a cart.', isle: 11, many: 2, say: 110, fact: 'Oxen pulled heavy carts for the Romans. We say one ox, but two oxen.' },
  { word: 'badger', clue: 'The _ has a black and white face.', isle: 11, many: 2, say: 280, fact: 'A badger sleeps all day in a home called a sett. At night it comes out to look for worms.' });
PEOPLE.push(
  { who: 'Rufus', at: [305, 595], isle: 11, roam: 6, plays: 'race', look: 'robuilder', lines: ['Roman roads are very straight. If I get lost, I only get lost in one direction.', 'My name means red hair. My mum took one look at me and that was that.', 'I once dropped a slab on my lunch. Now I like flat bread.'] },
  { who: 'Magnus', at: [307, 588], isle: 11, roam: 6, plays: 'hide', look: 'rochief', lines: ['My name means big. Do not laugh. I am still growing.', 'We came here from all over the empire. My best friend is from Syria. He did not know that rain could be this cold!', 'I shout so loudly that birds fall out of the trees. Then they get back in.'] },
  { who: 'Livia', at: [291, 604], isle: 11, roam: 6, plays: 'word', look: 'robather', lines: ['Romans go to the baths to get clean, play games and chat. Mostly to chat.', 'We rub oil on our skin and scrape it off again. Yes, really. It is called having a good scrape.', 'A soldier fell asleep in the hot room. He looked like a very happy tomato. What is a tomato? I have no idea.'] },
  { who: 'Felix', at: [306, 609], isle: 11, roam: 6, plays: 'race', look: 'roracer', lines: ['My name means lucky. I have only fallen off nine times this week.', 'My horses are called Flash and Biscuit. Biscuit is faster when there are biscuits.', 'A Roman race track is called a circus. I looked everywhere for the clowns.'] });
QUESTS.push(
  { id: 'rome1', isle: 11, who: 'Rufus', name: 'The straight road', gem: 16, intro: 'Oh dear. We are building a road to the big gate, but there is a muddy hole in the middle! A cart full of cabbages is on its way. Will you help me finish the road?',
    steps: [{ t: 'roplan', n: 1, d: 'Look at the road plan', read: 'Go to the plan table next to the road. Work out how a Roman road is made.' },
      { t: 'rolay', n: 6, d: 'Lay the road', read: 'Fetch a load from the right pile and carry it to the shining part of the road. Big stones go first. Then small stones. Flat slabs go on top.' },
      { t: 'romile', n: 3, d: 'Carve the milestones', read: 'Milestones stand by the road and tell you how far it is. They use Roman numerals. Carve the numbers on all three!' },
      { t: 'rocart', n: 1, d: 'Take the cabbages to the gate', read: 'Climb on the cabbage cart. Drive along the new road and under the big gate. Stay on the road, or the cabbages will bounce out!' }],
    end: 'Not one wobble! Our road is higher in the middle, so the rain runs off. Some roads in Britain still follow Roman ones today. Magnus wants to see you. He is by the tents.' },
  { id: 'rome2', isle: 11, who: 'Magnus', name: 'Shields up!', gem: 18, intro: 'Left, right, left, right! I have a brand new squad, and nobody to lead it. I need somebody clever and brave. It is only practice, but watch out. My cheeky friends are up on the Wall with a bucket of squashy plums!',
    steps: [{ t: 'rotab', n: 2, d: 'Read the wax tablets', read: 'My orders are on two wax tablets by the tents. Read them both. A good leader always reads the orders!' },
      { t: 'romarch', n: 5, d: 'Lead the march', read: 'Pick up the standard by the tents, and the soldiers will follow you. March to all five flags. When you see an arm go up on the Wall, tap "Shields!"' },
      { t: 'rofire', n: 3, d: 'Light the fires on the Wall', read: 'Go up the stone steps and run along the top of the Wall. Light the fire on each of the three towers.' }],
    end: 'What a leader! When all the shields go up, it is called the tortoise. The shields fit together like a shell. The Wall was begun in the year 122, because the Emperor Hadrian ordered it. It goes right across the country, from one side to the other. Now, my feet stink. Livia, by the bath house, has a problem with the water. Please help her!' },
  { id: 'rome3', isle: 11, who: 'Livia', name: 'The smelly soldiers', gem: 20, intro: 'Pooh! Can you smell that? That is forty soldiers who have not had a bath. The water comes along the water bridge, but it never gets to me. The stone channels are all pointing the wrong way. Can you turn them?',
    steps: [{ t: 'roturn', n: 1, d: 'Bring the water to the baths', read: 'Go to the stone channels behind the bath house. Turn each one until the water runs all the way from the tank to the baths.' },
      { t: 'romos', n: 2, d: 'Finish the mosaic', read: 'A mosaic is a picture made of tiny tiles. The one by the bath house door is only half done. Both sides must match!' },
      { t: 'robath', n: 3, d: 'Try all three pools', read: 'You must test the baths. Romans go in the warm pool first, then the hot pool, and last of all the cold one. Brrr!' }],
    end: 'Ahh! The soldiers smell like flowers. Well, like wet dogs. That is still better! Roman baths had warm floors, because hot air from a fire blew under them. Have you met Felix? He is by the race track, and he is looking for a driver.' },
  { id: 'rome4', isle: 11, who: 'Felix', name: 'The great chariot race', needs: 'rome1', gem: 40, intro: 'It is race day, and I have hurt my toe! Somebody has to drive my chariot. You will race against Celer. That is Latin for fast. And you will race against Dormio. That means I am asleep! Will you drive for me?',
    steps: [{ t: 'robuy', n: 2, d: 'Buy carrots for the horses', read: 'Flash and Biscuit are hungry. Go to the market and buy carrots with Roman coins.' },
      { t: 'rogate', n: 6, d: 'Practise with the chariot', read: 'Climb into the chariot on the race track. Drive through six flags all around the town. Push forward to go, and lean left or right to turn.' },
      { t: 'rorace', n: 1, d: 'Win the race', read: 'Drive over the black and white line to start. Go three times around the track. Tap "Giddy up!" when you need to go faster, and pick up carrots on the way!' }],
    end: 'You won! You won! In big Roman races, model dolphins tipped over to count the laps, just like ours. Nobody has found a race track near the Wall, but there was a real one in Colchester. Keep the chariot! Drive it anywhere, and try to beat your best time.' });
STONES[11] = { name: 'Legion Stone', c: '#e2574c', k: ['ronum', 'romos', 'rowater', 'romoney'] }; OLD_STONES[11] = ['roword', 'ronum', 'romoney', 'roroad'];
SORTS.push(
  { s: 'time', q: 'Did they have it in Roman Britain?', a: 'Roman Britain', b: 'Only today', A: ['🍞 bread', '🐎 horses', 'hot baths', 'coins', 'sandals'], B: ['📱 phone', '🚲 bicycle', '📺 TV', '🚂 train', 'zips'], f: 'The Romans had roads, baths, coins and shops. They had no electricity and no engines.' },
  { s: 'science', q: 'What is it made of?', a: 'Stone or clay', b: 'Metal', A: ['🧱 brick', 'roof tile', 'mosaic tile', 'milestone', 'clay jug'], B: ['🔔 bell', 'silver coin', 'iron nail', 'gold ring', 'helmet'], f: 'Romans made roof tiles from baked clay. They made helmets, nails and coins from metal.' },
  { y: 4, s: 'time', q: 'Could a Roman in Britain eat it?', a: 'Yes', b: 'No, not yet', A: ['🍞 bread', '🧀 cheese', '🥚 eggs', '🍎 apples', 'cabbage', 'oysters'], B: ['🥔 potatoes', '🍅 tomatoes', '🍫 chocolate', '🌽 sweetcorn', '🍌 bananas'], f: 'Potatoes, tomatoes, chocolate and sweetcorn come from the Americas. No Roman ever tasted them.' },
  { y: 4, s: 'maths', q: 'Is the Roman number more than 50?', a: 'More than 50', b: 'Less than 50', A: ['LX', 'LI', 'XC', 'LXX', 'C', 'LV'], B: ['XL', 'XLIX', 'XXX', 'XIX', 'XLV', 'IX'], f: 'L is 50. A smaller letter in front of it means take away, so XL is 40.' },
  { y: 6, s: 'english', q: 'Does the word come from the Latin for water, aqua?', a: 'From aqua', b: 'Not from aqua', A: ['aquarium', 'aqueduct', 'aquatic', 'aquamarine'], B: ['equal', 'quack', 'square', 'acrobat', 'aching'], f: 'Aqua is Latin for water. An aqueduct carries water, and aquatic animals live in it.' },
  { y: 8, s: 'maths', q: 'Is the Roman number written correctly?', a: 'Correct', b: 'Not correct', A: ['XCIX', 'CDXLIV', 'MCMXC', 'DCCC', 'XLIV'], B: ['IC', 'VX', 'XXXX', 'IIX', 'LL', 'VL'], f: 'Only I, X and C can go in front to take away, and only in front of the next two sizes up. So 99 is XCIX, not IC.' },
  { y: 8, s: 'time', q: 'Before or after the Romans invaded Britain in AD 43?', a: 'Before', b: 'After', A: ['Stonehenge is built', 'Julius Caesar visits Britain', 'the Great Pyramid is built', 'the Bronze Age'], B: ['Boudicca\'s revolt', 'Hadrian\'s Wall is begun', 'the Vikings raid Britain', 'Vesuvius buries Pompeii'], f: 'Julius Caesar came to Britain in 55 and 54 BC, but he did not stay. The Emperor Claudius sent the army that did, in AD 43.' });
SEQS.push(
  { s: 'time', q: 'How do you make a Roman road?', o: ['dig a trench', 'put in big stones', 'add small stones', 'lay flat slabs'] },
  { s: 'time', q: 'What happens at the baths?', o: ['take off your shoes', 'go in the warm room', 'go in the hot room', 'jump in cold water'], l: 1 },
  { y: 4, s: 'time', q: 'Start with the longest ago.', o: ['Stone Age', 'Bronze Age', 'Iron Age', 'Roman Britain', 'Vikings in Britain'] },
  { y: 4, s: 'maths', q: 'Start with the smallest Roman number.', o: ['IV', 'VI', 'IX', 'XI', 'XIX', 'XL'] },
  { y: 6, s: 'time', q: 'Start with the first.', o: ['Julius Caesar visits Britain', 'Claudius sends an army', 'Boudicca leads a revolt', 'Hadrian\'s Wall is begun', 'Roman rule in Britain ends'] },
  { y: 6, s: 'maths', q: 'Start with the smallest.', o: ['XLIX', 'LXVI', 'XCIV', 'CXII', 'CDX', 'DCX'] },
  { y: 8, s: 'maths', q: 'Start with the smallest.', o: ['XIV × V', 'XXV × III', 'IX × IX', 'CC ÷ II', 'XL × III'] },
  { y: 8, s: 'time', q: 'Start with the first.', o: ['Rome becomes a republic', 'Hannibal crosses the Alps', 'Julius Caesar is killed', 'Augustus is the first emperor', 'Hadrian is emperor'] });
MATCHES.push(
  { s: 'maths', q: 'What number is it?', p: [['I', '1'], ['V', '5'], ['X', '10'], ['XX', '20'], ['VI', '6']], l: 1 },
  { s: 'time', q: 'What was it for?', p: [['aqueduct', 'bringing water'], ['milestone', 'showing how far'], ['chariot', 'racing'], ['shield', 'keeping safe'], ['mosaic', 'a pretty floor']] },
  { y: 4, s: 'english', q: 'What does each word mean?', p: [['emperor', 'ruler of an empire'], ['legion', 'a big group of soldiers'], ['villa', 'a large country house'], ['centurion', 'a leader of about 80 men'], ['toga', 'a long cloth that men wore']] },
  { y: 6, s: 'english', q: 'Match the Latin word to its English family.', p: [['aqua (water)', 'aquarium'], ['portare (carry)', 'transport'], ['centum (hundred)', 'century'], ['audire (hear)', 'audience'], ['pes (foot)', 'pedestrian']] },
  { y: 8, s: 'english', q: 'What do these Latin words mean? We still use them in English.', p: [['etc. (et cetera)', 'and the rest'], ['e.g. (exempli gratia)', 'for example'], ['a.m. (ante meridiem)', 'before midday'], ['vice versa', 'the other way round'], ['i.e. (id est)', 'that is']] },
  { y: 8, s: 'maths', q: 'Match the Roman sum to its answer.', p: [['XII × XII', 'CXLIV'], ['D ÷ IV', 'CXXV'], ['XC − LI', 'XXXIX'], ['XXV × IV', 'C'], ['CD + XC', 'CDXC']] });
TRUES.push(['The Romans built long, straight roads.', 1], ['Romans went to the baths to get clean.', 1], ['Hadrian\'s Wall is made of chocolate.', 0], ['Roman soldiers carried shields.', 1], ['Romans drove cars to work.', 0], ['X means ten in Roman numerals.', 1],
  ['Hadrian was an emperor.', 1, 4], ['Hadrian\'s Wall is in the north of England.', 1, 4], ['The Romans had a sign for zero in their numerals.', 0, 4], ['All Roman soldiers came from Rome.', 0, 4], ['A mosaic is a picture made of small tiles.', 1, 4], ['Romans in Britain ate chips with tomato ketchup.', 0, 4],
  ['Work on Hadrian\'s Wall began in the year 122.', 1, 6], ['Boudicca was the queen of the Iceni.', 1, 6], ['Boudicca built Hadrian\'s Wall.', 0, 6], ['The word century comes from the Latin word for a hundred.', 1, 6], ['The Colosseum is in London.', 0, 6], ['Londinium was the Roman name for London.', 1, 6],
  ['Julius Caesar was the first Roman emperor.', 0, 8], ['In Roman numerals, MCMXCIX is 1999.', 1, 8], ['The Romans ruled part of Britain for more than 300 years.', 1, 8], ['Hadrian\'s Wall marks the border between England and Scotland today.', 0, 8], ['The Emperor Claudius sent an army to invade Britain in AD 43.', 1, 8], ['Hadrian became emperor after Trajan.', 1, 8], ['Place names that end in "chester" often come from the Latin word for a camp or fort.', 1, 8], ['The Romans ruled the whole of Scotland for 400 years.', 0, 8]);
SIGNS.push('Why did the Roman road cross the chicken? It would not go round!', 'What do you call a Roman with a cold? Julius Sneezer!', 'Why was algebra easy for the Romans? X was always ten!');
for (const f of FOES) if (f.word === 'slime') f.isle.push(11);
// ---------- The Viking village by the fjord. Land 12 of the time machine ----------
ERA[12] = (() => {
  /* the shape of the land. Local coordinates, north is -z. M is the snowy mountain, P the snow field where the giants stand, RUN the sledge run */
  const M = [-14, -20], P = [-21, -9], RUN = [[-14, -20], [-8, -15], [-14, -8], [-9, -1], [-8, 5]], D = (x, z, a) => Math.hypot(x - a[0], z - a[1]);
  const mid = x => -12 + 1.5 * Math.sin(x / 6), half = x => x < -2 ? 4 * (x + 5) / 3 : x < 22 ? 4 : 4 + (x - 22) * .3;
  const wet = (x, z) => x > -5 && Math.abs(z - mid(x)) < half(x) && !(x >= 9.5 && x <= 11.5 && z > -11.5) || x >= 13 && x <= 23 && z > -10 && z <= -3 && !(x === 13 && z === -3) && !(x === 23 && z === -3) || x >= 2 && x <= 4 && z < -10 && z > -17.5;
  /* how far along the sledge run a point is, and how far from it */
  const run = (x, z) => { let best = [99, 0], s = 0; for (let i = 1; i < RUN.length; i++) { const [a, b] = RUN[i - 1], [c, d] = RUN[i], l = Math.hypot(c - a, d - b), t = Math.max(0, Math.min(1, ((x - a) * (c - a) + (z - b) * (d - b)) / l / l)), q = Math.hypot(x - a - (c - a) * t, z - b - (d - b) * t); if (q < best[0]) best = [q, s + t * l]; s += l; } return best; };
  const pads = [[-17, 11, 6.5], [-2, 19, 6.8], [12, 0, 5], [20, 1, 6], [17, 8, 9.5], [8, 14, 4.5], [7, -4, 3], [2, -4, 3], [-10, 20, 4.5], [18, 21, 6.5], [-8, 6, 3.5]];
  const trail = [[-9, 5, -14, 2], [-14, 2, -19, -5]], onTrail = (x, z) => trail.some(([a, b, c, d]) => { const l = (c - a) ** 2 + (d - b) ** 2, t = Math.max(0, Math.min(1, ((x - a) * (c - a) + (z - b) * (d - b)) / l)); return Math.hypot(x - a - (c - a) * t, z - b - (d - b) * t) < 1.1; });
  const street = (x, z) => Math.abs(z - 1) < 1.3 && x > -8 && x < 25 || Math.abs(x) < 1.3 && z > 0 && z < 13 || z > 11 && z < 14 && x > -12 && x < 9 && Math.abs(z - 12.6) < 1.1 || x > 7.4 && x < 9.4 && z > 1 && z < 13;
  return { key: 'viking', go: 'The Vikings', hi: 'Welcome back to the Viking village!', Y: ['Today', '100 years ago', '500 years ago', '800 years ago', '1,000 years ago'], news: 'New! The time machine can go to a Viking village!', done: 'Viking hero!', book: 'Viking Book', extra: 'Write my name in runes',
    arrive: ['Welcome to the Viking village!', 'You have gone back about 1,000 years. This village is by a fjord, which is a deep arm of the sea. Build a longship and sail it, read secret runes and play with the grumpy snow giants. Can you climb the snowy mountain? Look for eight hidden treasures too!'],
    save: { parts: 15, sea: 1, posts: 7, runes: 7, heap: 31, fire: 1, feast: 1, race: 9999, laugh: 999, flags: 8 }, M, P, RUN, run, mid, half, pads, stone: [5, 9], sky: ['#3d8fd6', '#d9efff'], ground: '#6bab4c', under: '#6f6a63', rock: '#8d95a8', plinth: '#a9b0bd', safe: true,
    height(x, z, h, d, sm) { if (wet(x, z)) return 0; if (x >= 9.5 && x <= 11.5 && z < -6 && z > -11.5) return 1; const m = D(x, z, M), p = D(x, z, P), [q, s] = run(x, z); if (m < 2.6) return 13; if (p < 5.4) return 6; if (q < 1.7) return Math.max(1, Math.min(13, Math.round(13 - s * .5)));
      if (pads.some(a => Math.hypot(x - a[0], z - a[1]) < a[2]) || Math.hypot(x, z - 3) < 7 || x > -7 && x < 11 && z > -7 && z < 15 || x > -13 && x < 11 && z > 4 && z < 23) return 1; let k = Math.max(1 + Math.floor((1 - m / 17) * 12.6 + sm(x / 2, z / 2) * .8), 6 - Math.ceil(p - 5.4)); if (z < mid(x) && x > -6) k = Math.max(k, 4 + Math.floor(sm(x / 7 + 3, z / 7 + 2) * 3.6)); else if (d < 33) k = Math.max(k, 1 + Math.floor(sm(x / 8 + 5, z / 8 + 1) * 3.2)); return Math.max(1, k); },
    paint(x, z, h, sm) { const m = D(x, z, M), p = D(x, z, P), [q, s] = run(x, z); if (x >= 9.5 && x <= 11.5 && z < -5.5 && z > -11.5) return Math.abs(z) % 2 ? '#b37a3c' : '#a16b33'; if (z < -16 && z > -22 && Math.abs(x - 3) < 1.2) return '#8fd0f2'; if (q < 1.7 && s < 25) return q < .8 ? '#d5e9fa' : '#f4f9ff'; if (p < 7) return p < 5.4 ? '#f1f6fd' : '#e2ebf6'; if (m < 17 && h >= 6) return '#eef4fc'; if (m < 17 && h >= 4 && z < 0) return sm(x / 2, z / 2) < .5 ? '#a9b2c2' : '#dfe8f3'; if (onTrail(x, z) || street(x, z) && h === 1) return '#b99c6e'; if (Math.hypot(x - 18, z - 21) < 5) return Math.round(x) % 2 ? '#8a6a3c' : '#9c7a45'; if (z < mid(x) && x > -6) return h > 5 ? '#5b8f52' : '#64994f'; return ''; },
    tree(B, h, pick, rnd) { h += 1.7; if (rnd() < .3) { B('#e9e6de', .34, h, .34, 0, h / 2, 0); for (const y of [.5, 1.1, 1.8]) B('#3a3540', .36, .1, .2, 0, y, .09); const L = pick(['#7fc04c', '#94cc55', '#6bb047']); B(L, 1.7, 1.3, 1.7, 0, h + .2, 0); B(L, 1.1, .8, 1.1, .1, h + 1.2, 0); return; } const c = pick(['#2f6f4a', '#2a6343', '#387a50']), sn = rnd() < .35; B('#5f4530', .4, h * .6, .4, 0, h * .3, 0); for (let i = 0; i < 4; i++) B(c, 2.2 - i * .5, .7, 2.2 - i * .5, 0, .95 + i * .72, 0); B(c, .3, .5, .3, 0, 3.9, 0); if (sn) for (const i of [1, 2, 3]) B('#f2f7fd', 2 - i * .5, .1, 2 - i * .5, 0, 1.33 + i * .72, 0); },
    trees(x, z) { if (D(x, z, P) < 7.5 || D(x, z, M) < 8 || run(x, z)[0] < 3 || onTrail(x, z) || street(x, z) || z > -8 && z < 3.5 && x > -8 && x < 27 || Math.hypot(x - 3, z + 20) < 4 || Math.hypot(x - 15, z + 23) < 2.6 || Math.hypot(x - 28, z - 14) < 2.6 || Math.hypot(x + 24, z - 24) < 2.6) return 0; return z < mid(x) ? .13 : Math.hypot(x, z) > 24 ? .1 : .05; },
    relics: [
      { id: 'comb', word: 'comb', name: 'A bone comb', clue: 'Tidy your hair with a _ .', hint: 'Look behind a house with grass on its roof.', fact: 'Vikings loved to look neat. Lots of combs have been found, made from bone and deer antlers.', at: [-22, 15] },
      { id: 'helmet', word: 'helmet', name: 'A Viking helmet', clue: 'Wear a _ to keep your head safe.', hint: 'It is on a very high roof. You will need to climb!', fact: 'Look, no horns! Nobody has ever found a real Viking helmet with horns on it. People made that up much later.', at: [20, 8, 6] },
      { id: 'brooch', word: 'brooch', name: 'A silver brooch', clue: 'She pinned her cloak with a shiny _ .', hint: 'Water is falling in front of it. Can you swim?', fact: 'A brooch is a big pin. Vikings did not have zips, so brooches held their clothes together.', at: [3, -16.6, .7] },
      { id: 'coin', word: 'coin', name: 'A silver coin', clue: 'A _ is round and made of metal.', hint: 'Look in the woods, high above the fjord.', fact: 'This coin came all the way from the Middle East. Coins like it have been found in Viking treasure in Britain. Vikings traded a very long way!', at: [22, -24] },
      { id: 'skate', word: 'skate', name: 'An ice skate', clue: 'You can _ on the ice.', hint: 'Somebody left it in the snow.', fact: 'Vikings made ice skates out of animal bones. They pushed themselves along with a stick.', at: [-25, -12] },
      { id: 'hammer', word: 'hammer', name: 'A lucky hammer', clue: 'Hit the nail with a _ .', hint: 'It is on the very top of the mountain.', fact: 'People wore a tiny hammer like this for luck. In Viking stories, Thor made the thunder with his hammer. Thursday means Thor\'s day!', at: [-15, -18] },
      { id: 'amber', word: 'amber', name: 'A lump of amber', clue: 'The golden stone is called _ .', hint: 'It is floating in a box, far out at sea. Take your ship!', fact: 'Amber is not really a stone. It is sticky juice from trees that went hard millions of years ago. Vikings made beads from it.', at: [-30, 38, .55] },
      { id: 'king', word: 'king', name: 'A king from a game', clue: 'The _ wears a crown.', hint: 'Somebody was playing a game in the biggest house.', fact: 'This little king is from a Viking board game. One side helped the king to run away. The other side tried to catch him!', at: [22, 6] }] };
})();
ANIMALS.push(
  { word: 'goat', clue: 'The _ is eating the grass on the roof!', isle: 12, many: 4, say: 420, fact: 'Goats are great climbers. In Norway, goats have been put on grass roofs to keep the grass short!' },
  { word: 'raven', clue: 'A _ is a big black bird.', isle: 12, many: 3, say: 300, fact: 'Ravens are very clever. In Viking stories, the god Odin had two ravens who flew round the world and told him all the news.', syl: ['ra', 'ven'], how: 'RAY ven' },
  { word: 'puffin', clue: 'The _ has a bright orange beak.', isle: 12, many: 4, say: 190, fact: 'A puffin can hold lots of little fish in its beak at the same time. It uses its wings to swim!', syl: ['puff', 'in'], how: 'PUFF in' },
  { word: 'reindeer', clue: 'A _ has big antlers on its head.', isle: 12, many: 2, say: 240, fact: 'Mum reindeer grow antlers too. Most other kinds of deer only have them on the dads.', syl: ['rein', 'deer'], how: 'RAIN deer' },
  { word: 'walrus', clue: 'The _ has two long white tusks.', isle: 12, many: 2, say: 90, fact: 'A walrus can use its tusks to pull itself out of the sea and up on to the ice.', syl: ['wal', 'rus'], how: 'WALL russ' },
  { word: 'pony', clue: 'The little _ has a very long fringe.', isle: 12, many: 3, say: 460, fact: 'Vikings took small, strong horses to Iceland in their ships. Horses that come from them still live there today!' });
PEOPLE.push(
  { who: 'Astrid', at: [598, 298], isle: 12, roam: 5, plays: 'word', look: 'vibuilder', lines: ['I made a ship back to front once. It was very good at going home.', 'Horns on a helmet? I have never seen one! You would get stuck in the door.', 'A longship is long, thin and light. It can even go up a shallow river.'] },
  { who: 'Bjorn', at: [613, 300], isle: 12, roam: 5, plays: 'trade', look: 'vitrader', lines: ['When Astrid\'s ship is ready, I know just where to sail it!', 'I once swapped a sock for a cheese. Now I have one cold foot and a full tummy.', 'Some Vikings went on raids. That was very frightening for the people who lived there. I would much rather swap things and make friends.'] },
  { who: 'Runa', at: [592, 316], isle: 12, roam: 5, plays: 'hide', look: 'virunes', lines: ['Runes have lots of straight lines. Curves are hard to carve in wood!', 'I carved "Keep off the roof" for the goat. The goat cannot read.', 'I spelled my friend\'s name wrong on a stone. It took me six weeks to say sorry.'] },
  { who: 'Chief Harald', at: [606, 306], isle: 12, roam: 4, plays: 'race', look: 'vichief', lines: ['My longhouse is one big room. We cook, eat, sleep and sing in it. The pig snores the loudest.', 'I wash every Saturday. In our language, Saturday is called washing day!', 'I told a story last winter. It was so long that I had to eat breakfast in the middle.'] });
QUESTS.push(
  { id: 'viking1', isle: 12, who: 'Astrid', name: 'The unfinished ship', gem: 16, intro: 'I am building a longship, but it has no mast, no sail and no shields. It does not even have a dragon! My helpers put the parts down and forgot where. Will you help me to finish it?',
    steps: [{ t: 'viplan', n: 1, d: 'Measure the planks', read: 'Go to my workbench by the ship. A longship is made from planks that sit on top of each other. Measure them, so that the water stays out!' },
      { t: 'vipart', n: 4, d: 'Fetch the parts and fit them', read: 'Follow the arrow to a missing part. Pick it up and carry it to the ship. Then fit it on. There are four parts to find: the mast, the sail, the shields and the dragon head.' },
      { t: 'vilaunch', n: 1, d: 'Push the ship into the water', read: 'Stand behind the ship and tap Push. It is on round logs, so it will roll. Tap again and again!' }],
    end: 'She floats! Ships like this really were made with planks that overlap, held by iron nails. Now the ship is yours. You can sail it any time you like. Go and see Bjorn by the water. He needs a brave sailor!' },
  { id: 'viking2', isle: 12, who: 'Bjorn', name: 'The trading trip', needs: 'viking1', gem: 18, intro: 'Now we have a ship, we can go trading! Vikings came from the lands we call Denmark, Norway and Sweden. We sail a very long way to swap things. Three trading posts are waiting for us, out at sea. Will you be the captain?',
    steps: [{ t: 'vicourse', n: 1, d: 'Learn to use the compass', read: 'Look at the sea map next to me. This compass fell out of your time machine! We do not have them. We look at the sun, the stars and the birds.' },
      { t: 'vipost', n: 3, d: 'Sail to the trading posts', read: 'Get in your ship and sail down the fjord to the open sea. Then go round the island to find the three flags. The compass at the top shows you the way. Mind the rocks!' },
      { t: 'vihome', n: 1, d: 'Sail home to the harbour', read: 'Your ship is full of good things. Sail back up the fjord to the harbour!' }],
    end: 'Furs for silver, honey for beads! What a clever captain you are. Vikings really did trade as far away as Baghdad. If you want to race round the island, tap the sea map. Now go and see Runa. She is by the story fire.' },
  { id: 'viking3', isle: 12, who: 'Runa', name: 'The secret runes', gem: 20, intro: 'I carve runes. They are the letters that Vikings used. Three old stones are hidden here, and each one has a secret word. I lost my key, so nobody can read them. Will you find out what they say?',
    steps: [{ t: 'virune', n: 3, d: 'Read the rune stones', read: 'Follow the arrow to a tall stone with runes on it. Use the key to change each rune into a letter.' },
      { t: 'viname', n: 1, d: 'Carve your name in runes', read: 'The big stone next to my story fire is empty. It is for you! Carve your own name on it.' },
      { t: 'visaga', n: 1, d: 'Listen to a saga', read: 'Sit by the story fire. A saga is a long story. Listen well, and then put it in order.' }],
    end: 'Now you can read runes, and you know a saga too! For a long time, Vikings did not write their stories down. They learned them by heart. Chief Harald has a big problem with something cold. You will find him by the biggest longhouse.' },
  { id: 'viking4', isle: 12, who: 'Chief Harald', name: 'The grumpy snow giants', needs: 'viking1', gem: 40, intro: 'We want to have a feast, but five snow giants are on our mountain, and they are so grumpy! They will not let us light the beacon. I think that nobody has ever played with them. Are you any good at throwing snowballs?',
    steps: [{ t: 'vigiant', n: 5, d: 'Make the snow giants laugh', read: 'Climb up to the snow field. Turn to face a giant and tap Throw. When a giant hides behind its mittens, wait! Three good hits will make it giggle and fall into a heap. Friends can help you too!' },
      { t: 'vibeacon', n: 1, d: 'Light the beacon at the top', read: 'The way is clear! Climb to the very top of the mountain and light the big fire. Then everybody will know that the feast is ready.' },
      { t: 'visled', n: 1, d: 'Slide down on the sledge', read: 'There is a sledge at the top of the mountain. Get on and hold tight! Steer through the flags, all the way down to the village.' },
      { t: 'vifeast', n: 1, d: 'Join the feast', read: 'The feast is in the biggest longhouse. Go in through the door and find your place at the table!' }],
    end: 'What a feast! You are a real Viking hero. The snow giants are only from a story, but snowball fights are very real. The giants will grow back, and they would love to play again. Come and see us soon!' });
STONES[12] = { name: 'Rune Stone', c: '#5fb4e6', k: ['virune', 'vishield', 'vinav', 'vitrade'] }; OLD_STONES[12] = ['virune', 'vinav', 'vishield', 'viplan'];
SORTS.push(
  { s: 'time', q: 'Did Vikings have it?', a: 'Vikings had it', b: 'Only today', A: ['⛵ sailing ship', '🧀 cheese', '🍯 honey', 'wool cloak', 'bone comb'], B: ['📱 phone', '🚂 train', '🥤 plastic cup', '💡 light bulb', '🚁 helicopter'], f: 'Vikings made nearly everything by hand. They used wood, wool, bone and iron.' },
  { s: 'places', q: 'Where would you find it?', a: 'On a longship', b: 'On a farm', A: ['big sail', 'oars', 'mast', 'dragon head'], B: ['🐑 sheep', '🐖 pig', 'field of oats', 'hay'], f: 'Most Vikings were farmers. They only went to sea for some of the year.' },
  { y: 4, s: 'time', q: 'Could Vikings eat it 1,000 years ago?', a: 'Yes', b: 'No, not yet', A: ['🐟 fish', '🍞 bread', '🍎 apples', '🍯 honey', '🧅 onions'], B: ['🍟 chips', '🍅 tomatoes', '🍫 chocolate', '🌽 sweetcorn', '🥔 potatoes'], f: 'Potatoes, tomatoes, sweetcorn and cocoa all came from the Americas, about 500 years after this village.' },
  { y: 4, s: 'places', q: 'Who gave the town its name?', a: 'Vikings', b: 'Roman fort', A: ['Whitby', 'Grimsby', 'Derby', 'Scunthorpe'], B: ['Manchester', 'Lancaster', 'Gloucester', 'Winchester'], f: 'Names that end in "by" or "thorpe" often come from the Vikings. "Chester", "caster" and "cester" come from the Latin word for a camp.' },
  { y: 6, s: 'english', q: 'Did we get the word from Old Norse or from French?', a: 'Old Norse', b: 'French', A: ['egg', 'sky', 'knife', 'window', 'husband'], B: ['beef', 'palace', 'castle', 'parliament', 'mutton'], f: 'Old Norse was the language of the Vikings. "Window" comes from their words for "wind eye"!' },
  { y: 8, s: 'maths', q: 'Which way does the bearing point?', a: 'Between north and east', b: 'Between south and west', A: ['012°', '045°', '078°', '089°'], B: ['190°', '225°', '260°', '181°'], f: 'North is 000°, east is 090°, south is 180° and west is 270°. Bearings always go clockwise from north.' },
  { y: 8, s: 'time', q: 'Was it before or after the year 1000?', a: 'Before 1000', b: 'After 1000', A: ['Lindisfarne is raided', 'Vikings take York', 'Alfred wins at Edington', 'Vikings settle in Iceland'], B: ['Cnut is king of England', 'Battle of Stamford Bridge', 'Domesday Book', 'Magna Carta'], f: 'The raid on Lindisfarne was in 793. The Battle of Stamford Bridge was in 1066, and many people call it the end of the Viking Age.' },
  { y: 8, s: 'english', q: 'Is it a kenning or a simile?', a: 'Kenning', b: 'Simile', A: ['whale road', 'wave horse', 'sky candle', 'bone house'], B: ['as cold as ice', 'like a hungry wolf', 'as strong as an ox', 'roared like thunder'], f: 'A simile uses "like" or "as". A kenning is a kind of riddle made of two words that stand for something else.' });
SEQS.push(
  { s: 'time', q: 'How do you build a longship?', o: ['🌳 cut down a tree', '🪵 split it into planks', '🔨 nail the planks', '⛵ put up the sail'] },
  { s: 'science', q: 'How do you make a woolly sail?', o: ['🐑 cut the wool', 'spin the thread', 'weave the cloth', '⛵ sew the sail'], l: 1 },
  { y: 4, s: 'time', q: 'What happened first in Britain?', o: ['Romans rule Britain', 'Anglo-Saxons settle', 'Vikings begin to raid', 'Normans build castles'] },
  { y: 4, s: 'places', q: 'Turn clockwise. Start at north.', o: ['north', 'north-east', 'east', 'south-east', 'south'] },
  { y: 6, s: 'time', q: 'Start with the longest ago.', o: ['Lindisfarne is raided', 'Vikings take York', 'Alfred wins at Edington', 'Cnut is king of England', 'Battle of Hastings'] },
  { y: 6, s: 'maths', q: 'Start with the lightest piece of silver.', o: ['0.09 kg', '0.1 kg', '125 g', '0.2 kg', '1,020 g'] },
  { y: 8, s: 'time', q: 'What happened in 1066? Start with the first.', o: ['Harold is crowned', 'Battle of Fulford', 'Battle of Stamford Bridge', 'William lands', 'Battle of Hastings'] },
  { y: 8, s: 'maths', q: 'How much silver? Start with the smallest.', o: ['3/8 of 24 g', '40% of 25 g', '2/3 of 18 g', '125% of 12 g', '4² g'] },
  { y: 8, s: 'places', q: 'Leif Erikson sailed west. Start in the east.', o: ['Norway', 'Iceland', 'Greenland', 'Newfoundland'] });
MATCHES.push(
  { s: 'time', q: 'Who does which job?', p: [['smith', 'makes iron nails'], ['farmer', 'grows food'], ['weaver', 'makes cloth'], ['trader', 'swaps things'], ['shipbuilder', 'makes boats']], l: 1 },
  { y: 4, s: 'english', q: 'Who is each day named after?', p: [['Tuesday', 'Tiw'], ['Wednesday', 'Woden'], ['Thursday', 'Thor'], ['Friday', 'Frigg'], ['Saturday', 'Saturn']] },
  { y: 4, s: 'english', q: 'What does each Viking word mean?', p: [['fjord', 'a deep arm of the sea'], ['longhouse', 'one big family room'], ['runes', 'carved letters'], ['saga', 'a long story'], ['longship', 'a thin, fast boat']] },
  { y: 6, s: 'english', q: 'What does each kenning mean?', p: [['whale road', 'the sea'], ['wave horse', 'a ship'], ['sky candle', 'the sun'], ['bone house', 'the body'], ['bones of the earth', 'rocks']] },
  { y: 6, s: 'places', q: 'What did the word mean to the Vikings?', p: [['by', 'farm or village'], ['beck', 'stream'], ['fell', 'hill or mountain'], ['thwaite', 'clearing'], ['ness', 'land that sticks out']] },
  { y: 8, s: 'time', q: 'Who was it?', p: [['Leif Erikson', 'sailed to North America'], ['Cnut', 'king of England and Denmark'], ['Alfred the Great', 'king of Wessex'], ['Harald Hardrada', 'lost at Stamford Bridge'], ['Eric Bloodaxe', 'last Viking king of York']] },
  { y: 8, s: 'places', q: 'Vikings went to all of these. Where are they today?', p: [['L\'Anse aux Meadows', 'Canada'], ['Normandy', 'France'], ['Dublin', 'Ireland'], ['Constantinople', 'Turkey'], ['Lindisfarne', 'England']] });
TRUES.push(['Vikings had ships with sails.', 1], ['A longhouse is a kind of boat.', 0], ['Runes are letters.', 1], ['Vikings had phones.', 0], ['A fjord is full of sea water.', 1], ['Real Viking helmets had horns on them.', 0],
  ['Thursday is named after Thor.', 1, 4], ['Most Vikings were farmers.', 1, 4], ['Viking sails were often made of wool.', 1, 4], ['Vikings never washed.', 0, 4], ['Vikings came from Denmark, Norway and Sweden.', 1, 4], ['The Vikings lived before the Romans came to Britain.', 0, 4],
  ['York was once a Viking city called Jorvik.', 1, 6], ['Towns with names that end in "by" are often on old Viking farms or villages.', 1, 6], ['The word "egg" came to us from the Vikings.', 1, 6], ['Vikings found their way with magnetic compasses.', 0, 6], ['Vikings lived in Greenland for hundreds of years.', 1, 6], ['Vikings only went raiding and never traded.', 0, 6],
  ['Leif Erikson reached North America about 500 years before Columbus crossed the Atlantic.', 1, 8], ['Normandy is named after the Northmen, or Vikings, who settled there.', 1, 8], ['The Viking alphabet used in about the year 1000 had 26 runes.', 0, 8], ['King Cnut ruled England, Denmark and Norway.', 1, 8], ['A bearing of 270° points east.', 0, 8], ['"Whale road" is a simile.', 0, 8], ['King Alfred gave the Vikings the whole of Wessex.', 0, 8], ['The Danelaw was the part of England under Viking law.', 1, 8]);
SIGNS.push('How do Vikings send secret messages? By Norse code!', 'Why did the longship go to school? To learn its A, B, Sea!', 'What do you call a goat on a roof? Nothing. It never comes down anyway!', 'What do snow giants eat for breakfast? Snowflakes!');
// ---------- The Castle: an English castle about 700 years ago. Land 13 ----------
ERA[13] = { key: 'castle', go: 'The castle', hi: 'Welcome back to the castle!', Y: ['Today', '200 years ago', '400 years ago', '600 years ago', '700 years ago!'], news: 'New! The time machine can go to a real castle!', done: 'Castle hero!', book: 'Castle Book', extra: 'Change my shield',
  arrive: ['Welcome to the castle!', 'You have gone back about 700 years. Climb the towers, fire a catapult, ride in a tournament and find a secret passage. Look out for eight hidden treasures too!'],
  save: { arms: 99999, clue: 7, gate: 1, flag: 1, cab: 99, ring: 24, torch: 15, doors: 7, open: 1, crown: 1, knight: 1 },
  sky: ['#4fa3e0', '#e6f1ff'], ground: '#63a848', under: '#7c5a38', rock: '#9a978f', plinth: '#a9a59a', safe: true, stone: [9, 5],
  height: (x, z, h, d, sm) => { const X = Math.abs(x); if (X < 21 && z < -30) return 0; if (X < 21 && z < -3) { if (X < 17 && z > -31 && z < -8 || X > 12 && X < 18 && (z < -26 || z > -13 && z < -7) || X < 5 && z === -8) return 1; return 0; }
    const m = Math.hypot(x - 29, z + 11); if (m < 7.6) return m < 2.3 ? 6 : Math.max(1, Math.round(8.3 - m)); if (x < -20 && x > -34 && z < 18 && z > -23 || Math.hypot(Math.max(0, X - 15), z - 21) < 9.4 || Math.hypot(x, z) < 12 || X < 21 && z < 14 || m < 9.5 || Math.hypot(x - 26, z - 5) < 6.5 || d > 33) return 1; return Math.min(h, 1 + Math.floor(sm(x / 5 + 9, z / 5) * 2.4)); },
  paint: (x, z) => { const X = Math.abs(x), C = '#bdb4a3'; if (X < 17 && z < -8 && z > -31) return (x * 7 + z * 13 & 3) ? '#cfc6b4' : C; const s = Math.hypot(Math.max(0, X - 15), z - 21); if (Math.abs(s - 5) < 2.4) return '#d9c08a'; if (s < 2.7) return '#7cc05c'; if (X < 1.6 && z > -4 && z < 17 || z > 9.4 && z < 11.6 && x > -27 && x < 26) return '#c2ab82'; const q = Math.hypot(x + 27, z - 14); if (x < -20 && z < 13 && X < 34 && q > 3 && q < 31 && Math.abs(x + 27) < 6.5) { const r = Math.round(q); return r % 5 ? '#7fc05a' : r % 10 ? '#a9d98a' : '#f0efd2'; } return ''; },
  trees: (x, z) => { const X = Math.abs(x); return X < 22 && z < 13 || X < 9 && z < 14 || x < -19 && z < 19 || Math.hypot(Math.max(0, X - 15), z - 21) < 10.5 || Math.hypot(x - 29, z + 11) < 9 || Math.hypot(x - 26, z - 5) < 8 ? 0 : .16; },
  tree: (B, h, pick, rnd) => { B('#6b4a2e', .5, h, .5, 0, h / 2, 0); const a = pick(['#4f9a3a', '#3f8a34', '#6aa83c']); B(a, 2.1, 1.1, 2.1, 0, h + .3, 0); B(a, 1.5, .8, 1.5, .1, h + 1.2, 0); B(a, 1.1, .8, 1.1, -.7, h - .1, .5); if (rnd() < .4) for (const [x, y, z] of [[.9, .2, .7], [-.6, .5, 1], [.5, .7, -1], [-1, .1, -.5]]) B('#e23d4b', .22, .22, .22, x, h + y, z); },
  pads: [...[-16, -11, -6, -1, 4, 9, 14, 17].map(x => [x, 21, 8.4]), ...[14, 8, 2, -4, -10, -15].map(z => [-27, z, 6.3]), [26, 5, 5.5], ...[-12, -6, 0, 6, 12].flatMap(x => [-25, -20, -14].map(z => [x, z, 5]))],
  relics: [
    { id: 'helmet', word: 'helmet', name: 'A steel helmet', clue: 'A knight wore a _ to keep his head safe.', fact: 'A full suit of armour weighed about 25 kilograms. That is as heavy as a child! But a knight could still run and jump in it.', hint: 'Look behind the stables, inside the castle.', at: [12, -17] },
    { id: 'glove', word: 'glove', name: 'A falconer\'s glove', clue: 'The falcon sits on a thick leather _.', fact: 'Rich people hunted with falcons. A thick glove kept the sharp claws away from their skin.', hint: 'Look at the far end of the catapult field.', at: [-30, -19] },
    { id: 'chess', word: 'chess', name: 'A chess piece', clue: 'You can play _ on a board with 64 squares.', fact: 'People played chess in castles. The game began in India about 1,500 years ago.', hint: 'Somebody left it in the great hall.', at: [-12, -22] },
    { id: 'candle', word: 'candle', name: 'A candle', clue: 'She lit a _ when it got dark.', fact: 'Cheap candles were made from animal fat, and they smelled bad! Candles made from beeswax cost much more.', hint: 'Climb up the old wooden tower on the hill.', at: [29, -11, 10] },
    { id: 'lute', word: 'lute', name: 'A lute', clue: 'He played a tune on the _.', fact: 'A lute looks like a small guitar with a round back. After a feast, people sang and danced to music.', hint: 'It is at the very top of the castle. Keep climbing!', at: [-2, -28, 18] },
    { id: 'seal', word: 'seal', name: 'A wax seal', clue: 'He pressed a _ into the warm wax.', fact: 'People closed a letter with warm wax and pressed a seal into it. The picture showed who had sent it.', hint: 'Climb the corner tower by the sea, behind the great hall.', at: [-15, -29, 11] },
    { id: 'shoe', word: 'shoe', name: 'A pointy shoe', clue: 'One long pointy _ is missing.', fact: 'Long pointy shoes were once the fashion. Some toes were so long that people stuffed them with moss to keep their shape!', hint: 'Look near the big tents.', at: [25, 13] },
    { id: 'goblet', word: 'goblet', name: 'A silver goblet', clue: 'The king drank from a silver _.', fact: 'A goblet is a cup with a tall foot. At a feast, two people often shared one cup.', hint: 'It is on top of a round gate tower. You will need a friend with wings.', at: [3, -9, 12] }] };
ANIMALS.push(
  { word: 'swan', clue: 'The white _ has a very long neck.', isle: 13, many: 3, say: 340, fact: 'A baby swan is called a cygnet. It sometimes rides on its mum\'s back!' },
  { word: 'bull', clue: 'The big _ has two horns.', isle: 13, many: 3, say: 110, fact: 'A bull is a father cow. People say that bulls hate red, but they can hardly see the colour red at all!' },
  { word: 'otter', clue: 'The _ swims in the river and eats fish.', isle: 13, many: 3, say: 520, fact: 'Otters have thick fur to keep them warm in the water. Their home is called a holt.', syl: ['ott', 'er'], how: 'OTT er' },
  { word: 'peacock', clue: 'The _ shows off his long blue and green tail.', isle: 13, many: 3, say: 900, fact: 'Only the boys have the long tail. A girl is called a peahen.', syl: ['pea', 'cock'], how: 'PEE cock' },
  { word: 'hedgehog', clue: 'The _ rolls up into a spiky ball.', isle: 13, many: 4, say: 620, fact: 'A hedgehog has about 5,000 spines on its back.', syl: ['hedge', 'hog'], how: 'HEJ hog' },
  { word: 'falcon', clue: 'The _ is a very fast hunting bird.', isle: 13, many: 3, say: 1300, fact: 'The peregrine falcon is the fastest bird in the world when it dives.' });
PEOPLE.push(
  { who: 'Rowan', at: [605, 598], isle: 13, roam: 5, plays: 'word', look: 'caherald', lines: ['I am a herald. I know every coat of arms, and I shout a lot. SORRY! I mean, sorry.', 'I once painted a lion on a shield. Everyone said it was a lovely turnip.', 'My trumpet has a mouse in it. We take turns.'] },
  { who: 'Wat', at: [580, 616], isle: 13, roam: 5, plays: 'hide', look: 'cawat', lines: ['Never stand in front of a catapult. Never stand behind it, either. Stand near the lunch.', 'I throw cabbages because nobody wants to eat them.', 'My mum says I have a good aim. My sister does not agree. She was wearing a pie.'] },
  { who: 'Maud', at: [610, 611], isle: 13, roam: 6, plays: 'race', look: 'camaud', lines: ['I run the tournament. My horse is called Biscuit. He eats biscuits. It is not a clever name.', 'A knight starts as a page, and then becomes a squire. I started as a pudding cook.', 'The straw knight has won 40 times. He is very quiet about it.'] },
  { who: 'Avice', at: [605, 583], isle: 13, roam: 5, plays: 'trade', look: 'caavice', lines: ['I am the constable. I look after the whole castle, and I have 63 keys. I have lost the key to the key box.', 'The walls are very thick. That is good, because the cook sings.', 'The stairs in a castle tower go round and round. So does my head.'] });
QUESTS.push(
  { id: 'castle1', isle: 13, who: 'Rowan', name: 'A shield of your own', gem: 16, intro: 'Hello! I am the herald. A herald knows every shield. The guards will not let you in, because they do not know yours! Shall we make you a shield? Then we can let the drawbridge down.',
    steps: [{ t: 'caArms', n: 1, d: 'Design your shield', read: 'Go to the painting table. Choose the colours and the picture for your own shield. A picture on a shield is called a coat of arms. In a helmet, everybody looks the same, so the shield tells people who you are!' },
      { t: 'caWinch', n: 1, d: 'Fix the winch', read: 'The drawbridge will not move! Go to the winch next to the water. Work out how the gears turn.' },
      { t: 'caPull', n: 1, d: 'Lower the drawbridge', read: 'Stand at the winch and tap "Pull" again and again. Friends can pull too! Watch the drawbridge come down.' },
      { t: 'caFlag', n: 1, d: 'Put your flag on the keep', read: 'Go into the castle. Find the steps next to the wall, and run along the top of the wall. Then climb round the tall keep, right to the top. The keep is the strongest tower in a castle.' }],
    end: 'Look at all those banners! That is your coat of arms. Many towers have stairs that go round and round. It is hard to swing a sword on them, so they helped to keep the castle safe. Wat needs your help now. He is in the field to the west, with a pile of cabbages.' },
  { id: 'castle2', isle: 13, who: 'Wat', name: 'Cabbage away!', gem: 18, intro: 'This is my catapult. The big wooden dragon in my field is for practice. I must knock it down before supper, but I always miss! Do you want to fire some cabbages?',
    steps: [{ t: 'caShoot', n: 3, d: 'Hit the straw targets', read: 'Get on the catapult. Push the stick left or right to turn. Change the pull and the angle, and then tap "Fire!". The white lines on the grass are 10 metres apart. Look where the cabbage lands, and then change one thing.' },
      { t: 'caNotes', n: 1, d: 'Work out Wat\'s notes', read: 'Wat wrote down how far each cabbage went. Go and look at his notes, next to the catapult. Can you find the pattern?' },
      { t: 'caWood', n: 5, d: 'Knock down the wooden dragon', read: 'Hit the wooden dragon five times. It is 26 metres away, so you need a strong pull. Friends can help!' }],
    end: 'Down it goes! That dragon has made fun of me all week. Real catapults threw heavy stones. We only throw cabbages. Come back any time and try my target game. Now go and see Maud. She runs the tournament, south of the time machine.' },
  { id: 'castle3', isle: 13, who: 'Maud', name: 'The tournament', gem: 20, intro: 'Welcome to the tournament! A child who wants to be a knight starts as a page. Next they become a squire. Then they have to be very good at riding. My horse Biscuit is ready. Are you?',
    steps: [{ t: 'caRings', n: 8, d: 'Catch the rings', read: 'Get on Biscuit. Push the stick up to go faster and down to slow down. Go left and right to put your long wooden lance through the rings. If you miss one, you can catch it next time round.' },
      { t: 'caPaint', n: 2, d: 'Paint the banners', read: 'The crowd needs banners. Go to the paint pots next to the track, and follow the painting rules.' },
      { t: 'caJoust', n: 3, d: 'Hit the straw knight', read: 'The straw knight spins round! Ride at its shield as fast as you can. If you are too slow, its bag of flour will give you a bump.' }],
    end: 'What a rider! Knights really did practise like that. A spinning target is called a quintain. You can ride Biscuit anywhere now, or come back to race for rings. Go and find Avice in the castle. She has lost something very important.' },
  { id: 'castle4', isle: 13, who: 'Avice', name: 'The lost crown', needs: 'castle1', gem: 40, intro: 'Shh! Come closer. The king is coming for a feast tonight, and his crown has been lost for years. An old story says that it is in a secret passage. It also says that a dragon guards it. But dragons are only in stories! Will you look for it?',
    steps: [{ t: 'caClue', n: 3, d: 'Find clues in the great hall', read: 'Go into the great hall. It is the long building with the red roof. Look at the coloured window, the feast table and the old wall hanging. Each one hides a clue.' },
      { t: 'caBook', n: 1, d: 'Open the bookcase', read: 'One of the books is not a book at all. It is a handle! Use the three clues to choose the right one.' },
      { t: 'caTorch', n: 4, d: 'Light the four torches', read: 'Go into the secret passage. Light every torch. Some doors are locked, and you will have to think hard to open them.' },
      { t: 'caCrown', n: 1, d: 'Tiptoe to the crown', read: 'Something is snoring! Walk when you hear a snore. Stand still when the snoring stops.' },
      { t: 'caKnight', n: 1, d: 'Take the crown to the keep', read: 'Take the crown to the red carpet, in front of the keep. Avice is waiting for you.' }],
    end: 'A real dragon! Well, dragons are still only in stories. But now you are in the story too! Smudge the dragon sits by the keep now. It would love to take you flying. Thank you, brave knight.' });
STONES[13] = { name: 'Crown Stone', c: '#b79ce8', k: ['caShield', 'caGears', 'caRange', 'caWords'] }; OLD_STONES[13] = ['caGlass', 'caGears', 'caFeast', 'caRange'];
SORTS.push(
  { s: 'time', q: 'Did a castle have it 700 years ago?', a: 'Yes', b: 'No, not yet', A: ['🕯️ candles', '🐴 horses', '🍞 bread', 'a well', 'a drawbridge'], B: ['📺 TV', '💡 light bulb', '🚲 bicycle', '📱 phone', '🚂 train'], f: 'People in castles had candles, horses and wells. They had no electricity and no engines.' },
  { s: 'english', q: 'Part of a castle, or something to wear?', a: 'Part of a castle', b: 'Something to wear', A: ['tower', 'moat', 'gate', 'wall', 'keep'], B: ['helmet', 'crown', 'boots', 'gloves', 'belt'], f: 'The keep is the strong tower in the middle of a castle. The moat is the water round it.' },
  { y: 4, s: 'science', q: 'Could an English cook use it 700 years ago?', a: 'Yes', b: 'No, not yet', A: ['🧅 onions', '🍎 apples', '🍯 honey', '🥚 eggs', 'peas', 'cabbage'], B: ['🥔 potatoes', '🍅 tomatoes', '🍫 chocolate', '🌽 sweetcorn', '🦃 turkey'], f: 'Potatoes, tomatoes, chocolate, sweetcorn and turkeys all came from the Americas, about 200 years later.' },
  { y: 4, s: 'time', q: 'Wooden castle or stone castle?', a: 'First wooden castles', b: 'Later stone castles', A: ['quick to build', 'could rot', 'could burn easily'], B: ['took years to build', 'very thick walls', 'strong stone keep'], f: 'After 1066, the Normans built many wooden castles on hills of earth. Later, people built castles from stone.' },
  { y: 6, s: 'english', q: 'Did the word come from Old English or from French?', a: 'Old English', b: 'French', A: ['sheep', 'cow', 'pig', 'king', 'house'], B: ['mutton', 'beef', 'pork', 'prince', 'palace'], f: 'After 1066 the rulers spoke French. That is why the animal is a cow, but the meat is beef.' },
  { y: 8, s: 'maths', q: 'A cabbage is fired at 45°. Will it clear a 5 m wall that is half way along? At half way, its height is a quarter of its range.', a: 'Over the wall', b: 'Hits the wall', A: ['range 24 m', 'range 28 m', 'range 36 m', 'range 22 m'], B: ['range 16 m', 'range 18 m', 'range 12 m', 'range 8 m'], f: 'Divide the range by 4. More than 20 m of range gives a height of more than 5 m.' });
SEQS.push(
  { s: 'time', q: 'How do you become a knight?', o: ['be a page', 'be a squire', 'learn to ride and fight', 'be made a knight'], l: 0 },
  { s: 'science', q: 'How do you fire a catapult?', o: ['pull the arm down', 'put in a cabbage', 'let go', 'look where it lands'], l: 1 },
  { y: 4, s: 'time', q: 'Start with the longest ago.', o: ['Romans in Britain', 'Vikings in Britain', 'the Battle of Hastings', 'stone castles like this one', 'the first trains'] },
  { y: 6, s: 'time', q: 'Put these in order. Start with the longest ago.', o: ['Battle of Hastings, 1066', 'Magna Carta, 1215', 'Caxton prints books in England, 1476', 'Great Fire of London, 1666'] },
  { y: 8, s: 'maths', q: 'A catapult fires at 45°. The distance goes up with the square of the pull. Start with the shortest shot.', o: ['pull 2', 'pull 3', 'twice as far as pull 3', 'pull 5', 'twice as far as pull 5'] },
  { y: 8, s: 'time', q: 'Start with the longest ago.', o: ['Norman castles of earth and wood', 'the stone White Tower in London', 'Magna Carta', 'Edward the First builds castles in Wales', 'the Wars of the Roses'] });
MATCHES.push(
  { s: 'time', q: 'What was it for?', p: [['moat', 'keeping people out'], ['well', 'getting water'], ['stable', 'keeping horses'], ['great hall', 'having a feast'], ['drawbridge', 'crossing the water']], l: 1 },
  { y: 4, s: 'english', q: 'What does each castle word mean?', p: [['keep', 'the strongest tower'], ['portcullis', 'a gate that slides down'], ['squire', 'a helper learning to be a knight'], ['banquet', 'a very big meal'], ['herald', 'someone who knows every shield']] },
  { y: 6, s: 'english', q: 'After 1066, meat had French names. Match the animal to the meat.', p: [['cow', 'beef'], ['pig', 'pork'], ['sheep', 'mutton'], ['deer', 'venison'], ['calf', 'veal']] },
  { y: 8, s: 'english', q: 'Match each heraldry word to its meaning.', p: [['gules', 'red'], ['azure', 'blue'], ['or', 'gold'], ['sable', 'black'], ['argent', 'silver']] },
  { y: 8, s: 'maths', q: 'A gear with 12 teeth drives another gear. How far does the second gear turn for each full turn of the first?', p: [['24 teeth', '180°'], ['36 teeth', '120°'], ['48 teeth', '90°'], ['16 teeth', '270°'], ['18 teeth', '240°']] });
TRUES.push(['A moat is a ditch round a castle.', 1], ['Some castles had a drawbridge.', 1], ['Castles had electric lights.', 0], ['A knight rode a horse.', 1], ['A baby swan is called a cygnet.', 1], ['Children in castles played computer games.', 0],
  ['Many early castles in England were made of wood.', 1, 4], ['A boy could be a page before he was a squire.', 1, 4], ['People in England ate potatoes 700 years ago.', 0, 4], ['The keep was the weakest part of a castle.', 0, 4], ['A narrow window for shooting arrows is called an arrow slit.', 1, 4], ['Everyone in a castle had their own bathroom with a shower.', 0, 4],
  ['William the Conqueror won the Battle of Hastings in 1066.', 1, 6], ['The Bayeux Tapestry tells the story of 1066.', 1, 6], ['Two gears that touch always turn the same way.', 0, 6], ['A small gear turns more slowly than the big gear that drives it.', 0, 6], ['A motte is a hill of earth with a tower on top.', 1, 6], ['Honey was used to make food sweet in the Middle Ages.', 1, 6],
  ['If you leave out air resistance, shots at 30° and 60° with the same speed land in the same place.', 1, 8], ['In heraldry, sable means gold.', 0, 8], ['The Bayeux Tapestry is really an embroidery.', 1, 8], ['Domesday Book was made for William the Conqueror.', 1, 8], ['A gear with twice as many teeth turns twice as fast as the gear that drives it.', 0, 8], ['Regular pentagons fit together on a floor with no gaps.', 0, 8]);
SIGNS.push('Why did the knight run about shouting for a tin opener? He had a bee in his suit of armour!', 'What do you call a castle mouse with a crown? Your squeakness!', 'Please do not feed the catapult. It throws up.');
