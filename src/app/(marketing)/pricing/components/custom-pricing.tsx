import React from 'react';

import { Check } from 'lucide-react';

import { CustomButton } from '@/components/custom';

const CustomPricing = () => {
  const customFeatures = [
    'Half Ads in For You and Following',
    'Larger reply boost',
    'Get paid to post',
    'Checkmark',
    'Grow with increased limits',
  ];

  return (
    <div className="3xl:p-[40px] flex w-full flex-col gap-4 rounded-[18px] border-[2px] border-[#7F1BCE54] lg:flex-row lg:gap-6 lg:p-[28px]">
      <div className="flex-1 rounded-[18px] bg-white px-[20px] py-[22px] lg:px-[26px] lg:py-[28px] 2xl:px-[32px] 2xl:py-[36px]">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <h3 className="font-primary 3xl:text-[28px] text-[16px] font-semibold text-[#A43499] lg:text-[20px] 2xl:text-[24px]">
              Our Custom Plan
            </h3>
            <h2 className="font-primary 3xl:text-[56px] text-[24px] leading-tight font-bold text-[#2D1B69] lg:text-[40px] 2xl:text-[48px]">
              Want your Kind of Plan?
            </h2>
          </div>

          <p className="font-primary text-[14px] leading-normal font-medium text-[#400E4D] lg:text-[1rem] 2xl:text-[18px]">
            Our Custom Plan lets you organize events, host group chats, and run
            activity feeds, perfect if you're transitioning from a small free
            chat app!
          </p>

          <div className="mt-auto pt-4">
            <CustomButton
              variant="secondary"
              className="font-secondary w-fit rounded-[24px] bg-[#8E2784] px-[24px] py-[12px] text-[14px] font-medium text-white transition-colors hover:bg-[#7A1F6F] lg:rounded-[34px] lg:px-[28px] lg:py-[14px] lg:text-[18px] 2xl:px-[32px] 2xl:py-[16px] 2xl:text-[20px]"
            >
              Get In Touch
            </CustomButton>
          </div>
        </div>
      </div>

      <div className="flex-1 rounded-[18px] border border-[#7F1BCE54] bg-[#EEE8F7] px-[20px] py-[22px] lg:px-[26px] lg:py-[28px] 2xl:px-[32px] 2xl:py-[36px]">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <h3 className="font-primary 3xl:text-[28px] text-[16px] font-semibold text-[#8E2784] lg:text-[20px] 2xl:text-[24px]">
              Create a Custom Price
            </h3>
          </div>

          <div className="flex flex-col gap-1">
            <span className="font-secondary 4xl:text-[48px] text-[28px] font-bold text-[#2D1B69] lg:text-[36px] 2xl:text-[40px]">
              ₹Custom
              <span className="text-dark-bg-1 font-medium text-[14px] lg:text-[1rem]">
                /Month
              </span>
            </span>
            <span className="font-secondary text-dark-bg-1 text-[14px] font-medium lg:text-[15px] 2xl:text-[16px]">
              ₹Custom Pricing billed annually
            </span>
          </div>

          <div className="flex flex-col gap-2 lg:gap-3">
            {customFeatures.map((feature, index) => (
              <span
                key={index}
                className="font-secondary flex items-center gap-2 text-[14px] font-medium text-[#39089D] lg:text-[15px] 2xl:text-[16px]"
              >
                <Check
                  color="#A43499"
                  className="h-4 w-4 flex-shrink-0 lg:h-5 lg:w-5"
                />
                {feature}
              </span>
            ))}
          </div>

          <div className="mt-auto pt-4">
            <CustomButton
              variant="secondary"
              className="font-secondary w-fit rounded-[24px] bg-[#8E2784] px-[24px] py-[12px] text-[14px] font-medium text-white transition-colors hover:bg-[#7A1F6F] lg:rounded-[34px] lg:px-[28px] lg:py-[14px] lg:text-[18px] 2xl:px-[32px] 2xl:py-[16px] 2xl:text-[20px]"
            >
              Get In Touch
            </CustomButton>
          </div>

          <div className="flex justify-end">
            <span className="font-secondary text-[12px] text-[#3E3E3E] lg:text-[13px] 2xl:text-[14px]">
              * No credit card required
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomPricing;
