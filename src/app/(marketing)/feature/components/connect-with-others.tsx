import React from 'react';

import Image from 'next/image';

import { getImageUrl } from '@/lib/utils';

interface ConnectWithOthersProps {}

const ConnectWithOthers = (props: ConnectWithOthersProps) => {
  return (
    <div className="grid grid-cols-1 gap-[24px] lg:grid-cols-2 lg:gap-[48px]">
      <div className="rounded-[20px] border-[4px] border-[rgba(0,122,255,0.15)] p-[20px] lg:h-[450px] lg:w-full lg:p-[50px] xl:h-[500px] 2xl:h-[600px]">
        <h3 className="h0-marketing-heading-bold mb-[16px] hidden text-center text-[20px] font-bold lg:mb-[24px] lg:block lg:text-[24px] 2xl:block">
          Magic Path to Connect with Others
        </h3>
        <h3 className="font-primary mb-[16px] text-center text-[20px] leading-[28px] font-bold text-[#39089D] lg:hidden">
          Magic Path to Connect with Others
        </h3>

        <Image
          src={getImageUrl('marketing/feature/connect-with-others-7.png')}
          alt="connect-with-others"
          width={650}
          height={395}
          className="h-auto w-full object-contain"
        />
      </div>
      <div className="rounded-[20px] border-[4px] border-[rgba(0,122,255,0.15)] p-[20px] lg:h-[450px] lg:w-full lg:p-[50px] xl:h-[500px] 2xl:h-[600px]">
        <h3 className="h0-marketing-heading-bold mb-[16px] hidden text-center text-[20px] font-bold lg:mb-[24px] lg:block lg:text-[24px] 2xl:block">
          Title
        </h3>
        <h3 className="font-primary mb-[16px] text-center text-[20px] leading-[28px] font-bold text-[#39089D] lg:hidden">
          Title
        </h3>

        <div className="">
          <Image
            src={getImageUrl('marketing/feature/connect-with-others-6.png')}
            alt="connect-with-others"
            width={650}
            height={395}
            className="h-auto w-full object-contain"
          />
          {/* <div className="row-span-3 ">
            <Image
              src={getImageUrl('marketing/feature/connect-with-others-2.png')}
              alt="connect-with-others"
              width={650}
              height={395}
              className="h-full w-full object-contain"
            />
          </div>
          <div>
            <Image
              src={getImageUrl('marketing/feature/connect-with-others-3.png')}
              alt="connect-with-others"
              width={650}
              height={395}
              className="h-full w-full object-contain"
            />
          </div>
          <div className="col-start-2 row-span-2">
            <Image
              src={getImageUrl('marketing/feature/connect-with-others-4.png')}
              alt="connect-with-others"
              width={650}
              height={395}
              className="h-full w-full object-contain"
            />
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default ConnectWithOthers;
