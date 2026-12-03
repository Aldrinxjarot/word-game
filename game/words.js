// words.js — the garden dictionary for Wordsprout.
//
// A hand-picked list of common English words, grouped loosely by length in
// the string below. The game builds a Set from it at load. Every word the
// player grows must be in this list, and every seed word the game deals is
// picked from it too, so a seed always has real words to grow into.

const RAW_WORDS = `
act add age ago aid aim air ale all and ant ape apt arc are arm art ash ask
ate awe axe bad bag ban bar bat bay bed bee beg bet bib bid big bin bit bow
box boy bud bug bun bus but buy cab can cap car cat cod cog con cop cow coy
cry cub cue cup cut dab dam day den dew did die dig dim dip doc dog dot dry
dub dug ear eat eel egg ego elf elk elm end era eve eye fan far fat fax fed
fee few fig fin fir fit fix flu fly fog for fox fry fun fur gag gal gap gas
gem get gig gin got gum gun gut guy gym ham has hat hay hen her hey hid him
hip his hit hog hop hot how hub hue hug hum hut ice ill ink inn ion its jam
jar jaw jet job jog jot joy jug jut keg ken key kid kin kit lab lad lag lap
law lay leg let lid lie lip lit log lot low mad man map mat may men met mix
mob mop mud mug nap net new nil nod nor not now nut oak oar oat odd off oil
old one opt orb ore our out owl own pad pal pan par pat paw pay pea peg pen
pep per pet pew pie pig pin pit ply pod pop pot pow pro pry pub pun pup put
rag ram ran rap rat raw ray red rib rid rig rim rip rob rod rot row rub rug
rum run rut sad sag sal sap sat saw say sea see set sew sex she shy sin sip
sir sit six ski sky sly sob sod son sop sow soy spa spy sty sum sun sup tab
tad tag tan tap tar tea ten the tie tin tip toe ton too top tot tow toy try
tub tug tune two use van vat vet via vow war was wax way web wed wet who why
wig win wit wok won yak yam yap yaw yea yes yet you zip zoo
able acid aged aide airy akin alarm album alert algae alien align alike alive
alley allow alloy ally also alter alto area arena argue arise arm army around
arrow ashy asked aunt aura auto avid avoid awake award aware awl axel axle
baby back bacon badge badly bagel bake bald bale ball balm band bank bare
bark barn base bash basic basin basis bask bass bath bats bawl bead beak beam
bean bear beat beef been beer beet bell belt bend bent berg berry best bets
bevel bias bibs bible bids bike bile bill bind bird birth bit bite blew blog
blot blow blue blur boar boat boil bold bolt bomb bond bone bong book boom
boon boot bore born boss both bowl bulk bull bump bunch bunk bunt burn burst
bury bush busy butt buzz byte cage cake calf call calm came camp cane cape
card care carp cart case cash cask cast cats cave cedar cell cent chad chain
chair chalk champ chant chaos chap char chart chase chat cheap check cheek
cheer chess chest chew chic chin chip chop chord chuck chunk churn cider
cinema circle cite city civil clad claim clamp clan clap clash clasp class
claw clay clean clear clerk clever click cliff climb cling clip cloak clock
clog clone close cloth cloud club clue coal coast coat code coil coin cold
colt comb come comedy comic comma comp cone cook cool cope copy cord core
cork corn cost cozy crab cram crane crash crate crave crawl cream creek creep
crew crib crime crisp crop cross crow crowd crude cruel crumb crush cry cubs
cue cult cup curb cure curl curse curve cushion custom cute cuts cycle dab
dahlia daily dairy daisy damage damp dance danger dare dark darn dart dash
data date daub dawn days daze dead deaf deal dean dear death debt deck deed
deem deep deer defy delay dell delta denim dense dent deny desk dial dice
diet differ dig digit dill dime dine ding dirt dish disk dive dock doctor
does dog doll dome done doom door dose dot dove down doze drag dram draw
dread dream dress drew dried drier drift drill drink drip drive drop drum dry
dual duck dude duel duet dull duly dump dune dunk dusk dust duty dwarf dwell
dye each eager eagle ear early earn earth ease east easy eat echo edge edit
eel eerie effort egg eighth either elbow elder elect elite elm else email
emit empty end enemy energy enjoy enough enter entry envy epic era erase err
erupt essay etch ethic even event ever every evil exam except excess exchange
excuse exit expand expect expense expert export expose extra eye face fact
factor fade fail fair faith fake fall false fame fancy fang far fare farm
fashion fast fate fawn fear feast feather feature fed fee feel feet fell
fellow fence fern ferry fetch feud few fiber fiction field fierce fiery
fifteen fifth fifty fight figure file fill film final find fine finger finish
fire firm first fiscal fish fit fitness five fix flag flake flame flank flap
flash flat flavor flaw flee fleet flesh flew flex flick flight fling flip
float flock flood floor flora flour flow fluent fluid flung flush flute foam
focal focus fog foil fold folk follow fond food fool foot for force ford
forecast foreign forest forge forget fork form formal former fort forth
fortune forum forward fossil foster foul found fountain four fox fraction
frame free freeze frequent fresh friction friend fries fringe frog from front
frost frown froze fruit fry fuel full fun fund funny fur fury fuse fuss gab
gadget gain gala gale gall gallon game gap gape garden garlic garment gasp
gate gather gauge gauze gave gaze gear gem gender gene general genius genre
gentle germ gesture get ghost giant gift gild gill ginger girl give glad
glance gland glare glass gleam glean glee glen glide glimpse gloat globe
gloom glory glove glow glue goal goat god gold golf gone gong good goof goose
gorge gory gossip got gouge gourd govern gown grab grace grade grain grand
grant grape graph grasp grass grave gravy gray graze great greed green greet
grey grid grief grill grim grin grip grit groan grocer groom gross ground
group grove grow growth grub grudge grunt guard guess guest guide guild
guilt guitar gulf gull gulp gum gun gust gut guy gym habit hail hair half
hall halt ham hand handle handy hang happen happy hard harm harness harsh
harvest hash haste hat hatch hate haul have haven hawk hazard haze head heal
health heap hear heart heat heavy heck heel height heir held hell hello helm
help hen herb herd here hero hers hidden hide high hike hill hint hip hire
his hiss history hit hitch hive hoard hoax hobby hockey hoe hog hoist hold
hole hollow holy home hone honest honey hood hoof hook hoop hop hope horn
horse hose host hotel hound hour house hover howl hub huge hull human humid
humor hump hung hunt hurdle hurl hurry hurt husband hush husk hut hymn ice
icon idea ideal idle idol iffy ignore ill image imitate immense immune impact
imply import impose inch income index indoor industry infant inform ink inlet
inner input insect insert inside insist inspect inspire install instant
instead insult intact intake integer intend intense intent inter interest
internal internet interval into invent invest invite involve iron island
issue item its itself jacket jaguar jail jam jar jazz jeans jelly jerk jest
jet jewel job join joint joke jolly jolt journal journey joy judge juice
july jump june junior junk just keen keep keg kennel kept kernel kettle key
kick kid kill kind king kiss kit kite knee knew knife knock knot know known
lab label labor lace lack ladder lady lag lake lamb lame lamp land lane
language lap lapse large lark laser lash last late laugh lava law lawn layer
lazy lead leaf leak lean leap learn lease least leather leave lecture ledge
leek left leg legal legend leisure lemon lend length lens lent less lesson
let level lever liar liberty library license lick lid lie life lift light
like likely limb limit limp line linger link lion lip liquid list lit live
load loaf loan lobby lobster local lock lodge loft log logic lonely long look
loom loop loose loot lord lose loss lot loud lounge love low lower loyal
luck luggage lump lunar lunch lung lure lurk lush lust lute luxury lyric
machine mad made magic maid mail main major make male mall malt man mane
mango manor many map maple march mare margin marine mark market marriage
married marry marsh mask mass master match mate math matter mature maximum
may mayor maze meal mean meant measure meat medal media melon melt member
memory men mention menu merchant mercy mere merge merit merry mesh mess met
metal meter method middle might mild mile milk mill mind mine minor mint
minus miracle mirror mirth miss mist mix moan mob mode model modern modest
moist mold mole moment money monitor monk monkey month mood moon moor mop
moral more morning mortar most motel moth mother motion motor motto mound
mount mouse mouth move movie much mud muffin mug mulch mule multiply munch
murder muscle museum music must mute mutt mutual myself mystery myth nail
naive name nap narrow nasty nation native nature navy near neat neck need
needle negative neighbor neither neon nerve nest net neutral never new next
nice niche night noble nod noise none noon nor normal north nose notable
note nothing notice notion novel now nuclear number nurse nut oak obey
object oblige observe obtain obvious occur ocean odd off offer often oil
okay old olive omit once one onion only onto open opera opinion oppose optic
option or orbit orchard order organ origin other otter ought ounce our out
outcome outdoor outer outfit outline output outside oval oven over owe owl
own owner oxide pace pack pact pad page paid pail pain paint pair palace pale
palm pan panda panel panic pant paper parade parcel pardon parent park part
party pass past paste patch path patience patient patrol pattern pause pave
paw pay peace peach peak peanut pear pearl peasant peck pedal peek peel peep
peer peg pen pencil people pepper per percent perfect perform perhaps period
perk permanent permit person pest pet phase phone photo phrase piano pick
picture piece pig pigeon pile pill pilot pin pinch pine pink pint pipe pit
pitch pity pivot pizza place plain plan plane planet plant plastic plate play
player plea pleasant please plenty plot plow ploy plug plum plunge plural
plus pocket poem poet point poise poke polar pole police policy polish polite
poll pond pool poor pop pope popular pore pork port pose position positive
possess post pot potato potential pound pour powder power praise prank pray
precise predict prefer prepare present press pressure pretty prevent price
pride priest prime prince print prior prison private prize probable problem
proceed process produce product profession profit program progress project
promise prompt proof proper prose prosper protect proud prove provide prune
pry pub public puck puff pull pulp pulse pump punch pupil purchase pure
purple purpose purse push put puzzle pyramid quack quail quake qualify
quality quantity quarrel quarter queen query quest question queue quick
quiet quilt quit quite quota quote race rack radar radio rag rage raid rail
rain raise rake rally ram ramp ran ranch random range rank rant rap rare
rash rasp rate rather ratio rave raw ray reach react read ready real realm
reap rear reason rebel recall receive recent recess recipe recite reckon
record recycle red reed reef reel refer reform refrain refresh refuse regal
regard regime region register regular reign rein reject relax relay release
relief rely remain remark remedy remember remind remote remove render renew
rent repair repeat replace reply report repose reptile rescue research
resemble reserve reset reside resign resist resolve resort resource respect
respond rest result resume retain retire return reveal revenue reverse
review reward rhyme rhythm rib ribbon rice rich rid ride ridge rifle right
rigid rigor rim ring rinse riot ripe rise risk rival river road roam roar
roast rob robe robin robust rock rocket rod role roll roof rook room root
rope rose rosy rot rough round route row royal rub rude rug rule rumor run
rural rush rust ruth sacred sad saddle safe saga sage said sail saint salad
sale salt same sample sand sane sang sank sap sash satin satisfy sauce save
saw say scale scan scar scare scene scent schedule scheme school science
scissors scold scope score scorn scout scrap scrape scratch scream screen
screw scribble script scrub sculpture sea seal search season seat second
secret section secure see seed seek seem seep segment seize seldom select
self sell send sense sent sentence separate series serve session set settle
seven several severe sew shade shadow shaft shake shall shame shampoo shape
share shark sharp shatter shave shear shed sheep sheet shelf shell shelter
shift shine ship shirt shock shoe shoot shop shore short shot should shout
shove show shower shred shrewd shrill shrimp shrine shrink shrub shrug shut
shy sick side sigh sight sign silence silk sill silly silver similar simple
sin since sing single sink sip sir sister sit site six size skate sketch ski
skill skin skip skirt sky slab slack slam slang slant slap slash slate slave
slay sled sleep sleet slice slick slide slight slim sling slip slit slogan
slope slot slow slug slum slung slush sly small smart smash smear smell smile
smoke smooth snack snail snake snap snare snarl sneak sneer sneeze sniff
snore snort snout snow snug soak soap soar sob soccer social sock soda sofa
soft soggy soil solar soldier solid solution solve some son song soon soot
soothe sore sorry sort soul sound soup sour source south space spare spark
speak spear special species speech speed spell spend sphere spice spider
spike spill spin spine spiral spirit spit spite splash split spoil spoke
sponge spoon sport spot spouse spout spray spread spring sprint sprout spruce
spry spy squad square squash squat squeak squeal squeeze squid stab stable
stack stadium staff stage stair stake stale stalk stall stamp stand star
stare start state station statue status stay steady steak steal steam steel
steep steer stem step stern stew stick stiff still sting stink stir stock
stole stone stool stoop stop store storm story stove straight strain strand
strap straw stray streak stream street stress stretch strict stride strike
string strip strive stroke stroll strong structure struggle stub student
studio study stuff stumble stump stun stunt sturdy style subject submit
subtle suburb succeed such suck sudden suffer sugar suggest suit sum summary
summer sun super supper supply support suppose supreme sure surface surge
surprise surround survey survive suspect sustain swab swallow swamp swan swap
swarm sway swear sweat sweep sweet swell swept swift swim swing swipe swirl
switch swoop sword swore sworn swung symbol system table tackle tact tag
tail take tale talent talk tall tame tan tank tap tape tar target task taste
tattoo taught tax tea teach team tear tease technical ted teen tell temper
temple tempt ten tenant tend tense tent term test text than thank that thaw
theater theme then theory therapy there thick thief thigh thin thing think
third thorn thorough those though thought thousand thread threat three threw
thrift thrill thrive throat throne throw thrust thumb thump thus ticket tide
tidy tie tiger tight tile till tilt timber time tin tiny tip tire title toad
toast tobacco today toddler toe together toilet token told toll tomato tone
tongue tonight too tool tooth top topic torch torn toss total touch tough
tour toward towel tower town toy trace track trade trail train trait tramp
transfer transform transit translate transmit trap trash travel tray tread
treasure treat tree tremble trench trend trial tribe trick tried trigger
trim trio trip triumph trivial troop trophy trot trouble trout truck true
truly trumpet trunk trust truth try tub tube tuck tuesday tug tuition tulip
tumble tuna tune tunnel turkey turn turtle tutor tweak tweed twice twin
twine twirl twist two type typical ugly ultimate umbrella unable unaware
uncle under undo unfair union unique unit unite unity universe unknown
unless unlike until update upgrade upon upper upset urban urge us use used
useful user usual utility utmost utter vacant vacuum vague vain valid valley
value valve van vanish vapor variety various vary vast vault vegetable
vehicle veil vein velocity velvet vendor venture venue verb verdict version
very vessel veteran via vial vice victory video view village vine vintage
vinyl viola violin virtual virus visa visible vision visit visual vital
vivid vocal voice void volcano volume vote vowel voyage wage wagon waist
wait wake walk wall wallet walnut wander want war ward ware warm warn warp
warrant wash waste watch water wave wax way weak wealth weapon wear weather
weave web wedding weed week weep weigh weird welcome weld well went were
west wet whale what wheat wheel when where whether which while whip whirl
whisk whisper white who whole whom whose why wide widow width wife wild will
win wind window wine wing wink winner winter wipe wire wisdom wise wish wit
with within without witness witty wives woke wolf woman wonder wood wool
word work world worm worn worry worse worship worst worth would wound wrap
wreath wreck wrestle wriggle wring wrinkle wrist write wrong wrote yard yarn
yawn year yell yellow yes yet yield yoga yoke yolk you young your youth zeal
zero zigzag zinc zip zone zoom
actress address advance advent adventure adverse advice advocate affair
affect afford afraid agenda agent agree ahead alarm album alcohol alert alike
alive alley allow almost alone aloud alpha already alter always amateur
amazing ambition amount amuse analysis ancient anger angle angry animal
ankle announce annual another answer antique anxiety apart apology apparent
appeal appear apple apply appoint approval approve april arch area argue
arise army around arrange arrest arrive arrow artist ashamed aside asleep
aspect assess asset assign assist associate assume assure athlete atmosphere
attach attack attempt attend attract audience author autumn avenue average
avoid awake award aware awful awkward balance balcony banana bandage banquet
bargain barrier baseball basement basically basket bath battle bay beach beam
bean bear beard beast beat beauty become bedroom beef before began behave
behind believe bell belong below belt bench benefit berry beside best betray
better between beyond bible bicycle big bill bird birth birthday bit bite
bitter blame blank blanket blast blaze bleed blend bless blind block blood
bloom blow blue board boat body boil bold bolt bomb bond bone bonus book
boost boot border boring born borrow boss bother bottle bottom bounce bound
bowl brain branch brave bread break breast breath breeze brick bride brief
bright bring broad broken brother brow brown brush bubble bucket budget
build bulk bullet bunch burden burn burst bury bus bush business butter
button buy buyer cable cage cake calculate calendar call calm camera camp
campaign campus can cancel cancer candidate candle canvas cap capable
capital captain caption capture car carbon card care career careful carpet
carry cart case cash cast castle casual cat catch cattle cause cease cedar
ceiling celebrate cell cent center century cereal certain chain chair chalk
champion chance change channel chaos chapter character charge charity chart
chase chat cheap check cheek cheer cheese chef chemical chest chicken chief
child chill choice choose chop church cigarette circle circumstance cite
citizen city civil claim class classic clean clear clerk clever client
climate climb clinic clock close cloth cloud club coach coal coast coat code
coffee coil coin cold collapse colleague collect college colony color column
combat combine comedy comfort comic command comment commerce common company
compare compete complain complete complex compose compound comprise computer
conceal concede concept concern concert conclude condition conduct conference
confess confidence confirm conflict confuse congress connect conscious
consent consider consist constant consult contact contain content contest
context continue contract contrast control convene convert convince cook
cool cope copy core corn corner correct cost cotton couch could council
count county couple course court cousin cover crack craft crash crazy cream
create credit creek crew crime crisis critic crop cross crowd crucial cruel
crush cry cultural culture cup cure curious current curtain curve cushion
custom customer cut cycle dad daily damage dance danger dare dark data date
daughter dawn dead deal dealer dear death debate debt decade decide decision
declare decline decorate decrease deep deer defeat defect defend defendant
deficit define degree delay deliver demand democracy democrat dense deny
depart depend deposit depth deputy derive descend describe desert deserve
design desk despite detail detect determine develop device devil diagram
dial diamond diary die diet differ difficult dig digital dimension dine
dinner direct dirty disable disagree disappear disaster discipline discount
discover discuss disease dish dismiss disorder display distance distant
distinct district disturb ditch dive diverse divide doctor document dog
dollar domain donate door double doubt down dozen draft drag drama draw
dream dress drift drill drink drive drop dry duck due dull dump dust dutch
duty each eager ear early earn earth ease east easy eat economic edge edit
editor educate effort egg either elder elect element elephant elevator elite
else elsewhere email embrace emerge emotion emphasis empire employ empty
enable encounter end enemy energy enforce engage engine engineer english
enhance enjoy enough ensure enter enterprise entertain entire entry envelope
episode equal equipment era error escape especially essay essential estate
estimate ethic ethnic evaluate even evening event every evidence evil exact
exam example exceed except exchange excite excuse exercise exhibit exist
exit expand expect expense experience experiment expert explain explode
explore export expose express extend extra extreme eye fabric face facility
fact factor factory fade fail fair faith fall false familiar family famous
fancy fantastic far farm farmer fashion fat fate father fault favor fear
feature february federal fee feed feel fellow female fence festival fetch
few fiber fiction field fierce fifth fight figure file fill film final
finance financial find fine finger finish fire firm first fiscal fish
fishing fit fitness five fix flag flame flash flat flavor flee flesh flight
float flood floor flour flow fluent fluid flush fly focus fog folk follow
food foot for force foreign forest forever forget form formal former forth
fortune forward found foundation founder four fraction frame framework free
freeze frequency frequent fresh friend frog from front frost fruit fuel full
fun function fund fundamental funny fur furniture further future gain galaxy
gallery game gap garage garden garlic garment gas gate gather gay gear
gender gene general generate generation genetic gentleman gently genuine
gesture get ghost giant gifted girl girlfriend give glad glance glass global
glory glove glow goal goat god gold golf good government governor grab grace
gradually grain grand grant grape graph grasp grass grave gray great green
greet grid grief grin grip grocery ground group grow growth guarantee guard
guess guest guide guilty guitar gun guy habit habitat hair half hall hand
handle hang happen happy hard hardly hat hate have he head health healthy
hear hearing heart heat heaven heavily heavy heel height helicopter hell
hello helmet help helpful hence her herb here hero herself hey hidden hide
high highway hill himself hint hip hire his history hit hockey hold hole
holy home honest honey honor hope horizon horn horror horse hospital host
hotel hour house however huge human humor hundred hungry hunt hurry hurt
husband hut hypothesis ice icon idea ideal identify identity ie ignore ill
illegal illness illustrate image imagination imagine immediate immigrant
impact implement imply importance impose impress improve incentive incident
include income increase indeed index indicate individual industrial industry
infant infection inflation influence inform ingredient initial initially
injury inner innocent inquiry insect inside insight insist inspire install
instance instead institution instruction insurance intellectual intelligence
intend intense intention interaction interest internal international
internet interpret interrupt interview into introduce invent invest
investigate investment invite involve iron island issue item itself jacket
jail japanese jet job join joint joke journal journalist journey joy judge
juice jump junior jury just justice justify keen keep key kick kid kill
kind king kiss kitchen knee knife knock know knowledge lab label labor lack
ladder lady lake lamp land landscape lane language lap large largely laser
last late later latin laugh launch laundry law lawn lawsuit layer lazy lead
leader leadership leading leaf league lean learn least leather leave lecture
left leg legal legend legislation lemon lend length less lesson let letter
level liability liberal library license life lifestyle lifetime lift light
like likely limit line link lion lip liquid list listen literally literature
little live living load loan local locate lock log logic lonely long look
loose lose loss lot lots loud love lover low lower luck lucky luggage lunch
lung machine mad magazine magic mail main major majority make male mall man
manage manner manufacturer many map march margin mark market marriage
married marry mask mass master match material math matter may maybe me meal
mean meanwhile measure meat mechanism media medical meet member membership
memory mental mention menu merchant mere merely mess metal meter method
mexican middle might mild mile military milk mill mind mine minister minor
minority minute miracle mirror miss missile mission mistake mix mode model
moderate modern modest modify mom moment money monitor month mood moon moral
more moreover morning mortgage most mostly mother motion motor mount mouse
mouth move movement movie mr mrs much multiple murder muscle museum music
musical musician must mutual my myself mystery myth naked name narrow nasty
nation national native natural nature near nearby nearly neat necessarily
neck need negative negotiate neighbor neighborhood neither nerve nervous net
network neutral never nevertheless new news next nice night nine no noble
nobody nod noise nomination none nonetheless nor normal normally north
northern nose not note nothing notice notion novel now nuclear number
numerous nurse nut object obligation observation observe observer obtain
obvious occasion occupation occupy occur ocean odd of off offense offer
office officer official often oh oil ok old olympic on once one ongoing
onion online only onto open operating operation opinion opponent opportunity
oppose option or orange order ordinary organ organic organization orient
origin other others otherwise ought our ourselves out outcome outer outlet
outline outside oven over overall overcome owe own owner pace pack package
page pain paint pair palace pale panel panic pant paper parade parent park
parking part participant participate particular partly partner party pass
passage passenger passion past patch path patient pattern pause pay payment
peace peak peanut peer pen penalty pension people pepper per percent
percentage perception perfect perhaps period permanent permission permit
person personal perspective persuade pet phase phenomenon philosophy phone
photo photograph phrase physical piano pick picture pie piece pig pigeon
pilot pin pink pipe pitch place plain plan plane planet plant plastic
plate platform play player please pleasure plenty plot plus pocket poem
poet poetry point pole police policy poll pollution pool poor pop popular
population porch pore pork port portion portrait pose position positive
possess possibility possible post pot potato potential pound pour poverty
powder power powerful practical practice praise pray precisely predict
prefer pregnancy pregnant premise premium preparation prepare presence
present president press pressure pretend pretty prevent previous price pride
priest primarily primary prime principal print prior priority prison private
probably problem procedure proceed process produce profession professor
profile profit program progress project prominent promise promote prompt
proof proper property proposal propose proposed prosecutor prospect protect
protein protest proud prove provide psychology public publication publish
publisher pull punishment pupil purchase pure purely purpose pursue push put
puzzle qualify quality quantity quarter queen question quick quietly quit
quite quota quote race racial rack radical radio rail rain raise range rank
rapid rare rate rather ratio raw reach react reaction read ready real realm
rear reason reasonable rebel build recall receive recent recently recession
recipe recognition recognize recommend record recover red reduce refer
reflect reform refrigerator refuse regard region register regret regular
regulate reinforce reject relate relation relationship relative relax
release relevant relief religion rely remaining remark remember remind
remote remove rent repair repeat repeatedly replace reply report represent
republic request require rescue research resemble reservation resident
resist resolution resolve resort resource respect respond respondent
response responsibility rest restaurant restore restrict result resume
retain retire return union reveal revenue review revolution reward rice
rich rid ride rifle right ring rise risk rival river road rock role roll
romantic roof room root rope rose rough roughly round route routine row rub
rule rural rush russian sacred sad safe sail salad salary sale salt same
sample sanction sand satisfy sauce save saving say scale scared scenario
scene schedule scheme scholar school science scientific scientist scope
score scratch scream screen script sea search season seat second secret
section sector secure security see seed seek seem segment seize select
selection sell senate send senior sense sensitive sentence separate sequence
series serious serve service session set setting settle settlement seven
several severe sex shade shadow shake shall shame shape share sharp she
sheet shelf shell shelter shift shine ship shirt shock shoe shoot shopping
shore short shot should shoulder shout show shower shut shy sick side sigh
sight sign signal significance significant silence silent silk silly silver
similar simply sin since sing singer single sink sir sister sit site
situation six size ski skill skin slave sleep slice slide slight slowly
small smart smell smile smoke smooth snake snap snow so so-called soccer
social society sock sodium soft soil solar soldier solid solution solve
some somebody somehow someone something sometimes somewhat son song soon
sophisticated sorry sort soul sound soup source south southern space spare
spatial speak speaker special species specific speech speed spend sphere
spill spin spirit spiritual split spokesman sponsor spoon sport spot spread
spring square squeeze stability stable staff stage stair stand standard
standing star stare start state statement station status stay steady steal
steel steep steer stem step stick still stir stock stomach stone stop
storage store storm story stove straight strange strategic strategy stream
street strength strengthen stress stretch strict strike string strip stroke
strong structure struggle student studio study stuff stupid style subject
submit subsequent substance succeed such sudden suffer sufficient sugar
suggestion suicide suit summer summit super supply support suppose supreme
sure surface surgery surprise surrounded survey survive suspect sustain
swear sweep sweet swim swing symbol symptom system table tablespoon tactic
tail take tale talent talk tall tank tap tape target task taste tax taxpayer
tea teach teacher team tear technical technique technology teen telephone
telescope temperature temporary ten tend tendency tennis tension tent term
terms terrible territory terror test text than thank theater their theme
themselves then theory therapy therefore thick thief thin thing think third
thirty this thorough those though thought thousand threat three throat
through throughout throw thus ticket tide tie tight tile till timber time
tiny tip tire tired title tobacco today toe together tomato tomorrow ton
tongue tonight too tool tooth top topic toss total touch tough tour toward
towards towel tower town toxic toy trace track trade tradition traffic
trail train transfer transform translate transmit transport travel treat
treatment treaty tree trend trial tribe trick trigger trip troop trouble
truck true truly trunk trust truth try tube tumor tuna tunnel turn tv twelve
twenty twice twin two type typical ugly ultimate ultimately unable unaware
uncle under undergo uniform union unique unit united universe university
unknown unless unlike unlikely until unusual up upon upper urban urge us
use used useful usual utility vacation valley valuable value van variable
variation variety various vary vast vegetable vehicle venture version versus
very vessel veteran via victim victory video view village violate violence
violent virtually virus visible vision visit visitor visual vital vitamin
vocal voice volume volunteer vote voter vs vulnerable wage wait wake walk
wall wander war warehouse warm warn wash waste watch water wave way weak
wealth wealthy weapon wear weather wedding week weekly weigh weird welcome
welfare well west western wet what whatever wheat wheel when whenever where
whereas whether which while whisper white who whole whom whose why wide
widely wife wild will willing win wind window wine wing winner winter wipe
wire wisdom wise wish with withdraw within without witness wolf woman wonder
wonderful wood wooden word work worker working works workshop world worried
worry worth would wound wrap wrist write writer writing wrong yard yeah
year yell yellow yes yesterday yet yield you young your yours yourself youth
zone
`;

