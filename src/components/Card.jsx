import { forwardRef } from "react";
import Link from "next/link";

const Card = forwardRef(
  (
    {
      children,
      className = "",
      as = "div",
      href,
      hover = false,
      padding = "p-6",
      ...props
    },
    ref
  ) => {
    const Component = href ? Link : as;

    const cardProps = {
      ref,
      className: `
        bg-white border border-stone-100 rounded-xl overflow-hidden
        ${hover ? "hover:shadow-xl hover:border-stone-300 hover:-translate-y-1 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" : ""}
        ${className}
      `,
      ...(href ? { href } : {}),
      ...props
    };

    return (
      <Component {...cardProps}>
        <div className={padding}>{children}</div>
      </Component>
    );
  }
);

Card.displayName = "Card";

export default Card;