import { ChevronDownCircle, ChevronUpCircle } from 'lucide-react';

interface CustomAccordionProps {
  title: string;
  content?: string;
  isOpen: boolean;
  onToggle: () => void;
}
const CustomAccordion = ({
  title,
  content,
  isOpen,
  onToggle,
}: CustomAccordionProps) => {
  return (
    <div
      className={`relative cursor-pointer overflow-hidden transition-all duration-300 ease-in-out ${
        isOpen
          ? 'h-[120px] lg:h-[137px] rounded-2xl bg-[#8E2784]'
          : 'h-[58px] lg:h-[68px] rounded-2xl border border-[#A5A5A5] bg-white'
      } `}
      onClick={onToggle}
    >
      <div className="flex h-[58px] font-secondary lg:h-[68px] items-center justify-between px-4 lg:px-6">
        <h3
          className={`h2-subheading-bold hidden lg:block transition-colors duration-300 ${isOpen ? 'text-white' : 'text-[#39089D]'} `}
        >
          {title}
        </h3>
        <h3
          className={`text-[16px] leading-[20px] font-bold block lg:hidden transition-colors duration-300 ${isOpen ? 'text-white' : 'text-[#39089D]'} `}
        >
          {title}
        </h3>
        <div
          className={`flex h-8 w-8 items-center justify-center rounded-full transition-all duration-300`}
        >
          {isOpen ? (
            <ChevronUpCircle
              size={20}
              className="text-white transition-colors duration-300"
            />
          ) : (
            <ChevronDownCircle
              size={20}
              className="text-[#39089D] transition-colors duration-300"
            />
          )}
        </div>
      </div>
      {content && (
        <div
          className={`px-4 lg:px-6 pb-2 font-secondary lg:pb-4 transition-all duration-300 ease-in-out ${isOpen ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0'} `}
        >
          <p className="h3-body1-medium text-white/90 hidden lg:block">{content}</p>
          <p className="text-[14px] font-medium text-white/90 block lg:hidden">{content}</p>
        </div>
      )}
    </div>
  );
};

export default CustomAccordion;
