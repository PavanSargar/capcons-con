import { Slot } from '@radix-ui/react-slot';

import * as React from 'react';

import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center justify-center rounded-[30px] border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden',
  {
    variants: {
      variant: {
        default:
          'border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90',
        secondary:
          'border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90',
        destructive:
          'border-transparent bg-destructive text-white [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60',
        outline:
          'text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground',
        'filter-filled':
          'flex px-5 py-2 justify-center items-center gap-[10px] bg-[#FF9C00] font-secondary text-white border-none text-xs lg:text-[15px] 3xl:text-[18px] lg:min-w-[36px] lg:h-[36px] 2xl:min-w-[56px] 2xl:h-[56px] md:py-[15px] lg:py-1 lg:px-3 xl:py-1 xl:px-3 2xl:py-2 2xl:px-4 transition-all duration-300 ease-in-out',
        'filter-outline':
          'flex px-5 py-2 justify-center items-center gap-[10px] font-secondary border-[#202020] bg-[rgba(64,14,77,0.05)] text-[#202020] font-normal text-xs lg:text-[15px] 3xl:text-[18px] lg:min-w-[36px] lg:h-[36px] 2xl:min-w-[56px] 2xl:h-[56px] md:py-[15px] lg:py-1 lg:px-3 xl:py-1 xl:px-3 2xl:py-2 2xl:px-4 transition-all duration-300 ease-in-out hover:bg-[rgba(64,14,77,0.10)] hover:border-[#FF9C00] lg:hover:bg-[rgba(64,14,77,0.10)] lg:hover:border-[#FF9C00]',
        blog: 'rounded-[20px] bg-[#F2EDED99] border-none px-6 py-2 text-primary gap-[10px]',
      },
      size: {
        default: '',
        sm: 'h-7 rounded-md px-2.5',
        lg: 'h-10 rounded-md px-5',
        filter: 'h-[56px] rounded-[30px] px-5',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface BadgeProps
  extends React.ComponentProps<'span'>,
    VariantProps<typeof badgeVariants> {
  asChild?: boolean;
}

function Badge({
  className,
  variant,
  size,
  asChild = false,
  children,
  ...props
}: BadgeProps) {
  const Comp = asChild ? Slot : 'span';

  return (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant, size }), className)}
      {...props}
    >
      {children}
    </Comp>
  );
}

export { Badge, badgeVariants };
