'use client';

import React, { useState } from 'react';

interface SocialCommerceToolsProps {}

const SocialCommerceTools = ({}: SocialCommerceToolsProps) => {
  const [selectedUsers, setSelectedUsers] = useState(300);

  // Store multipliers as independent state
  const [multipliers, setMultipliers] = useState({
    subscriptions: 300,
    courses: Math.floor(300 * 0.3),
    sessions: Math.floor(300 * 0.05),
  });

  const pricingBreakdown = [
    {
      label: 'Subscriptions',
      multiplier: multipliers.subscriptions,
      price: 19,
      unit: '/month',
      key: 'subscriptions' as keyof typeof multipliers,
    },
    {
      label: 'Interactive Course With Goal Tracking',
      multiplier: multipliers.courses,
      price: 100,
      unit: '/purchase',
      key: 'courses' as keyof typeof multipliers,
    },
    {
      label: '1:1 Sessions',
      multiplier: multipliers.sessions,
      price: 300,
      unit: '/hour',
      key: 'sessions' as keyof typeof multipliers,
    },
  ];

  const totalMonthly = pricingBreakdown.reduce((total, item) => {
    return total + item.multiplier * item.price;
  }, 0);

  const totalYearly = totalMonthly * 12;

  const userOptions = [30, 300, 3000];

  // Handler for multiplier input changes
  const handleMultiplierChange = (
    key: keyof typeof multipliers,
    value: string
  ) => {
    const numValue = parseInt(value) || 0;
    // Limit to maximum 3 digits (999)
    const clampedValue = Math.min(Math.max(numValue, 0), 999);
    setMultipliers((prev) => ({
      ...prev,
      [key]: clampedValue,
    }));
  };

  // Update multipliers when user selection changes
  const handleUserSelection = (users: number) => {
    setSelectedUsers(users);
    setMultipliers({
      subscriptions: users,
      courses: Math.floor(users * 0.3),
      sessions: Math.floor(users * 0.05),
    });
  };

  return (
    <div className="flex flex-col gap-[60px]">
      <div className="flex flex-col gap-3">
        <h2 className="h0-marketing-heading-bold font-primary hidden text-center leading-normal text-[#2E134D] lg:block">
          Turn Engagement into Revenue
        </h2>
        <h2 className="font-primary block w-11/12 text-center text-[20px] leading-normal font-bold text-[#2E134D] lg:hidden">
          Turn Engagement into Revenue
        </h2>
        <p className="h3-body1-medium font-scondary hidden text-center leading-[24px] text-[#2E134D] lg:block">
          Your Circle is more than a space—it's a storefront.
        </p>
        <p className="font-secondary block w-11/12 text-center text-[14px] leading-normal font-medium text-[#2E134D] lg:hidden">
          Your Circle is more than a space—it's a storefront.
        </p>
      </div>

      <div className="mx-auto w-full max-w-2xl">
        <div className="font-secondary mb-8">
          <p className="h3-body-regular mb-4 text-center leading-[24px] text-gray-600">
            Select the amount of users:
          </p>
          <div className="flex justify-center gap-4">
            {userOptions.map((users) => (
              <button
                key={users}
                onClick={() => handleUserSelection(users)}
                className={`font-secondary rounded-full px-6 py-3 text-[14px] leading-[30px] text-nowrap transition-all lg:text-[24px] ${
                  selectedUsers === users
                    ? 'bg-primary-blue-gem text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {users.toLocaleString()} users
              </button>
            ))}
          </div>
        </div>

        <div className="font-secondary text-center">
          <div className="flex items-baseline justify-center gap-2 lg:not-last-of-type:mb-2">
            <span className="text-[14px] font-medium text-gray-700 lg:text-[24px]">
              Total Income:
            </span>
            <span className="font-secondary text-[20px] font-semibold text-nowrap text-black lg:text-[32px] lg:leading-[48px]">
              ${totalMonthly.toLocaleString()}
            </span>
            <span className="font-secondary text-[14px] text-black lg:text-[24px] lg:leading-[42px]">
              /month
            </span>
          </div>
          <p className="font-secondary mt-[-0.4rem] mr-16 text-right text-[16px] leading-[42px] font-semibold text-[#6A6A6A] lg:mr-0 lg:text-center lg:text-[20px]">
            (${totalYearly.toLocaleString()}
            <span className="text-sm">/year</span>)
          </p>
        </div>
      </div>
    </div>
  );
};

export default SocialCommerceTools;
