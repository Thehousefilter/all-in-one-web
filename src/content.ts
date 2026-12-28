export const PHONE = "(815) 516-3716";
export const PHONE_LINK = "tel:+18155163716";
export const TEXT_LINK = "sms:+18155163716";
export const EMAIL = "allinonethebestone@gmail.com";
export const FACEBOOK = "https://www.facebook.com/AllinoneHomeimprovementservices";
export const SITE_URL = "https://www.allinonehomepro.com";

// From the Google listing on 2026-12-27. Update these when the numbers change.
export const GOOGLE_RATING = "4.9";
export const GOOGLE_REVIEW_COUNT = 47;
export const GOOGLE_LISTING = "https://maps.google.com/?cid=18186691599626099657";

// From the BBB page on 2026-12-28. It shows no letter grade and no accreditation, so claim neither.
// Keep "from customers": the stars are theirs, not a BBB grade. No link and no logo: the page lists a 2017 start date, and BBB's rules keep the logo for licensed businesses.
export const BBB_REVIEWS = "5 out of 5 stars from customers on the Better Business Bureau site";

/** Keep this off until the live CRM saves offersConsent. */
export const SHOW_OFFERS_BOX = process.env.NEXT_PUBLIC_SHOW_OFFERS_BOX === "yes";

/** Each one has its own page: see towns.ts. */
export const TOWNS = ["Poplar Grove", "Caledonia", "Rockford", "Roscoe", "Belvidere", "Loves Park", "Machesney Park"];

// Farther away, so only for bigger jobs and business properties, not single lawns.
export const BIG_JOB_TOWN = "Janesville, Wisconsin";

export const SNOW_NEEDS = ["Driveway", "Walkways", "Parking lot", "Salting"];

export const JOB_TYPES = [
  "Trees",
  "Concrete",
  "Landscaping",
  "Lawn care",
  "Carpentry",
  "Deck or fence",
  "Remodeling",
  "Siding",
  "Snow removal",
  "Firewood",
  "Something else",
];

export type Photo = { src: string; alt: string; position?: string };

