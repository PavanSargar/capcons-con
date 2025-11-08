'use client';

import React from 'react';

import { Check } from 'lucide-react';

import { cn } from '@/lib/utils';

interface FeatureRow {
  feature: string;
  enhancedExperience: string | boolean;
  professional: string | boolean;
  business: string | boolean;
  enterprise: string | boolean;
  custom: string | boolean;
}

interface FeatureSection {
  title: string;
  features: FeatureRow[];
}

const FeaturesTable = () => {
  const featureSections: FeatureSection[] = [
    {
      title: 'Enhanced Experience',
      features: [
        {
          feature: 'Ads',
          enhancedExperience: 'No Reduction',
          professional: 'Half in For You & Following',
          business: 'Half in For You & Following',
          enterprise: 'Half in For You & Following',
          custom: true,
        },
        {
          feature: 'Reply boost',
          enhancedExperience: 'Smallest',
          professional: 'Larger',
          business: 'Larger',
          enterprise: 'Larger',
          custom: true,
        },
        {
          feature: 'Radar',
          enhancedExperience: true,
          professional: true,
          business: true,
          enterprise: true,
          custom: true,
        },
        {
          feature: 'Edit post',
          enhancedExperience: true,
          professional: true,
          business: true,
          enterprise: true,
          custom: true,
        },
        {
          feature: 'Longer posts',
          enhancedExperience: true,
          professional: true,
          business: true,
          enterprise: true,
          custom: true,
        },
        {
          feature: 'Background video playback',
          enhancedExperience: true,
          professional: true,
          business: true,
          enterprise: true,
          custom: true,
        },
        {
          feature: 'Download videos',
          enhancedExperience: true,
          professional: true,
          business: true,
          enterprise: true,
          custom: true,
        },
      ],
    },
    {
      title: 'Verification & Security',
      features: [
        {
          feature: 'Checkmark',
          enhancedExperience: false,
          professional: true,
          business: true,
          enterprise: true,
          custom: true,
        },
        {
          feature: 'Optional ID Verification',
          enhancedExperience: false,
          professional: true,
          business: true,
          enterprise: true,
          custom: true,
        },
        {
          feature: 'Encrypted direct messages',
          enhancedExperience: true,
          professional: true,
          business: true,
          enterprise: true,
          custom: true,
        },
      ],
    },
    {
      title: 'Customization',
      features: [
        {
          feature: 'Highlights tab',
          enhancedExperience: true,
          professional: true,
          business: true,
          enterprise: true,
          custom: true,
        },
        {
          feature: 'Bookmark folders',
          enhancedExperience: true,
          professional: true,
          business: true,
          enterprise: true,
          custom: true,
        },
        {
          feature: 'App icons',
          enhancedExperience: true,
          professional: true,
          business: true,
          enterprise: true,
          custom: true,
        },
        {
          feature: 'Customize navigation',
          enhancedExperience: true,
          professional: true,
          business: true,
          enterprise: true,
          custom: true,
        },
      ],
    },
  ];

  const renderCell = (value: string | boolean) => {
    if (typeof value === 'boolean') {
      return value ? (
        <div className="flex justify-start">
          <Check className="h-5 w-5 text-[#39089D]" />
        </div>
      ) : (
        <div className="font-secondary text-left font-semibold text-nowrap text-[#400E4D] lg:text-[16px] 2xl:text-[20px]">
          —
        </div>
      );
    }
    return (
      <div className="font-secondary text-left font-semibold text-[#400E4D] lg:text-[14px] 2xl:text-[16px]">
        {value}
      </div>
    );
  };

  return (
    <div className="w-full overflow-hidden rounded-[18px] border border-[#7F1BCE54] bg-transparent p-[30px]">
      <div className="overflow-x-auto">
        <div className="min-w-[1020px]">
          {/* Header */}
          <div className="flex border-b border-[#7F1BCE54] bg-transparent">
            <div className="font-seconday w-[300px] p-4 text-left leading-[28px] font-bold text-nowrap text-[#39089D] lg:w-full lg:text-[18px] 2xl:text-[24px]">
              Enhanced Experiencer
            </div>
            <div className="font-secondary w-[180px] p-4 text-left leading-[28px] font-bold text-nowrap text-[#39089D] lg:w-full lg:text-[16px] 2xl:text-[20px]">
              Professional
            </div>
            <div className="font-secondary w-[180px] p-4 text-left leading-[28px] font-bold text-nowrap text-[#39089D] lg:w-full lg:text-[16px] 2xl:text-[20px]">
              Business
            </div>
            <div className="font-secondary w-[180px] p-4 text-left leading-[28px] font-bold text-nowrap text-[#39089D] lg:w-full lg:text-[16px] 2xl:text-[20px]">
              Enterprise
            </div>
            <div className="font-secondary w-[180px] p-4 text-left leading-[28px] font-bold text-nowrap text-[#39089D] lg:w-full lg:text-[16px] 2xl:text-[20px]">
              Custom
            </div>
          </div>
          {featureSections.map((section, sectionIndex) => (
            <div key={section.title}>
              {sectionIndex !== 0 && (
                <div className="mt-[50px] flex border-b border-[#7F1BCE54] bg-transparent">
                  <div className="font-secondary w-full p-4 text-left leading-[28px] font-bold text-nowrap text-[#39089D] lg:text-[18px] 2xl:text-[24px]">
                    {section.title}
                  </div>
                </div>
              )}

              {section.features.map((row, rowIndex) => (
                <div
                  key={row.feature}
                  className="flex border-b border-[#7F1BCE54] bg-transparent"
                >
                  <div className="font-secondary w-[300px] p-4 font-semibold text-[#400E4D] lg:w-full lg:text-[16px] 2xl:text-[20px]">
                    {row.feature}
                  </div>
                  <div className="w-[180px] p-4 text-white lg:w-full">
                    {renderCell(row.enhancedExperience)}
                  </div>
                  <div className="w-[180px] p-4 text-white lg:w-full">
                    {renderCell(row.professional)}
                  </div>
                  <div className="w-[180px] p-4 text-white lg:w-full">
                    {renderCell(row.business)}
                  </div>
                  <div className="w-[180px] p-4 text-white lg:w-full">
                    {renderCell(row.enterprise)}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturesTable;
