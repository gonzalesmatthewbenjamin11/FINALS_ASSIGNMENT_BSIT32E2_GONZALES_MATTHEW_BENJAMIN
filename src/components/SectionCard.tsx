import type { ReactNode } from "react";

type SectionCardProps = {
  title: string;
  description?: string;
  children: ReactNode;
};

export function SectionCard({
  title,
  description,
  children,
}: SectionCardProps) {
  return (
    <section className="panel">
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
      <div>{children}</div>
    </section>
  );
}
