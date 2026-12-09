import { type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { playPageOut } from "../motion/PageTransition";
import { getLenis } from "../motion/SmoothScroll";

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
  const navigate = useNavigate();
  const { pathname, search } = useLocation();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return;
    }
    e.preventDefault();
    if (`${pathname}${search}` === to) {
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(0);
      else window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    playPageOut(() => {
      navigate(to);
      window.scrollTo(0, 0);
    });
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
