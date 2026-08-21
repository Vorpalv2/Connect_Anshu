export type Post = {
  title: string;
  excerpt: string;
  category: string;
  date: string;
  swatch: "coral" | "lime" | "plum";
};

export const ticker = [
  "Slow Mornings",
  "City Wandering",
  "Reading Piles",
  "Kitchen Experiments",
  "Small Joys",
];

export const featured = {
  tag: "This Week",
  title: "What I learned from three weeks of cooking without a recipe",
  excerpt:
    "A running log of kitchen experiments, near-disasters, and the one pasta dish I now make from memory. Turns out the second-guessing was the problem all along.",
  date: "July 24, 2026",
  readTime: "7 min read",
  category: "Kitchen",
};

export const posts: Post[] = [
  {
    title: "Getting pleasantly lost on a Tuesday afternoon",
    excerpt:
      "No map, no plan, just a good pair of shoes and three hours to kill before dinner.",
    category: "City Wandering",
    date: "July 21, 2026",
    swatch: "coral",
  },
  {
    title: "Five books I keep pushing on my friends",
    excerpt:
      "None of them are new releases. All of them rearranged something in my head.",
    category: "Reading",
    date: "July 16, 2026",
    swatch: "lime",
  },
  {
    title: "The 6am habit I didn't think would stick",
    excerpt:
      "Three months in, and it's less about discipline than I expected it to be.",
    category: "Slow Living",
    date: "July 9, 2026",
    swatch: "plum",
  },
  {
    title: "A love letter to the humble sheet pan dinner",
    excerpt:
      "One pan, minimal cleanup, maximum smugness. Here's my current rotation.",
    category: "Kitchen",
    date: "June 30, 2026",
    swatch: "coral",
  },
  {
    title: "An incomplete list of things that made this month better",
    excerpt:
      "A new pen, a stranger's good playlist, and a plant that finally stopped dying.",
    category: "Small Joys",
    date: "June 22, 2026",
    swatch: "plum",
  },
  {
    title: "Notes from a very unglamorous weekend trip",
    excerpt:
      "Missed trains, questionable weather, and somehow still the highlight of my summer.",
    category: "City Wandering",
    date: "June 14, 2026",
    swatch: "lime",
  },
];
