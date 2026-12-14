import { Link } from "react-router";
import { motion as Motion, useReducedMotion } from "motion/react";

import {
  FiArrowUpRight,
  FiChevronRight,
} from "react-icons/fi";

export default function HubLink({
  title,
  description,
  icon: Icon,
  href,
  to,
  variant = "default",
  iconColor,
}) {
  const reducirMovimiento = useReducedMotion();

  const isExternal = Boolean(href);
  const isPrimary = variant === "primary";

  const baseStyles = `
    group relative flex min-h-[76px] w-full
    items-center gap-4 overflow-hidden
    rounded-2xl border px-4 py-4
    text-left transition-colors duration-300
    focus-visible:outline-2
    focus-visible:outline-offset-4
    focus-visible:outline-amber-400
    sm:px-5
  `;

  const variantStyles = {
    primary: `
      border-amber-300/30
      bg-gradient-to-br
      from-[#F4D58A] via-[#D4AF65] to-[#B68A3D]
      text-black
      shadow-[0_8px_30px_rgba(212,175,101,0.15)]
      hover:brightness-110
    `,

    secondary: `
      border-amber-400/25
      bg-[#16130E]
      text-white
      hover:border-amber-400/60
      hover:bg-[#201A11]
    `,

    default: `
      border-white/10
      bg-[#141414]
      text-white
      hover:border-white/25
      hover:bg-[#1B1B1B]
    `,
  };

  const content = (
    <>
      {Icon && (
        <span
          aria-hidden="true"
          className={`
            flex h-12 w-12 shrink-0
            items-center justify-center
            rounded-xl text-2xl
            ${
              isPrimary
                ? "bg-black/10 text-black"
                : `bg-white/5 ${iconColor || "text-[#D4AF65]"}`
            }
          `}
        >
          <Icon />
        </span>
      )}

      <div className="min-w-0 flex-1">
        <span className="block text-[15px] font-bold sm:text-base">
          {title}
        </span>

        {description && (
          <span
            className={`
              mt-1 block text-xs leading-relaxed
              ${
                isPrimary
                  ? "text-black/75"
                  : "text-neutral-400"
              }
            `}
          >
            {description}
          </span>
        )}
      </div>

      <span
        aria-hidden="true"
        className={`
          shrink-0 text-xl
          transition-transform duration-300
          group-hover:translate-x-1
          ${
            isPrimary
              ? "text-black/70"
              : "text-neutral-400"
          }
        `}
      >
        {isExternal ? (
          <FiArrowUpRight />
        ) : (
          <FiChevronRight />
        )}
      </span>
    </>
  );

  const className = `
    ${baseStyles}
    ${variantStyles[variant] || variantStyles.default}
  `;

  return (
    <Motion.div
      initial={
        reducirMovimiento
          ? false
          : { opacity: 0, y: 14 }
      }
      animate={{
        opacity: 1,
        y: 0,
      }}
      whileHover={
        reducirMovimiento
          ? undefined
          : { y: -3 }
      }
      whileTap={
        reducirMovimiento
          ? undefined
          : { scale: 0.98 }
      }
      transition={{
        duration: reducirMovimiento ? 0 : 0.35,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {isExternal ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={className}
        >
          {content}
        </a>
      ) : (
        <Link
          to={to}
          className={className}
        >
          {content}
        </Link>
      )}
    </Motion.div>
  );
}