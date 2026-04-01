import { tv } from "tailwind-variants";

export const emptyStateVariants = tv({
  slots: {
    root: "flex flex-col items-center justify-center text-center",
    mascotWrap: "mb-4",
    title: "font-semibold text-grey-900 dark:text-grey-100",
    description: "text-grey-500 dark:text-grey-400",
    action: "pt-4",
  },
  variants: {
    size: {
      sm: {
        root: "py-8 px-4",
        title: "text-base",
        description: "text-xs pt-2",
      },
      md: {
        root: "py-12 px-6",
        title: "text-lg",
        description: "text-sm pt-2",
      },
    },
  },
  defaultVariants: {
    size: "md",
  },
});