export const PHOTOS = {
  oak: {
    src: "/photos/oak.jpg",
    alt: "A green lift in front of a very large oak tree, with a crew member and a trailer of logs on the street",
  },
  treetop: { src: "/photos/treetop.jpg", alt: "A worker in a lift at the very top of a tall tree" },
  lift: { src: "/photos/lift.jpg", alt: "A yellow lift raising a worker beside a tall tree" },
  stump: { src: "/photos/stump.jpg", alt: "A very wide tree trunk cut close to the ground" },
  patio: { src: "/photos/patio.jpg", alt: "A finished gray stamped concrete patio behind a white house" },
  wallPatio: {
    src: "/photos/wall3.jpg",
    alt: "Workers finishing a new concrete patio held up by a new timber wall behind a white house",
  },
  wallBuild: {
    src: "/photos/wall4.jpg",
    alt: "The new timber wall being built along the side of the house, with the ground dug out behind it",
  },
  rockBed: {
    src: "/photos/drain2.jpg",
    alt: "The same driveway edge after, with the black pipe gone and a block wall and river rock around the culvert",
  },
  drain: {
    src: "/photos/drain1.jpg",
    alt: "A driveway edge before the work, with an open culvert, a loose black pipe and two wooden stakes",
    position: "50% 88%",
  },
  bareDirt: { src: "/photos/grass-before.jpg", alt: "Bare dirt around the base of a shopping center sign" },
  newLawn: { src: "/photos/grass-after.jpg", alt: "The same sign surrounded by a full green lawn" },
  stones: {
    src: "/photos/stones.jpg",
    alt: "A stone path by a pool, with the left stones dirty and the right stones cleaned",
  },
  steps: { src: "/photos/steps.jpg", alt: "Stone steps with the bottom step dirty and the upper steps cleaned" },
  kitchen: {
    src: "/photos/kitchen.jpg",
    alt: "A white kitchen with a stone-top island, four stools and lights under the cabinets",
  },
  deck: {
    src: "/photos/deck.jpg",
    alt: "A finished brown deck with white posts and black railings along the back of a house",
  },
  fence: { src: "/photos/fence.jpg", alt: "A new chain link fence running along a back yard, with a shovel beside it" },
  garageBefore: {
    src: "/photos/garage-before.jpg",
    alt: "A garage with faded, peeling orange siding and a ladder against it",
  },
  garageAfter: { src: "/photos/garage-after.jpg", alt: "The same garage with new white siding and trim" },
  garageSide: { src: "/photos/garage-side.jpg", alt: "The back corner of the garage covered in new white siding" },
  fasciaBefore: {
    src: "/photos/fascia-before.jpg",
    alt: "A rotted, broken board at the corner of the garage roof above a brown downspout",
  },
  fasciaAfter: {
    src: "/photos/fascia-after.jpg",
    alt: "A garage roof corner with new white fascia, soffit and siding",
  },
  doorBefore: { src: "/photos/door-before.jpg", alt: "Low branches and brush hanging across the front door of a house" },
  doorAfter: { src: "/photos/door-after.jpg", alt: "The same house with the branches gone and the front door in clear view" },
  brickPatioPour: {
    src: "/photos/brick-patio-pour.jpg",
    alt: "Fresh concrete for a patio behind a brick house, with the wooden forms still on",
  },
  brickPatio: { src: "/photos/brick-patio.jpg", alt: "The finished concrete patio behind the brick house" },
  brickPatioBefore: {
    src: "/photos/brick-patio-before.jpg",
    alt: "A small, cracked concrete slab behind a brick house",
  },
  brickPatioForms: {
    src: "/photos/brick-patio-forms.jpg",
    alt: "Wooden forms and wire mesh set up for a bigger patio behind the brick house",
  },
  kitchenGoingIn: {
    src: "/photos/kitchen-going-in.jpg",
    alt: "A new kitchen going in, with white cabinets up and the island waiting for its counter",
  },
  remodelKitchenBefore: {
    src: "/photos/remodel-kitchen-before.jpg",
    alt: "A dark old kitchen with worn floors at the start of a remodel",
  },
  remodelKitchenDuring: {
    src: "/photos/remodel-kitchen-during.jpg",
    alt: "The kitchen stripped out, with part of the floor open to the joists",
  },
  remodelKitchenAfter: {
    src: "/photos/remodel-kitchen-after.jpg",
    alt: "The finished kitchen with white cabinets, a stone counter, three stools and a new wood floor",
  },
  basementBefore: {
    src: "/photos/basement-before.jpg",
    alt: "An unfinished basement with bare framing and a concrete floor",
  },
  basementAfter: {
    src: "/photos/basement-after.jpg",
    alt: "The finished basement with carpet, a bar, a pool table and a leather couch",
  },
  shower: {
    src: "/photos/shower.jpg",
    alt: "A walk-in shower with glass doors, marble-look walls and two rain shower heads",
  },
  bathroom: {
    src: "/photos/bathroom.jpg",
    alt: "A finished bathroom with a white shower, marble-look floor tile and a white vanity",
  },
  livingRoom: {
    src: "/photos/living-room.jpg",
    alt: "A finished living room with a dark stone fireplace and a new wood floor",
  },
  mowedLawn: {
    src: "/photos/mowed-lawn.jpg",
    alt: "A large, freshly mowed lawn with neat stripes and a row of evergreens behind it",
  },
  leafTrailer: {
    src: "/photos/leaf-trailer.jpg",
    alt: "An All In One trailer piled high with leaves in a business parking lot",
  },
  gutter: {
    src: "/photos/gutter.jpg",
    alt: "A cleared gutter and open downspout, seen from the roof",
  },
  driveway: {
    src: "/photos/driveway.jpg",
    alt: "A wide new concrete driveway leading up to a white house with a two-car garage",
  },
  blockPatio: {
    src: "/photos/block-patio.jpg",
    alt: "A worker beside a freshly poured concrete patio with a low block wall around it",
  },
  stripedLawn: {
    src: "/photos/striped-lawn.jpg",
    alt: "A large lawn mowed in neat stripes under tall trees",
  },
  storeLawn: {
    src: "/photos/store-lawn.jpg",
    alt: "A freshly mowed lawn around a store sign beside a parking lot",
  },
  bathBefore: {
    src: "/photos/bath-before.jpg",
    alt: "An old bathroom with a dark corner tub and a wall missing its panels",
  },
  bathDuring: {
    src: "/photos/bath-during.jpg",
    alt: "The same bathroom nearly done, with new tile, a new vanity and an open shower",
  },
  bathAfter: {
    src: "/photos/bath-after.jpg",
    alt: "The finished walk-in shower with a glass panel and a long floor drain",
  },
  kitchenBefore: {
    src: "/photos/kitchen-before.jpg",
    alt: "A house stripped to bare lumber, with tools and saws where the kitchen will go",
  },
  deck3d: {
    src: "/photos/deck-3d.jpg",
    alt: "A 3D computer design of a deck with stairs and white and black railings",
  },
  deckStairs: {
    src: "/photos/deck-stairs.jpg",
    alt: "The finished deck with stairs, a red-brown floor and white and black railings",
  },
  plowTruck: {
    src: "/photos/snow-plow-truck.jpg",
    alt: "A white truck with a red plow and its lights on, clearing a snowy lot at night",
  },
  plowBlade: { src: "/photos/snow-blade.jpg", alt: "A red plow blade pushing up a tall bank of snow near a red barn" },
  plowedEntrance: { src: "/photos/snow-entrance.jpg", alt: "The drive in front of a building, plowed at night" },
  saltedWalk: { src: "/photos/snow-salt.jpg", alt: "Salt spread over a snowy entrance and drive" },
  plowedStation: { src: "/photos/snow-station.jpg", alt: "The snow cleared around the pumps of a gas station at dusk" },
  firewood: { src: "/photos/firewood.jpg", alt: "Long rows of split and stacked firewood beside evergreen trees" },
} satisfies Record<string, Photo>;

