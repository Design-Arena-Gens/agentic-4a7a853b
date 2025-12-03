import { ReactNode } from "react";

export function Step({
  number,
  title,
  children,
}: {
  number: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="step">
      <div className="step-number" aria-hidden>
        {number}
      </div>
      <div className="step-body">
        <h3>
          Step {number}. {title}
        </h3>
        <div className="step-content">{children}</div>
      </div>
    </section>
  );
}

