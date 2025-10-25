import { useState, type FC, type ReactNode } from "react";
import type { WatchListType, WatchListTypes } from "./watch-list.types";
import { WatchListContext } from "./watch-list.context";
import { defaultWatchList } from "./watch-list.const";

export const WatchListProvider: FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [list, setList] = useState<WatchListType>(defaultWatchList);
  const [filterSelected, setFilterSelected] = useState<WatchListTypes>();

  const filter = (type: WatchListTypes) => {
    setList((list) => list.filter((item) => item.type === type));
    setFilterSelected(type);
  };

  const unFilter = () => {
    setFilterSelected(undefined);
  };

  return (
    <WatchListContext.Provider
      value={{ list, filter, unFilter, filterSelected }}
    >
      {children}
    </WatchListContext.Provider>
  );
};
