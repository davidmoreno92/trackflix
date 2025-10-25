import type { WatchListTypes } from "../context/watch-list.types";

export type Content = {
  date: Date;
  type: WatchListTypes;
  name: string;
  description: string;
  synopsis: string;
  image: string;
  seen: boolean;
  status: "watched" | "watching" | "idle";
};
