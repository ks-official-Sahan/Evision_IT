import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

// Pill buttons: 48px tall, 24px side padding, 17px semibold label, icon 10px from label.
// Press answers on touch-down (scale .97, 120ms); hover is gated to fine pointers.
const buttonVariants = cva(
  "inline-flex select-none items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-semibold transition-[transform,background-color,color,border-color,box-shadow] duration-150 ease-[var(--ease-out)] active:scale-[0.97] active:duration-100 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-[18px] shrink-0 [&_svg]:shrink-0 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.18),0_1px_2px_rgb(10_22_101/0.18),0_6px_16px_-6px_rgb(10_22_101/0.35)] dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_0_24px_-4px_rgb(111_214_244/0.45)] [@media(hover:hover)]:hover:bg-primary/90",
        destructive:
          "bg-destructive text-white [@media(hover:hover)]:hover:bg-destructive/90",
        outline:
          "border border-foreground/45 bg-transparent text-foreground shadow-[var(--edge-lit)] [@media(hover:hover)]:hover:bg-field",
        secondary:
          "bg-secondary text-secondary-foreground [@media(hover:hover)]:hover:bg-secondary/80",
        ghost: "[@media(hover:hover)]:hover:bg-field",
        link: "rounded-none text-primary underline-offset-4 [@media(hover:hover)]:hover:underline active:scale-100",
      },
      size: {
        default: "h-12 px-6 text-[17px]",
        sm: "h-10 gap-2 px-4 text-[15px]",
        lg: "h-14 px-7 text-[17px]",
        icon: "size-12",
        "icon-sm": "size-10",
        "icon-lg": "size-14",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
