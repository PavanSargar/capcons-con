import React from 'react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface ReserveUrlPopupProps {
  onComplete: () => void;
}

const ReserveUrl = ({ onComplete }: ReserveUrlPopupProps) => {
  return (
    <div>
      <div className="bg-social-dark-bg w-[500px] p-6">
        <div className="mb-8">
          <h1 className="h1-heading-bold font-tertiary mb-2 text-white">
            Claim your unique URL
          </h1>
          <span className="font-tertiary text-sm text-white/80 lg:text-base 2xl:text-xl">
            Your link, your vibe-grab it now!
          </span>
        </div>

        <div className="flex max-h-[400px] flex-col gap-6 overflow-y-auto 2xl:max-h-[600px] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:h-20 [&::-webkit-scrollbar-thumb]:flex-shrink-0 [&::-webkit-scrollbar-thumb]:rounded-md [&::-webkit-scrollbar-thumb]:border-[0.5px] [&::-webkit-scrollbar-thumb]:border-[#C9C9C9] [&::-webkit-scrollbar-thumb]:bg-[#131D2F] [&::-webkit-scrollbar-track]:bg-transparent">
          <div className="flex flex-col gap-1 mx-2">
            <Input
              placeholder='Eg. "Vivid life quality"'
              className="border-social-dark-text-color mt-2 focus:border-social-dark-highlight bg-transparent text-white placeholder:text-white/60"
            />
          </div>

          <div className="flex flex-col gap-1">
            <div className="mb-3 flex items-center gap-2">
              <span className="3xl:text-2xl font-tertiary text-sm text-white lg:text-base 2xl:text-xl">
                Available
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {Array.from({ length: 6}).map((_, index) => (
                <Badge
                  key={index}
                  className="border-social-dark-text-color hover:bg-social-dark-highlight hover:border-social-dark-highlight flex h-[35px] cursor-pointer items-center gap-3 rounded-[8px] border bg-transparent p-[10px] transition-colors"
                >
                  <span className="font-tertiary text-sm font-light text-white lg:text-base">
                    life@123
                  </span>
                </Badge>
              ))}
            </div>
          </div>

          <div className="mt-auto flex w-full items-center justify-center gap-3 pt-6">
            <Button
              onClick={onComplete}
              className="max-w-[400px] flex-1 bg-[#1A91DA] px-[34px] py-3 text-white hover:bg-[#1A91DA]/80"
            >
              Complete
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReserveUrl;
