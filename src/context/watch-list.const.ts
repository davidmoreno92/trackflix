import type { WatchListType } from "./watch-list.types";

export const WatchListTypes = {
  MOVIE: "MOVIE",
  SERIE: "SERIE",
  OTHER: "OTHER",
} as const;

export const defaultWatchList: WatchListType = [
  {
    image:
      "https://image.api.playstation.com/vulcan/ap/rnd/202211/0711/qezXTVn1ExqBjVjR5Ipm97IK.png",
    name: "The Witcher",
    status: "idle",
    date: new Date(),
    description: "",
    seasons: [{ id: 1, image: "", name: "" }],
    seen: false,
    synopsis: "",
    type: "MOVIE",
  },
  {
    image: "https://pics.filmaffinity.com/stranger_things-875025085-large.jpg",
    name: "Stranger Things",
    status: "idle",
    date: new Date(),
    description: "",
    seasons: [{ id: 2, image: "", name: "" }],
    seen: false,
    synopsis: "",
    type: "SERIE",
  },
  {
    image:
      "https://image.api.playstation.com/vulcan/ap/rnd/202211/0711/qezXTVn1ExqBjVjR5Ipm97IK.png",
    name: "The Witcher",
    status: "watching",
    date: new Date(),
    description: "",
    seasons: [{ id: 1, image: "", name: "" }],
    seen: false,
    synopsis: "",
    type: "MOVIE",
  },
];
