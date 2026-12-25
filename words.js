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
