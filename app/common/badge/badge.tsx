import { ComponentProps } from "react";
import { tv } from "tailwind-variants";
import { always } from "../../utils/classname-helpers";

export type BadgeColor =
  | "violet"
  | "teal"
  | "rose"
  | "cyan"
  | "amber"
  | "lime"
  | "fuchsia"
  | "sky"
  | "orange"
  | "emerald";

export const BADGE_COLORS: BadgeColor[] = [
  "violet",
  "teal",
  "rose",
  "cyan",
  "amber",
  "lime",
  "fuchsia",
  "sky",
  "orange",
  "emerald",
];

export type BadgeProps = ComponentProps<"div"> & {
  intent?: "success" | "grey" | "primary" | "danger" | "warning" | "info";
  /** Decorative color — for categorical labelling (e.g. genres). Overrides `intent`. */
  color?: BadgeColor;
  size?: "sm" | "md" | "lg";
  circle?: boolean;
  round?: boolean;
};

export function Badge(props: BadgeProps) {
  const {
    children,
    className,
    circle,
    size = "md",
    intent = "grey",
    color,
    ...rest
  } = props;
  return (
    <div
      className={tv({
        base: always(
          "inline-flex items-center rounded-full px-2 py-1 text-xs",
          className,
        ),
        variants: {
          intent: {
            success:
              "bg-success-100 text-success-700 dark:bg-success-900 dark:text-success-200",
            grey: "bg-grey-100 text-grey-700 dark:bg-grey-800 dark:text-grey-200",
            primary:
              "bg-primary-100 text-primary-700 dark:bg-primary-800 dark:text-primary-200",
            danger:
              "bg-danger-100 text-danger-700 dark:bg-danger-900 dark:text-danger-200",
            warning:
              "bg-warning-100 text-warning-700 dark:bg-warning-800 dark:text-warning-200",
            info: "bg-info-100 text-info-700 dark:bg-info-900 dark:text-info-200",
          },
          color: {
            violet:
              "bg-violet-100/10 text-violet-700 dark:bg-violet-900/50 dark:text-violet-200",
            teal: "bg-teal-100/10 text-teal-700 dark:bg-teal-900/50 dark:text-teal-200",
            rose: "bg-rose-100/10 text-rose-700 dark:bg-rose-900/50 dark:text-rose-200",
            cyan: "bg-cyan-100/10 text-cyan-700 dark:bg-cyan-900/50 dark:text-cyan-200",
            amber:
              "bg-amber-100/10 text-amber-700 dark:bg-amber-900/50 dark:text-amber-200",
            lime: "bg-lime-100/10 text-lime-700 dark:bg-lime-900/50 dark:text-lime-200",
            fuchsia:
              "bg-fuchsia-100/10 text-fuchsia-700 dark:bg-fuchsia-900/50 dark:text-fuchsia-200",
            sky: "bg-sky-100/10 text-sky-700 dark:bg-sky-900/50 dark:text-sky-200",
            orange:
              "bg-orange-100/10 text-orange-700 dark:bg-orange-900/50 dark:text-orange-200",
            emerald:
              "bg-emerald-100/10 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-200",
          },
          solid: {
            true: "text-grey-10 border-none",
          },
          size: {
            sm: "h-5 text-xs leading-none",
            md: "h-6 text-xs leading-none",
            lg: "h-7 text-sm leading-none",
          },
          circle: {
            true: "justify-center rounded-full p-0",
          },
        },
        compoundVariants: [
          {
            circle: true,
            size: "sm",
            class: "size-5",
          },
          {
            circle: true,
            size: "md",
            class: "size-6",
          },
          {
            circle: true,
            size: "lg",
            class: "size-8",
          },
        ],
      })({ intent: color ? undefined : intent, color, size, circle })}
      {...rest}
    >
      {children}
    </div>
  );
}