// More common inflected forms — plurals, verb endings and comparatives —
// so grown words more often have somewhere further to grow.
const MORE_WORDS = `
charts clogs roams feasts prints gleams causes sashes nets aids seeds weeds
deeds needs reeds speeds spends stands strands brands grants plants slants
chants graphs stamps camps lamps damps tramps clamps cramps swamps paths
baths maths moths births earths hearths growths youths truths booths cloths
clothes bathes breathes soothes wreathes sheaths loathes mouths lengths
strengths widths depths breadths dreams creams streams gleam beams seams
teams steams realms elms films helms whelms storms forms worms norms dorms
arms farms harms charms warms swarms alarms firms terms germs perms herbs
verbs curbs blurbs suburbs disturbs perturbs proverbs
slaps claps traps snaps maps gaps caps taps laps saps napped zapped wrapped
steps stops shops ships chips trips drips drops crops props flops slops
mops tops cups pups sups sips tips dips lips flips slips clips zips nips
hips pips rips gases buses fuses muses ruses lasses passes
masses tosses losses bosses mosses fusses gasses kisses misses fizzes
buzzes jazzes
`;

// The dictionary as a Set for O(1) lookups, plus the words grouped by length
// so the game can deal seed words of a chosen size. Two systematic
// inflections are folded in, because both are a single inserted letter —
// the game's only move: a plural/verb -s for words not already ending in
// s (CATS, HOPES), and a past-tense -d for words ending in e (HOPED,
// STARED). That keeps far more grown words growable.
export const WORD_SET = new Set(
  (RAW_WORDS + MORE_WORDS).split(/\s+/).filter((w) => w.length >= 3),
);
for (const word of [...WORD_SET]) {
  if (!word.endsWith('s')) WORD_SET.add(`${word}s`);
  if (word.endsWith('e')) WORD_SET.add(`${word}d`);
}

