import React from 'react';

type Props = {};

const ContactHeader = (props: Props) => {
  return (
    <div className="bg-primary-blue-gem flex h-[140px] w-full flex-col items-center justify-center gap-[12px] py-[30px] lg:h-[211px] lg:gap-[20px] lg:py-[50px]">
      <h2 className="font-primary text-secondary-lime text-center text-[20px] leading-[28px] font-bold lg:text-[40px] lg:leading-normal">
        Contact Us
      </h2>
      <span className="font-primary w-9/12 text-center text-[14px] leading-[18px] font-medium text-[#F5F5F5] lg:text-center lg:text-[32px] lg:leading-normal">
        Got questions? We’re just a message away.
      </span>
    </div>
  );
};

export default ContactHeader;
