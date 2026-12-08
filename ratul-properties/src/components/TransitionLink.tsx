import React from "react";
import { useTransitionNavigate } from "../motion/PageTransition";

interface Props extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

export default function TransitionLink({
  to,
  onClick,
  children,
  ...rest
}: Props) {
  const go = useTransitionNavigate();

  return (
    <a
      href={to}
      onClick={(e) => {
        if (
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey ||
          e.button !== 0
        ) {
          return;
        }
        e.preventDefault();
        onClick?.(e);
        go(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