const byLength = new Map();
for (const word of WORD_SET) {
  if (!byLength.has(word.length)) byLength.set(word.length, []);
  byLength.get(word.length).push(word);
}
for (const list of byLength.values()) list.sort();

export function wordsOfLength(length) {
  return byLength.get(length) ?? [];
}

// Every dictionary word that is `word` with exactly one extra letter
// inserted somewhere (the only legal move in Wordsprout).
export function growthsOf(word) {
  const next = wordsOfLength(word.length + 1);
  const found = [];
  for (const candidate of next) {
    if (isOneInsertion(word, candidate)) found.push(candidate);
  }
  return found;
}

// True when `longer` is `shorter` with exactly one letter inserted.
export function isOneInsertion(shorter, longer) {
  if (longer.length !== shorter.length + 1) return false;
  let i = 0;
  let j = 0;
  let skipped = false;
  while (i < shorter.length && j < longer.length) {
    if (shorter[i] === longer[j]) {
      i++;
      j++;
    } else {
      if (skipped) return false;
      skipped = true;
      j++;
    }
  }
  return true;
}

// The index at which the extra letter sits in `longer`, or -1.
export function insertedIndex(shorter, longer) {
  let i = 0;
  while (i < shorter.length && shorter[i] === longer[i]) i++;
  return i;
}
