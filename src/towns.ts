import { type Photo, PHOTOS } from "@/content";

/** One page for each town we serve. The permit notes come from each town's own website, checked on 2026-12-28. */
export type Town = {
  slug: string;
  name: string;
  intro: string;
  photo: Photo;
  permits: { text: string[]; source: string; url: string };
};

export const TOWN_PAGES: Town[] = [
  {
    slug: "poplar-grove-il",
    name: "Poplar Grove",
    intro:
      "Poplar Grove is one of the Boone County towns we work in, along with Caledonia and Belvidere. Call us for one job or for the whole list.",
    photo: PHOTOS.mowedLawn,
    permits: {
      text: [
        "The village wants a permit for a new or replaced driveway, a patio over 120 square feet, siding over 100 square feet, a retaining wall over 48 inches, and most deck work.",
        "You do not need one for landscaping that leaves the slope of the ground alone, for taking down a tree on your own land, or for new gutters, soffit and fascia.",
      ],
      source: "Village of Poplar Grove, when a permit is not required",
      url: "https://www.poplargrove-il.gov/sites/default/files/fileattachments/building_and_code/page/7062/when_a_permit_is_not_required_-_final_8.29.23.pdf",
    },
  },
  {
    slug: "caledonia-il",
    name: "Caledonia",
    intro:
      "Caledonia is a small Boone County village between Poplar Grove and Roscoe, and we work in all three. Yard, trees, concrete or the house itself, it is one call.",
    photo: PHOTOS.oak,
    permits: {
      text: [
        "The village has an outside company, B&F Construction Code Services, handle permits for bigger work such as decks, porches, additions, sheds and detached garages.",
        "Fences and new windows go through the village itself, and may or may not need a permit, so ask before you start.",
      ],
      source: "Village of Caledonia, building permits",
      url: "https://villageofcaledonia.com/building-permits-1",
    },
  },
  {
    slug: "rockford-il",
    name: "Rockford",
    intro:
      "We work on homes and business properties in Rockford, from a single tree to a whole kitchen, and we plow and salt in the winter.",
    photo: PHOTOS.patio,
    permits: {
      text: [
        "Every fence in Rockford needs a permit. The limit is 4 feet high in the front yard and 6 feet at the side and back, and a front fence cannot be chain link.",
        "The city also wants a building permit before you build, change or repair a structure larger than 120 square feet.",
      ],
      source: "City of Rockford, fencing",
      url: "https://cdn.rockfordil.gov/247/Fencing",
    },
  },
  {
    slug: "roscoe-il",
    name: "Roscoe",
    intro:
      "Roscoe is in Winnebago County, just north of Machesney Park, and we do outdoor work and remodeling in both.",
    photo: PHOTOS.deck,
    permits: {
      text: [
        "Inside the village, decks, garages, sheds and pools need a zoning permit, and driveways have a permit of their own.",
        "Not sure if you are inside the village? Look at your property tax bill. If it does not list the Village of Roscoe, you ask Winnebago County instead.",
      ],
      source: "Village of Roscoe, licenses and permits",
      url: "https://www.roscoeil.gov/license-and-permits",
    },
  },
  {
    slug: "belvidere-il",
    name: "Belvidere",
    intro:
      "Belvidere is the county seat of Boone County, a short drive south of Poplar Grove. We take on homes and business properties there, inside and out.",
    photo: PHOTOS.garageAfter,
    permits: {
      text: [
        "The city lists fences, decks, driveways, patios, siding and remodeling as work that may need a permit.",
        "It asks you to call the Building Department at 815-547-7177 before you start, to find out about your project.",
      ],
      source: "City of Belvidere, Building Department",
      url: "https://www.belvidereil.gov/building/",
    },
  },
  {
    slug: "loves-park-il",
    name: "Loves Park",
    intro:
      "Loves Park sits between Rockford and Machesney Park, and we work in all three. Tell us what needs doing and we will come and look.",
    photo: PHOTOS.kitchen,
    permits: {
      text: [
        "The city's Building Department gives out permits for building, remodeling and tearing down structures, and it has a separate form for fences.",
        "For a deck, driveway or patio, ask the Building Department first, at 815-654-5033.",
      ],
      source: "City of Loves Park, Building Department",
      url: "https://cityoflovespark.com/departments/building/",
    },
  },
  {
    slug: "machesney-park-il",
    name: "Machesney Park",
    intro:
      "Machesney Park is between Loves Park and Roscoe in Winnebago County. We do driveways, decks, yards, trees and remodeling there, and snow in the winter.",
    photo: PHOTOS.driveway,
    permits: {
      text: [
        "Fences, decks and driveways each need a permit here. Fences can be 4 feet high in the front yard and 6 feet at the side and back.",
        "New siding of the same size, kitchen cabinets, countertops and flooring do not need one. Plumbing and electrical work do.",
      ],
      source: "Village of Machesney Park, permits and fees",
      url: "https://machesneypark.org/community_development/building/permits___fees1.php",
    },
  },
];