/** Short clips on the site itself. All of them have the sound taken off. */
export const CLIPS = {
  remodel: {
    src: "/videos/house-remodel.mp4",
    poster: "/photos/remodel-kitchen-after.jpg",
    title: "Whole house remodel",
    text: "Kitchen, living room, bathrooms and basement, before and after.",
  },
  gutter: {
    src: "/videos/gutter-unclog.mp4",
    poster: "/photos/gutter-video.jpg",
    title: "Unclogging a gutter",
    text: "One good pull, and it all rushes out the bottom.",
  },
  snow: {
    src: "/videos/snow-clearing.mp4",
    poster: "/photos/snow-video.jpg",
    title: "Snow crew at night",
    text: "Our skid steer clearing the front of a row of stores.",
  },
};

export const CLIPS_ON_PAGE = [CLIPS.remodel, CLIPS.gutter, CLIPS.snow];

/** One job from start to finish. The first step is the "before" and the last one is the "after". */
type Job = { title: string; text: string; steps: { label: string; photo: Photo }[] };

const PATIO_JOB: Job = {
  title: "From cracked slab to new patio",
  text: "The old slab came out and a bigger patio went in.",
  steps: [
    { label: "Before", photo: PHOTOS.brickPatioBefore },
    { label: "Forms and wire mesh", photo: PHOTOS.brickPatioForms },
    { label: "Fresh pour", photo: PHOTOS.brickPatioPour },
    { label: "After", photo: PHOTOS.brickPatio },
  ],
};

