import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/icons";
import type { IconName } from "@/content/types";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-content px-4 sm:px-6 lg:px-10", className)}>{children}</div>;
}

export function Section({
  id,
  index,
  eyebrow,
  title,
  description,
  actions,
  children,
  className,
}: {
  id: string;
  index?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={title ? headingId : undefined}
      className={cn("relative scroll-mt-16 border-t border-border py-14 sm:py-20", className)}
    >
      <Container>
        {(eyebrow || title || actions) && (
          <header className="mb-8 grid gap-5 border-b border-border pb-6 lg:mb-12 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-3xl">
              {(index || eyebrow) && (
                <div className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em]">
                  {index && (
                    <span className="border border-accent bg-accent px-2 py-0.5 font-semibold text-accent-foreground">
                      {index}
                    </span>
                  )}
                  {eyebrow && <span className="text-muted">{"// "} {eyebrow}</span>}
                </div>
              )}
              {title && (
                <h2
                  id={headingId}
                  className="font-display text-3xl font-bold uppercase leading-[0.98] tracking-tight text-foreground sm:text-5xl"
                >
                  {title}
                </h2>
              )}
              {description && <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{description}</p>}
            </div>
            {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
          </header>
        )}
        {children}
      </Container>
    </section>
  );
}

export function Tag({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: "neutral" | "accent" | "blue" | "violet";
  className?: string;
}) {
  const toneClass = {
    neutral: "border-border bg-elevated text-muted",
    accent: "border-accent/60 bg-accent/10 text-accent",
    blue: "border-blue/60 bg-blue/10 text-blue",
    violet: "border-violet/60 bg-violet/10 text-violet",
  }[tone];

  return (
    <span
      className={cn(
        "inline-flex items-center border px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider",
        toneClass,
        className,
      )}
    >
      {children}
    </span>
  );
}

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  icon?: IconName;
  external?: boolean;
  className?: string;
  ariaLabel?: string;
  onClick?: () => void;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  icon,
  external,
  className,
  ariaLabel,
  onClick,
}: ButtonLinkProps) {
  const styles = {
    primary: "brutal-btn-primary px-5 py-3 text-xs",
    secondary: "brutal-btn-secondary px-5 py-3 text-xs",
    ghost:
      "inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted hover:text-accent transition-colors px-2 py-2",
  }[variant];

  const classes = cn("group inline-flex items-center justify-center gap-2.5", styles, className);

  const content = (
    <>
      {children}
      {icon && (
        <Icon
          name={icon}
          width={14}
          height={14}
          className="transition-transform duration-150 group-hover:translate-x-0.5"
        />
      )}
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer noopener"
        aria-label={ariaLabel}
        onClick={onClick}
        className={classes}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} aria-label={ariaLabel} onClick={onClick} className={classes}>
      {content}
    </Link>
  );
}
