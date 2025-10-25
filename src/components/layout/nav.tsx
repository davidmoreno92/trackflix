import { useContext } from "react";
import { Button } from "../ui/Button";
import { WatchListContext } from "../../context/watch-list.context";
import { WatchListTypes } from "../../context/watch-list.const";
import classNames from "classnames";

export const Nav = () => {
  const { filterSelected, filter, unFilter } = useContext(WatchListContext);

  return (
    <nav aria-label="Menú principal">
      <ul className="flex gap-4">
        <li>
          <Button
            className={classNames({ underline: !filterSelected })}
            onClick={() => unFilter()}
          >
            Todos
          </Button>
        </li>
        <li>
          <Button
            className={classNames({ underline: filterSelected === "SERIE" })}
            onClick={() => filter(WatchListTypes.SERIE)}
          >
            Series
          </Button>
        </li>
        <li>
          <Button
            className={classNames({ underline: filterSelected === "MOVIE" })}
            onClick={() => filter(WatchListTypes.MOVIE)}
          >
            Películas
          </Button>
        </li>
        <li>
          <Button
            className={classNames({ underline: filterSelected === "OTHER" })}
            onClick={() => filter(WatchListTypes.OTHER)}
          >
            Otros
          </Button>
        </li>
      </ul>
    </nav>
  );
};
