import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { useScroll } from "../layout/SmoothScroll";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: `#${string}`; onNavigate?: () => void };

/** In-page link: smooth scroll via Lenis, then moves keyboard focus to the target section. */
export function ScrollLink({ href, onNavigate, onClick, children, ...rest }: Props) {
  const { scrollTo } = useScroll();

  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;
    e.preventDefault();
    history.replaceState(null, "", href);
    const go = () => {
      scrollTo(target);
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    };
    if (onNavigate) {
      // Let the caller close its overlay and release the scroll lock first.
      onNavigate();
      setTimeout(go, 0);
    } else {
      go();
    }
  };

  return (
    <a href={href} onClick={handle} {...rest}>
      {children}
    </a>
  );
}
