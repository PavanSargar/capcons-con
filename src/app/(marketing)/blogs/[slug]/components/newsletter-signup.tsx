import { Facebook, Instagram, LinkedIn, X, YouTube } from '@/assets/icons';

import React from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const NewsletterSignup = () => {
  return (
    <div className="mx-auto w-full rounded-[16px] bg-[#F6F6F6] p-6 xl:p-5 2xl:p-6">
      <div className="space-y-6 xl:space-y-5 2xl:space-y-6">
        {/* Follow Us Section */}
        <div className="space-y-4">
          <h2 className="font-primary h2-subheading-bold text-[#1B1F26]">
            Follow Us
          </h2>

          <div className="flex items-center gap-[36px] lg:gap-[24px] 2xl:gap-[36px]">
            <div className="flex flex-col items-center gap-[8px]">
              <Facebook
                color="#1B1F26"
                className="h-[36px] w-[36px] lg:h-[32px] lg:w-[32px] xl:h-[36px] xl:w-[36px] 2xl:h-[36px] 2xl:w-[36px]"
              />
            </div>

            <div className="flex flex-col items-center gap-[8px]">
              <X
                color="#1B1F26"
                className="h-[32px] w-[32px] lg:h-[28px] lg:w-[28px] xl:h-[32px] xl:w-[32px] 2xl:h-[36px] 2xl:w-[36px]"
              />
            </div>

            <div className="flex flex-col items-center gap-[8px]">
              <Instagram
                color="#1B1F26"
                className="h-[32px] w-[32px] lg:h-[28px] lg:w-[28px] xl:h-[32px] xl:w-[32px] 2xl:h-[36px] 2xl:w-[36px]"
              />
            </div>

            <div className="flex flex-col items-center gap-[8px]">
              <LinkedIn
                color="#1B1F26"
                className="h-[32px] w-[32px] lg:h-[28px] lg:w-[28px] xl:h-[32px] xl:w-[32px] 2xl:h-[36px] 2xl:w-[36px]"
              />
            </div>

            <div className="flex flex-col items-center gap-[8px]">
              <YouTube
                color="#1B1F26"
                className="h-[32px] w-[32px] lg:h-[34px] xl:w-[34px] 2xl:h-[36px] 2xl:w-[36px]"
              />
            </div>
          </div>
        </div>

        {/* Newsletter Signup Form */}
        <div className="space-y-4">
          <Input
            type="email"
            placeholder="Enter your email"
            className="h3-body1-medium placeholder:h3-body1-regular h-[60px] w-full rounded-[8px] border border-gray-300 p-[16px] text-[#A5A5A5] placeholder:text-[#A5A5A5] xl:h-[50px] xl:p-[14px] 2xl:h-[60px] 2xl:p-[16px]"
          />

          <Button className="h3-body1-bold font-secondary bg-primary-blue-gem h-[60px] w-full rounded-lg px-[10px] py-[18px] text-white xl:h-[50px] xl:py-[15px] 2xl:h-[60px] 2xl:py-[18px]">
            SUBSCRIBE
          </Button>

          <div className="flex items-start gap-[12px]">
            <input
              type="checkbox"
              id="terms"
              className="font-secondary h3-body1-medium placeholder:h3-body1-regular mt-1 rounded-[8px] border-gray-300 p-[16px] text-[#A5A5A5] focus:ring-purple-500"
            />
            <label
              htmlFor="terms"
              className="font-secondary h6-body4-medium text-[#A5A5A5]"
            >
              By checking this box, you confirm that you have read and are
              agreeing to our terms of use regarding the storage of the data
              submitted through this form.
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsletterSignup;
