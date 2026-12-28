export const PHONE = "(815) 516-3716";
export const PHONE_LINK = "tel:+18155163716";
export const EMAIL = "allinonethebestone@gmail.com";
export const SITE_URL = "https://www.allinonehomepro.com";

// From the Google listing on 2026-12-27. Update these when the numbers change.
export const GOOGLE_RATING = "4.9";
export const GOOGLE_REVIEW_COUNT = 47;
export const GOOGLE_LISTING = "https://maps.google.com/?cid=18186691599626099657";

export const TOWNS = [
  "Poplar Grove",
  "Caledonia",
  "Rockford",
  "Roscoe",
  "Belvidere",
  "Loves Park",
  "Machesney Park",
];

// Farther away, so only for bigger jobs and business properties, not single lawns.
export const BIG_JOB_TOWN = "Janesville, Wisconsin";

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

type Photo = { src: string; alt: string; position?: string };

const PHOTOS = {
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
  firewood: { src: "/photos/firewood.jpg", alt: "Long rows of split and stacked firewood beside evergreen trees" },
} satisfies Record<string, Photo>;

type BeforeAfter = {
  title: string;
  text: string;
  before: Photo;
  /** Used instead of "Before" when the first photo was taken partway through. */
  beforeLabel?: string;
  after: Photo;
};

const GARAGE_JOB: BeforeAfter = {
  title: "From peeling paint to new siding",
  text: "New siding, soffit and fascia on a tired garage.",
  before: PHOTOS.garageBefore,
  after: PHOTOS.garageAfter,
};

const FASCIA_JOB: BeforeAfter = {
  title: "Rotted boards replaced",
  text: "The same garage, up at the roof edge.",
  before: PHOTOS.fasciaBefore,
  after: PHOTOS.fasciaAfter,
};

const DOOR_JOB: BeforeAfter = {
  title: "A front door you can see again",
  text: "Branches had grown across the door, so we cut them back.",
  before: PHOTOS.doorBefore,
  after: PHOTOS.doorAfter,
};

const BRICK_PATIO_JOB: BeforeAfter = {
  title: "A new patio behind a brick house",
  text: "From the fresh pour to the finished patio.",
  before: PHOTOS.brickPatioPour,
  beforeLabel: "During",
  after: PHOTOS.brickPatio,
};

const CULVERT_JOB: BeforeAfter = {
  title: "From bare pipe to finished culvert",
  text: "The black pipe is gone. The culvert now has a block retaining wall and river rock around it.",
  before: PHOTOS.drain,
  after: PHOTOS.rockBed,
};

const LAWN_JOB: BeforeAfter = {
  title: "From bare dirt to a full lawn",
  text: "New grass around a shopping center sign. We take care of business properties too.",
  before: PHOTOS.bareDirt,
  after: PHOTOS.newLawn,
};

export const BEFORE_AFTER_JOBS = [GARAGE_JOB, DOOR_JOB, LAWN_JOB, CULVERT_JOB];

type Service = {
  title: string;
  /** One line on the card. */
  text: string;
  /** Shown when the card is opened. */
  details: string[];
  /** The photo on the card. Without one the card is plain green. */
  card?: Photo;
  jobs?: BeforeAfter[];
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
    jobs: [BRICK_PATIO_JOB],
    photos: [PHOTOS.patio, PHOTOS.wallPatio, PHOTOS.wallBuild],
  },
  {
    title: "Landscaping and lawns",
    text: "Mowing, spring and fall clean up, mulch, drainage, ponds and planting beds.",
    details: [
      "This is where All In One started. We mow, clean up in spring and fall, plant beds, put in new lawns, fix drainage and clean stone.",
      "We also run a BB 302 bark blower, a machine that blows mulch into place, even up very steep hills.",
    ],
    card: PHOTOS.rockBed,
    jobs: [CULVERT_JOB, LAWN_JOB],
    photos: [PHOTOS.stones, PHOTOS.steps],
  },
  {
    title: "Home remodeling",
    text: "Kitchens, ceilings, additions and other inside work.",
    details: [
      "We do full kitchen remodels, ceilings, additions and other work inside the house.",
      "Tell us what you want changed, and we will come and look at it with you.",
    ],
    card: PHOTOS.kitchen,
    photos: [PHOTOS.kitchen],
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
      "If yours is still solid but looks worn, ask us about refinishing it.",
    ],
    card: PHOTOS.deck,
    photos: [PHOTOS.deck, PHOTOS.fence],
  },
  {
    title: "Snow removal",
    text: "Driveways and walkways plowed, cleared and salted through the winter.",
    details: [
      "We plow driveways, clear walkways and put down salt through the winter.",
      "Call or text us with your address, and we will talk about what you need.",
    ],
    photos: [],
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
    ...PHOTOS.kitchen,
    title: "White kitchen, stone-top island",
    job: "Remodeling",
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
];

export const HISTORY = [
  { when: "First", what: "Landscaping" },
  { when: "Then", what: "Tree work" },
  { when: "Next", what: "Concrete" },
  { when: "About 7 years in", what: "Home remodeling" },
  { when: "Today", what: "We do it all" },
];
