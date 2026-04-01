import { ComponentProps, ReactNode } from "react";
import { emptyStateVariants } from "./empty-state-variants";

// ─── EmptyState ─────────────────────────────────────────────────────────────

export type EmptyStateSize = "sm" | "md";

export type EmptyStateMascot =
  | "bored"
  | "dance"
  | "grin"
  | "music"
  | "social"
  | "welcome";

const MASCOT_SIZES: Record<EmptyStateSize, number> = {
  sm: 80,
  md: 120,
};

export type EmptyStateProps = ComponentProps<"div"> & {
  /**
   * Heading text displayed below the mascot.
   */
  title: string;
  /**
   * Supporting detail text below the title.
   */
  description?: string;
  /**
   * TV mascot illustration rendered above the title.
   * @default "bored"
   */
  mascot?: EmptyStateMascot;
  /**
   * Optional call-to-action rendered below the description.
   */
  action?: ReactNode;
  /**
   * Controls overall spacing and type scale.
   * @default "md"
   */
  size?: EmptyStateSize;
};

/**
 * Placeholder UI shown when a list, table, or section has no content.
 * Uses the tv-mascot SVG illustrations from /public/tv-mascot/.
 */
export function EmptyState(props: EmptyStateProps) {
  const {
    title,
    description,
    mascot = "bored",
    action,
    size = "md",
    className,
    ...rest
  } = props;

  const slots = emptyStateVariants({ size });
  const imgSize = MASCOT_SIZES[size];

  return (
    <div className={slots.root({ className })} {...rest}>
      <div className={slots.mascotWrap()}>
        <img
          src={`/tv-mascot/${mascot}.svg`}
          alt=""
          width={imgSize}
          height={imgSize}
          aria-hidden="true"
        />
      </div>
      <div className={slots.title()}>{title}</div>
      {description && <div className={slots.description()}>{description}</div>}
      {action && <div className={slots.action()}>{action}</div>}
    </div>
  );
}
