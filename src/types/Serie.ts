import type { Content } from "./Content";

export type Serie = Content & {
  seasons: Season[];
};

export type Season = {
  id: number;
  name: string;
  image: string;
};
