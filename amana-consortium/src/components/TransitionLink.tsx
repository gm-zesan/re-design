import { type MouseEvent } from "react";
import { Link, type LinkProps, useNavigate } from "react-router-dom";
import { coverIn, coverOut } from "../motion/PageTransition";

export default function TransitionLink({ to, onClick, children, ...rest }: LinkProps) {
  const navigate = useNavigate();

  const handleClick = async (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    await coverOut();
    navigate(to);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    coverIn();
  };

  return (
    <Link to={to} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