const KITCHEN_JOB: Job = {
  title: "A new kitchen",
  text: "Part of a whole house remodel. We went down to the joists where we had to.",
  steps: [
    { label: "Before", photo: PHOTOS.remodelKitchenBefore },
    { label: "During", photo: PHOTOS.remodelKitchenDuring },
    { label: "After", photo: PHOTOS.remodelKitchenAfter },
  ],
};

const BASEMENT_JOB: Job = {
  title: "From bare basement to game room",
  text: "Part of the same house remodel you can watch below.",
  steps: [
    { label: "Before", photo: PHOTOS.basementBefore },
    { label: "After", photo: PHOTOS.basementAfter },
  ],
};

const GARAGE_JOB: Job = {
  title: "From peeling paint to new siding",
  text: "New siding, soffit and fascia on a tired garage.",
  steps: [
    { label: "Before", photo: PHOTOS.garageBefore },
    { label: "After", photo: PHOTOS.garageAfter },
  ],
};

const FASCIA_JOB: Job = {
  title: "Rotted boards replaced",
  text: "The same garage, up at the roof edge.",
  steps: [
    { label: "Before", photo: PHOTOS.fasciaBefore },
    { label: "After", photo: PHOTOS.fasciaAfter },
  ],
};

const DOOR_JOB: Job = {
  title: "A front door you can see again",
  text: "Branches had grown across the door, so we cut them back.",
  steps: [
    { label: "Before", photo: PHOTOS.doorBefore },
    { label: "After", photo: PHOTOS.doorAfter },
  ],
};

const CULVERT_JOB: Job = {
  title: "From bare pipe to finished culvert",
  text: "The black pipe is gone. The culvert now has a block retaining wall and river rock around it.",
  steps: [
    { label: "Before", photo: PHOTOS.drain },
    { label: "After", photo: PHOTOS.rockBed },
  ],
};

const LAWN_JOB: Job = {
  title: "From bare dirt to a full lawn",
  text: "New grass around a shopping center sign. We take care of business properties too.",
  steps: [
    { label: "Before", photo: PHOTOS.bareDirt },
    { label: "After", photo: PHOTOS.newLawn },
  ],
};

const BARE_LUMBER_JOB: Job = {
  title: "From bare lumber to a kitchen",
  text: "You could not tell it was going to be a kitchen.",
  steps: [
    { label: "Before", photo: PHOTOS.kitchenBefore },
    { label: "After", photo: PHOTOS.kitchen },
  ],
};

const BATHROOM_JOB: Job = {
  title: "From old tub to walk-in shower",
  text: "The dark corner tub is gone. New tile, new vanity and a glass panel.",
  steps: [
    { label: "Before", photo: PHOTOS.bathBefore },
    { label: "Nearly done", photo: PHOTOS.bathDuring },
    { label: "After", photo: PHOTOS.bathAfter },
  ],
};

const DECK_JOB: Job = {
  title: "From 3D design to real deck",
  text: "We draw your deck in 3D, colors and all, so you can see it before you decide.",
  steps: [
    { label: "3D design", photo: PHOTOS.deck3d },
    { label: "Built", photo: PHOTOS.deckStairs },
  ],
};

export const BEFORE_AFTER_JOBS = [
  PATIO_JOB,
  BARE_LUMBER_JOB,
  BATHROOM_JOB,
  DECK_JOB,
  GARAGE_JOB,
  BASEMENT_JOB,
  LAWN_JOB,
  CULVERT_JOB,
];

type Service = {
  title: string;
  /** One line on the card. */
  text: string;
  /** Shown when the card is opened. */
  details: string[];
  /** The photo on the card. Without one the card is plain green. */
  card?: Photo;
  video?: typeof CLIPS.snow;
  jobs?: Job[];
  photos: Photo[];
};

