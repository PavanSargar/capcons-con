import * as React from "react"
import { Loader2Icon } from "lucide-react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const customButtonVariants = cva(
  "cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all disabled:pointer-events-none disabled:opacity-50 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 text-[14px] lg:text-[20px] rounded-[30px] px-[18px] py-[12px]",
  {
    variants: {
      variant: {
        primary: 
          "bg-[#C6F806] text-[#2E134D] hover:bg-[#C6F806]/90 focus-visible:ring-[#C6F806]/50",
        secondary: 
          "bg-[#39089D] text-white font-medium px-[24px] py-[10px] lg:px-[40px] lg:py-[20px] hover:bg-[#39089D]/90 focus-visible:ring-[#39089D]/50",
        ghost: 
          "text-white bg-transparent hover:bg-white/10 focus-visible:ring-white/20",
        outlined: 
          "bg-transparent border-2 border-[#8E2784] text-[#8E2784] hover:bg-[#8E2784]/10 focus-visible:ring-[#8E2784]/50",
      },
      size: {
        default: "px-[18px] py-[12px]",
        sm: "px-[12px] py-[8px] text-[12px] lg:text-[16px]",
        lg: "px-[24px] py-[16px] text-[16px] lg:text-[24px]",
        xl: "px-[32px] py-[20px] text-[18px] lg:text-[28px]",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
)

export interface CustomButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof customButtonVariants> {
  asChild?: boolean
  isLoading?: boolean
}

const CustomButton = React.forwardRef<HTMLButtonElement, CustomButtonProps>(
  ({ className, variant, size, asChild = false, isLoading = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(customButtonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
        disabled={isLoading}
        {...(isLoading && {
          children: (
            <>
              <Loader2Icon className="animate-spin" />
              {props.children}
            </>
          ),
        })}
      />
    )
  }
)
CustomButton.displayName = "CustomButton"

export { CustomButton, customButtonVariants }
