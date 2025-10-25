import { useContext, useMemo } from "react";
import { WatchListContext } from "../context/watch-list.context";
import { Badge } from "../components/ui/Badge";
import { Carrousel } from "../components/ui/Carrousel";

export const PendingCarrousel = () => {
  const { list } = useContext(WatchListContext);

  const pending = useMemo(
    () => list.filter((item) => item.status === "idle"),
    [list]
  );

  return (
    <Carrousel title="Pendientes de ver">
      {pending.map((content) => (
        <article className="relative" key={content.name}>
          <img
            className="w-40 aspect-2/3 brightness-50"
            src={content.image}
            title={content.name}
            loading="lazy"
          />
          <Badge className="absolute bottom-1 left-1" status={content.status} />
        </article>
      ))}
    </Carrousel>
  );
};