export const SERVICES: Service[] = [
  {
    title: "Tree service",
    text: "Removal, trimming and stumps, from one branch to a whole tree.",
    details: [
      "We take down whole trees, trim the ones you want to keep, and take care of the stumps.",
      "For the tall ones we bring in a lift, so the crew can work right at the top of the tree.",
    ],
    card: PHOTOS.oak,
    jobs: [DOOR_JOB],
    photos: [PHOTOS.oak, PHOTOS.treetop, PHOTOS.lift, PHOTOS.stump],
  },
  {
    title: "Concrete",
    text: "Driveways, patios and stamped concrete, plus retaining walls.",
    details: [
      "We pour driveways and patios, plain or stamped to look like stone.",
      "If the ground needs holding back first, we build the retaining wall and put in the drainage too.",
    ],
    card: PHOTOS.patio,
    jobs: [PATIO_JOB],
    photos: [PHOTOS.driveway, PHOTOS.patio, PHOTOS.blockPatio, PHOTOS.wallPatio, PHOTOS.wallBuild],
  },
  {
    title: "Landscaping and lawns",
    text: "Mowing, spring and fall clean up, mulch, drainage, ponds and planting beds.",
    details: [
      "This is where All In One started. We mow, clean up in spring and fall, clear gutters, plant beds, put in new lawns, fix drainage and clean stone.",
      "We also run a BB 302 bark blower, a machine that blows mulch into place, even up very steep hills.",
    ],
    card: PHOTOS.rockBed,
    video: CLIPS.gutter,
    jobs: [CULVERT_JOB, LAWN_JOB],
    photos: [
      PHOTOS.stripedLawn,
      PHOTOS.storeLawn,
      PHOTOS.mowedLawn,
      PHOTOS.leafTrailer,
      PHOTOS.stones,
      PHOTOS.steps,
      PHOTOS.gutter,
    ],
  },
  {
    title: "Home remodeling",
    text: "Kitchens, bathrooms, basements, ceilings, additions and more.",
    details: [
      "We do kitchens, bathrooms, finished basements, floors, ceilings and additions, one room or the whole house.",
      "Tell us what you want changed, and we will come and look at it with you.",
    ],
    card: PHOTOS.kitchen,
    jobs: [BARE_LUMBER_JOB, BATHROOM_JOB, KITCHEN_JOB, BASEMENT_JOB],
    photos: [PHOTOS.shower, PHOTOS.bathroom, PHOTOS.livingRoom, PHOTOS.kitchenGoingIn],
  },
  {
    title: "Siding, soffit and fascia",
    text: "New siding, and new boards along the roof edge where the old ones have rotted.",
    details: [
      "We take off the old siding and put up new.",
      "Soffit and fascia are the boards along the edge of your roof. If they are peeling or rotted, we replace them too.",
    ],
    card: PHOTOS.garageAfter,
    jobs: [GARAGE_JOB, FASCIA_JOB],
    photos: [PHOTOS.garageSide],
  },
  {
    title: "Decks, fences and carpentry",
    text: "New decks, railings, stairs and fences, and refinishing for older ones.",
    details: [
      "We build new decks, railings, stairs and fences.",
      "We design your deck in 3D first, with the colors and railings, so you can see it before you decide.",
      "If yours is still solid but looks worn, ask us about refinishing it.",
    ],
    card: PHOTOS.deck,
    jobs: [DECK_JOB],
    photos: [PHOTOS.deck, PHOTOS.fence],
  },
  {
    title: "Snow removal",
    text: "Lots, driveways and walkways plowed, cleared and salted through the winter.",
    details: [
      "We plow parking lots and driveways, clear walkways and put down salt through the winter, day or night.",
      "For the whole season, ask us for a snow contract. Homes and businesses are both welcome.",
    ],
    card: PHOTOS.plowTruck,
    video: CLIPS.snow,
    photos: [PHOTOS.plowBlade, PHOTOS.plowedEntrance, PHOTOS.plowedStation, PHOTOS.saltedWalk],
  },
  {
    title: "Firewood",
    text: "Split firewood for sale. Call or text us to ask about it.",
    details: ["We sell split firewood. Call or text us to ask what we have right now."],
    card: PHOTOS.firewood,
    photos: [PHOTOS.firewood],
  },
];

