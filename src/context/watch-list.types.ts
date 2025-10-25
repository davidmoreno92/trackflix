import type { Movie } from "../types/Movie";
import type { Other } from "../types/Other";
import type { Serie } from "../types/Serie";
import type { WatchListTypes } from "./watch-list.const";

export type WatchListType = (Movie | Serie | Other)[];

export type WatchListTypes =
  (typeof WatchListTypes)[keyof typeof WatchListTypes];
