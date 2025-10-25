import { useContext, useMemo } from "react";
import { WatchListContext } from "../context/watch-list.context";
import { Badge } from "../components/ui/Badge";
import { Carrousel } from "../components/ui/Carrousel";

export const WatchingCarrousel = () => {
  const { list } = useContext(WatchListContext);

  const watching = useMemo(
    () => list.filter((item) => item.status === "watching"),
    [list]
  );

  return (
    <Carrousel title="Viendo ahora">
      {watching.map((content) => (
        <article className="relative" key={content.name}>
          <img
            className="w-40 aspect-2/3"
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