export const GALLERY: (Photo & { title: string; job: string; size?: "big" })[] = [
  {
    ...PHOTOS.stones,
    title: "Stone path, before and after",
    job: "Cleaning",
    size: "big",
  },
  {
    ...PHOTOS.treetop,
    title: "Up in the treetop",
    job: "Tree service",
  },
  {
    ...PHOTOS.stump,
    title: "Big tree, cut at the base",
    job: "Tree service",
  },
  {
    ...PHOTOS.driveway,
    title: "New concrete driveway",
    job: "Concrete",
    position: "50% 70%",
  },
  {
    ...PHOTOS.steps,
    title: "Stone steps, before and after",
    job: "Cleaning",
  },
  {
    ...PHOTOS.lift,
    title: "Lift work in the back yard",
    job: "Tree service",
    position: "50% 92%",
  },
  { ...PHOTOS.stripedLawn, title: "Fresh cut", job: "Lawn care" },
  { ...PHOTOS.leafTrailer, title: "Fall clean up at a commercial property", job: "Janesville, Wisconsin", position: "50% 60%" },
  { ...PHOTOS.shower, title: "Walk-in shower", job: "Remodeling" },
];

export const WALL_STEPS: (Photo & { caption: string })[] = [
  {
    src: "/photos/wall1.jpg",
    alt: "The old, dark timber wall behind a white house",
    caption: "Before",
  },
  {
    src: "/photos/wall4.jpg",
    alt: "The new timber wall being built along the side of the house, with the ground dug out behind it",
    caption: "During",
  },
  {
    src: "/photos/wall2.jpg",
    alt: "The new timber wall in place, with a white drain pipe at its base",
    caption: "Wall up, drain in",
  },
];

export const VIDEOS = [
  { title: "Concrete job", url: "https://www.facebook.com/share/r/1Dz9Qo3YTY/" },
  { title: "Bark blower, video 1", url: "https://www.facebook.com/share/v/1AZiN4xJQL/" },
  { title: "Bark blower, video 2", url: "https://www.facebook.com/share/v/1Gw7Ft8k56/" },
];

/** What the site adds to a role from the CRM: a photo, and the service card that gets a "We're hiring" tag. */
export const ROLE_EXTRAS: Record<string, { service?: string; photo?: Photo }> = {
  landscaping: { service: "Landscaping and lawns", photo: PHOTOS.stripedLawn },
  snow: { service: "Snow removal", photo: PHOTOS.plowBlade },
  "lawn-care": { service: "Landscaping and lawns", photo: PHOTOS.mowedLawn },
  trees: { service: "Tree service", photo: PHOTOS.treetop },
  concrete: { service: "Concrete", photo: PHOTOS.patio },
  carpentry: { service: "Decks, fences and carpentry", photo: PHOTOS.deck },
  remodeling: { service: "Home remodeling", photo: PHOTOS.kitchen },
};

export const REVIEWS = [
  {
    job: "Tree removal",
    quote:
      "The crew was the best! They went above and beyond removing my massive tree. Clean up was amazing! I would recommend them to EVERYONE, hands down!",
    name: "Dana Pearson",
  },
  {
    job: "Remodeling",
    quote:
      "Had an entire kitchen remodel done, couldn't be happier with the results. He gave me everything I asked for. Great group of guys.",
    name: "Terra Marie",
  },
  {
    job: "Decks",
    quote:
      "This company is very professional, great quality of work and takes pride in every aspect of work that is performed. All the plans and expenses were reviewed in detail.",
    name: "Linda Brien",
  },
  {
    job: "Concrete",
    quote: "Tore out and replaced our retaining wall and installed a cement patio. Did an excellent job.",
    name: "Mike Butler",
  },
  {
    job: "Ceilings",
    quote:
      "Frank and his crew did an excellent job installing knotty pine tongue and groove on our ceilings. Very pleased with the craftsmanship and end result, looks beautiful.",
    name: "Shari Replogle",
  },
  {
    job: "Snow",
    quote:
      "They also have handled my snow removal for the past 4 years, and I appreciate waking up for work after it snows all night to see that Frank and his team have already been there.",
    name: "Abbie Pro",
  },
  {
    job: "Clean up",
    quote:
      "Fixed the outdoor lights, removed unsightly tree stumps, cleared a nearly 1/2 acre lot of brush and weeds as well as old fallen trees. Amazing do-it-all team!",
    name: "Mike Cascio",
  },
  {
    job: "Firewood",
    quote:
      "Purchased firewood from Frank. The wood that was delivered was perfect! Highly recommend doing business with him! He really stands behind his word.",
    name: "Living Waterz",
  },
  {
    job: "Gutters and house washing",
    quote: "Great service and price to clean gutters and wash house.",
    name: "Mary H, on the Better Business Bureau site",
  },
];

