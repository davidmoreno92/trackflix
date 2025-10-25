import { createContext } from "react";

import type { WatchListType, WatchListTypes } from "./watch-list.types";

const defaultWatchListValue: {
  list: WatchListType;
  filterSelected?: WatchListTypes;
  filter: (type: WatchListTypes) => void;
  unFilter: () => void;
} = {
  list: [],
  filterSelected: undefined,
  filter: () => {},
  unFilter: () => {},
};

export const WatchListContext = createContext(defaultWatchListValue);
