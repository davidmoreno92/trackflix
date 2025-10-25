import classNames from "classnames";
import type { Content } from "../../types/Content";

export const Badge = ({
  status,
  className,
}: {
  status: Content["status"];
  className: string;
}) => {
  const commonStyle = `${className} px-1.5 rounded text-black text-uppercase`;

  if (status === "idle")
    return (
      <span className={classNames(commonStyle, "bg-yellow-600")}>
        Pendiente
      </span>
    );
  if (status === "watched")
    return (
      <span className={classNames(commonStyle, "bg-green-600")}>Visto</span>
    );
  if (status === "watching")
    return (
      <span className={classNames(commonStyle, "bg-green-800")}>Viendo</span>
    );
};
