'use client';

import { Minus, Plus } from 'lucide-react';

interface QuantityCardProps {
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
}

const QuantityCard = ({
  quantity = 1,
  onIncrement,
  onDecrement,
}: QuantityCardProps) => {
  const isMinusDisabled = quantity <= 1;

  return (
    <div className="flex h-[50px] items-center gap-[16px] rounded-[8px] px-[16px] py-[8px] lg:px-[24px] lg:py-[10px]">
      <button 
        className="bg-transparent outline-none disabled:cursor-not-allowed" 
        onClick={onDecrement}
        disabled={isMinusDisabled}
      >
        <Minus 
          color={isMinusDisabled ? "#A5A5A5" : "#2e134d"} 
          className="w-6 h-6 lg:w-[34px] lg:h-[34px]"
        />
      </button>
      <span className="font-primary text-[16px] font-bold leading-[20px] lg:text-primary lg:text-[24px]">
        {quantity.toString().padStart(2, '0')}
      </span>
      <button className="bg-transparent outline-none" onClick={onIncrement}>
        <Plus 
          color="#2e134d" 
          className="w-6 h-6 lg:w-[34px] lg:h-[34px]"
        />
      </button>
    </div>
  );
};

export default QuantityCard;
