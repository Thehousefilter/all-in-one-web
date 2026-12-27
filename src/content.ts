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

export const JOB_TYPES = [
  "Trees",
  "Concrete",
  "Landscaping",
  "Lawn care",
  "Carpentry",
  "Deck or fence",
  "Remodeling",
  "Snow removal",
  "Firewood",
  "Something else",
];

type Photo = { src: string; alt: string; position?: string };

export const SERVICES: { title: string; text: string; photo?: Photo }[] = [
  {
    title: "Tree service",
    text: "Removal, trimming and stumps, from one branch to a whole tree.",
    photo: { src: "/photos/oak.jpg", alt: "A green lift in front of a very large oak tree, with a crew member and a trailer of logs on the street" },
  },
  {
    title: "Concrete",
    text: "Driveways, patios and stamped concrete, plus retaining walls.",
    photo: { src: "/photos/patio.jpg", alt: "A finished gray stamped concrete patio behind a white house" },
  },
  {
    title: "Landscaping and lawns",
    text: "Mowing, spring and fall clean up, drainage, ponds and planting beds.",
    photo: { src: "/photos/drain2.jpg", alt: "A small block wall and a bed of round stones beside a driveway" },
  },
  {
    title: "Home remodeling",
    text: "Kitchens, ceilings, additions and other inside work.",
    photo: { src: "/photos/kitchen.jpg", alt: "A white kitchen with a stone-top island, four stools and lights under the cabinets" },
  },
  {
    title: "Decks, fences and carpentry",
    text: "New decks, railings, stairs and fences, and refinishing for older ones.",
    photo: { src: "/photos/deck.jpg", alt: "A finished brown deck with white posts and black railings along the back of a house" },
  },
  { title: "Snow removal", text: "Driveways and walkways plowed, cleared and salted through the winter." },
  {
    title: "Firewood",
    text: "Split firewood for sale. Call or text us to ask about it.",
    photo: { src: "/photos/firewood.jpg", alt: "Long rows of split and stacked firewood beside evergreen trees" },
  },
];

export const GALLERY: (Photo & { title: string; job: string; size?: "big" })[] = [
  {
    src: "/photos/stones.jpg",
    alt: "A stone path by a pool, with the left stones dirty and the right stones cleaned",
    title: "Stone path, before and after",
    job: "Cleaning",
    size: "big",
  },
  {
    src: "/photos/treetop.jpg",
    alt: "A worker in a lift at the very top of a tall tree",
    title: "Up in the treetop",
    job: "Tree service",
  },
  {
    src: "/photos/stump.jpg",
    alt: "A very wide tree trunk cut close to the ground",
    title: "Big tree, cut at the base",
    job: "Tree service",
  },
  {
    src: "/photos/drain1.jpg",
    alt: "A driveway edge dug up around a drain pipe, with marker flags",
    title: "Driveway drain",
    job: "Drainage",
    position: "50% 88%",
  },
  {
    src: "/photos/steps.jpg",
    alt: "Stone steps with the bottom step dirty and the upper steps cleaned",
    title: "Stone steps, before and after",
    job: "Cleaning",
  },
  {
    src: "/photos/lift.jpg",
    alt: "A yellow lift raising a worker beside a tall tree",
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

export const GRASS_JOB: (Photo & { caption: string })[] = [
  {
    src: "/photos/grass-before.jpg",
    alt: "Bare dirt around the base of a shopping center sign",
    caption: "Before",
  },
  {
    src: "/photos/grass-after.jpg",
    alt: "The same sign surrounded by a full green lawn",
    caption: "After",
  },
];

export const VIDEOS = [
  "https://www.facebook.com/share/r/1Dz9Qo3YTY/",
  "https://www.facebook.com/share/v/1AZiN4xJQL/",
  "https://www.facebook.com/share/v/1Gw7Ft8k56/",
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
