import type { ReactNode } from "react";

export const Carrousel = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => {
  return (
    <section className="flex flex-col gap-2">
      <h2>{title}</h2>
      <div className="flex gap-4 flex-nowrap">{children}</div>
    </section>
  );
};
