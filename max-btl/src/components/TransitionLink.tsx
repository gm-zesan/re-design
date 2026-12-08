import { type AnchorHTMLAttributes, type ReactNode } from "react";
import { useTransitionNavigate } from "../motion/PageTransition";

interface TransitionLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  children: ReactNode;
}

export default function TransitionLink({
  to,
  children,
  onClick,
  ...rest
}: TransitionLinkProps) {
  const go = useTransitionNavigate();

  return (
    <a
      href={to}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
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
