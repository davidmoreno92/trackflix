import type { FC } from "react";
import { PendingCarrousel } from "./PendingCarrousel";
import { WatchingCarrousel } from "./WatchingCarrousel";

export const WatchList: FC = () => {
  return (
    <main className="flex flex-col flex-1 gap-4">
      <PendingCarrousel />
      <WatchingCarrousel />
    </main>
  );
};