/** The prices are base prices from Frank, December 2026. Always say that we look at the property first. */
export const QUESTIONS = [
  {
    question: "How much will my job cost?",
    answer:
      "It depends on the size of the job and what is there now, so we come and look, then give you an estimate. The estimate is free.",
  },
  {
    question: "How much is lawn mowing?",
    answer:
      "Most visits start around $60. That includes weed whacking, and blowing off the driveway and the deck or patio. It is a base price: we look at your yard before we give you the actual price.",
  },
  {
    question: "How much is it to plow my driveway?",
    answer:
      "The base price for one visit, salt included, is around $55 for a two-car driveway and around $75 for a three-car driveway. We look at your driveway before we give you the actual price.",
  },
  {
    question: "How much does it cost to take down a tree?",
    answer:
      "It depends on where the tree stands. The same tree can cost hundreds in an open field, or thousands over a house. The more it hangs over, like power lines, fences or a roof, the bigger the risk. So we have to see it first.",
  },
  {
    question: "How much does concrete cost?",
    answer:
      "We come out, measure, and sit down with you to talk about the price. The real size is often different from the guess: 200 square feet can turn out to be 400. We do flat work, in regular concrete or colored stamped concrete, which is custom work. We do not do foundations.",
  },
  {
    question: "What should I have ready when I call?",
    answer: "Your address, a few words about the job, and photos if you have them. You can text the photos to us.",
  },
  {
    question: "Do you take small jobs?",
    answer: "Yes. We trim one branch or take down the whole tree, and we redo one room or the whole house.",
  },
  {
    question: "Who gets the permits?",
    answer: "We do. If your job needs a permit, we pull it for you.",
  },
  {
    question: "Are you licensed and insured?",
    answer: "Yes, we are licensed and insured.",
  },
  {
    question: "Can I see my deck before you build it?",
    answer: "Yes. We design it in 3D, with the colors and railings, so you can see it before you decide.",
  },
  {
    question: "Is there a warranty?",
    answer: "That depends on the job. Some have one and some do not, so ask us when we give you the estimate.",
  },
  {
    question: "Can you handle my snow all winter?",
    answer: "Yes, for homes and businesses. Ask us for a snow contract, best in the fall before the first snow.",
    link: { href: "/snow-contracts", text: "Snow contracts" },
  },
];

export const SHOW_PHOTOS: Photo[] = [
  {
    src: "/photos/home-show.jpg",
    alt: "The All In One tent at an indoor home show, with a board of job photos in front",
  },
  {
    src: "/photos/home-show-booth.jpg",
    alt: "Inside the tent, with banners for landscaping, concrete and remodeling and a boxed fire pit to win",
  },
  { src: "/photos/home-show-table.jpg", alt: "All In One can coolers and business cards on the table" },
];

export const HISTORY = [
  { when: "First", what: "Landscaping" },
  { when: "Then", what: "Tree work" },
  { when: "Next", what: "Concrete" },
  { when: "About 7 years in", what: "Home remodeling" },
  { when: "Today", what: "We do it all" },
];
