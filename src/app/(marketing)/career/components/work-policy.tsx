import React from 'react';

type Props = {};

const WorkPolicy = (props: Props) => {
  return (
    <div className="flex flex-col gap-5 px-[16px] lg:px-[150px]">
      <h2 className="font-primary text-primary text-center  h1-heading-bold leading-[40px]">
        Our Work Policy
      </h2>
      <p className="text-primary font-secondary text-center h3-body1-medium leading-[24px]">
        If you love what you do, you should love where you do it. We
        appreciate that everyone's different and has their own preferences of
        where and how to work. 
        <br />
        We genuinely believe in the power of regular
        face-to-face interactions in building close connections with our
        teams, but we also strongly believe people can work effectively
        remotely. This means that combining both is the key to success.
      </p>
    </div>
  );
};

export default WorkPolicy; 