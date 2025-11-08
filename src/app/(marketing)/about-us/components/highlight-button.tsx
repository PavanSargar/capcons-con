import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const highlightButtonVariants = cva(
  "relative inline-flex flex-shrink-0 items-center justify-center rounded-[70px]",
  {
    variants: {
      variant: {
        primary: "h-[28px] lg:h-[59px] border-[2.88px] border-solid border-[#2E134D] bg-[#C6F806] px-2 py-3 w-fit lg:min-w-[200px]",
        secondary: "w-[199.849px] h-[28px] lg:h-[59.304px] border-[2.88px] border-solid border-white bg-[#FF9C00]",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  }
);

const highlightButtonInnerVariants = cva(
  "font-primary inline-flex flex-shrink-0 items-center justify-center rounded-[70px] text-center",
  {
    variants: {
      variant: {
        primary: "min-w-[140px] lg:min-w-[180.876px] h-[21px] lg:h-[45px] border-[2.16px] border-dashed border-[#2E134D] bg-[#C6F806] py-2 text-[#400E4D] [-webkit-text-stroke-color:#2E134D] [-webkit-text-stroke-width:0.72px]",
        secondary: "w-[140px] lg:w-[180.876px] h-[21px] lg:h-[45.113px] border-[2.16px] border-dashed border-white bg-[#FF9C00] px-[20px] lg:px-[50px] text-white [-webkit-text-stroke-color:white] [-webkit-text-stroke-width:0.72px]",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  }
);

interface HighlightButtonProps extends VariantProps<typeof highlightButtonVariants> {
  text: string;
  className?: string;
}

const HighlightButton = ({ text, className, variant }: HighlightButtonProps) => {
  return (
    <span className={cn(highlightButtonVariants({ variant }), className)}>
      <span className={cn(highlightButtonInnerVariants({ variant }), "px-[20px] lg:px-[50px]!")}>
        {/* Mobile text */}
        <span className="lg:hidden h2-subheading-bold leading-[20px]">
          {text}
        </span>
        {/* Desktop text */}
        <span className="hidden lg:inline h1-heading-bold">
          {text}
        </span>
      </span>
    </span>
  );
};

export default HighlightButton;
