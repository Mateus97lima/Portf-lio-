import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./CosmicButton.module.scss";

type BaseProps = {
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
  className?: string;
};

type ButtonVariantProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type AnchorVariantProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type CosmicButtonProps = ButtonVariantProps | AnchorVariantProps;

const SIZE_CLASSES: Record<NonNullable<BaseProps["size"]>, string> = {
  sm: "px-4 py-2 text-xs sm:text-sm",
  md: "px-6 py-3 text-sm sm:text-base",
  lg: "px-7 py-3.5 text-base",
};

/**
 * Botão ou link estilizado com gradiente de nebulosa e brilho sutil no hover.
 */
export function CosmicButton(props: CosmicButtonProps) {
  const {
    variant = "primary",
    size = "md",
    children,
    className = "",
    ...rest
  } = props;

  const classes = `${styles.button} ${styles[variant]} ${SIZE_CLASSES[size]} ${className}`.trim();

  if ("href" in props && props.href !== undefined) {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a className={classes} {...anchorProps} href={props.href}>
        <span className={styles.shimmer} aria-hidden="true" />
        <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      type={buttonProps.type ?? "button"}
      className={classes}
      {...buttonProps}
    >
      <span className={styles.shimmer} aria-hidden="true" />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </button>
  );
}
