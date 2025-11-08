'use client';

import React, { useEffect, useState } from 'react';

import Image from 'next/image';

import CustomAccordion from '@/components/custom-accordion';
import { Badge } from '@/components/ui/badge';

import { GTM_EVENTS, sendGTMEvent } from '@/lib/tracking';
import { getImageUrl } from '@/lib/utils';

type Props = {};

const accordionData1 = [
  {
    title: 'Flexible Pricing',
    content:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    id: 'flexible-pricing',
    img: 'marketing/feature/flexible-pricing.png',
  },
  {
    title: 'Seamless Transactions',
    id: 'seamless-transactions',
    content:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    img: 'marketing/feature/seamless-transactions.png',
  },
  {
    title: 'Brand Collaborations',
    id: 'brand-collaborations',
    content:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    img: 'marketing/feature/brand-collaborations.png',
  },
  {
    title: 'Subscription & One-Time Payments',
    id: 'subscription-and-one-time-payments',
    content:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    img: 'marketing/feature/one-time-payments.png',
  },
  {
    title: 'Exclusive Content & Perks',
    id: 'exclusive-content-and-perks',
    content:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    img: 'marketing/feature/perks.png',
  },
];

const accordionData2 = [
  {
    title: 'Your brands',
    content:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    id: 'flexible-pricing',
    img: 'marketing/feature/capcons-pro-brands.png',
  },
  {
    title: 'Your colors',
    content:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    id: 'flexible-pricing',
    img: 'marketing/feature/your-colors.png',
  },
  {
    title: 'Your community',
    content:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    id: 'flexible-pricing',
    img: 'marketing/feature/your-community.png',
  },
];

const Monetization = (props: Props) => {
  const [activeSection, setActiveSection] = useState<'monetization' | 'capcons-pro'>('monetization');
  const [openItem, setOpenItem] = useState<number>(0);
  const [openItem2, setOpenItem2] = useState<number>(0);
  const [imageOpacity, setImageOpacity] = useState<number>(1);
  const [displayImage, setDisplayImage] = useState<string>(
    accordionData1[0]?.img
  );
  const [displayImage2, setDisplayImage2] = useState<string>(
    accordionData2[0]?.img
  );

  const handleSectionToggle = (section: 'monetization' | 'capcons-pro') => {
    if (section !== activeSection) {
      setActiveSection(section);
      // Track section toggle
      sendGTMEvent({
        event: GTM_EVENTS.FEATURE.ACCORDION_OPEN,
        section_toggle: section,
        page: 'features',
      });
    }
  };

  const handleToggle = (index: number, type: string) => {
    const currentOpen = type === 'monetization' ? openItem : openItem2;

    if (currentOpen === index) {
      return;
    }

    const newOpenItem = index;

    // Track accordion interaction
    const dataSource =
      type === 'monetization' ? accordionData1 : accordionData2;
    sendGTMEvent({
      event: GTM_EVENTS.FEATURE.ACCORDION_OPEN,
      accordion_title: dataSource[newOpenItem]?.title || 'Unknown',
      accordion_type: type,
      section: 'monetization',
      page: 'features',
    });

    setImageOpacity(0);

    if (type === 'monetization') {
      setTimeout(() => {
        setDisplayImage(
          accordionData1[newOpenItem]?.img || accordionData1[0]?.img
        );
        setOpenItem(newOpenItem);
        setImageOpacity(1);
      }, 150);
    } else {
      setTimeout(() => {
        setDisplayImage2(
          accordionData2[newOpenItem]?.img || accordionData2[0]?.img
        );
        setOpenItem2(newOpenItem);
        setImageOpacity(1);
      }, 150);
    }
  };

  useEffect(() => {
    setDisplayImage(accordionData1[openItem]?.img || accordionData1[0]?.img);
  }, [openItem]);

  useEffect(() => {
    setDisplayImage2(accordionData2[openItem2]?.img || accordionData2[0]?.img);
  }, [openItem2]);

  return (
    <div className="flex flex-col gap-[48px] lg:gap-[88px]">
      {/* Section Toggle */}
      <div className="flex w-full justify-center">
        <div className="inline-flex rounded-full bg-[#39089D] p-1 font-secondary">
          <button
            onClick={() => handleSectionToggle('monetization')}
            className={`rounded-full px-6 py-3 text-sm font-medium transition-all duration-200 ${
              activeSection === 'monetization'
                ? 'bg-[#C6F806] text-[#39089D] shadow-sm'
                : 'text-white bg-transparent hover:bg-[#C6F806]/10'
            }`}
          >
            Monetization
          </button>
          <button
            onClick={() => handleSectionToggle('capcons-pro')}
            className={`rounded-full px-6 py-3 text-sm font-medium transition-all duration-200 ${
              activeSection === 'capcons-pro'
                ? 'bg-[#C6F806] text-[#39089D] shadow-sm'
                : 'text-white bg-transparent hover:bg-[#C6F806]/10'
            }`}
          >
            CapCons Pro
          </button>
        </div>
      </div>

      {/* Monetization Section */}
      {activeSection === 'monetization' && (
      <div>
        <div className="flex flex-col gap-[16px] lg:flex-row lg:items-start lg:justify-between lg:gap-[24px]">
          <div className="flex w-full flex-col gap-[16px] lg:gap-[24px]">
            <Badge className="font-primary h3-body1-medium inline-flex w-fit rounded-[26px] border border-[#6E40A3] bg-transparent px-[14px] py-[6px] leading-[24px] font-medium! text-[#6E40A3] lg:px-[18px] lg:py-[10px]">
              Monetization
            </Badge>
            <h2 className="h0-marketing-heading-bold font-primary text-primary-blue-gem hidden text-left lg:block">
              Monetization: Earn on Your Terms
            </h2>
            <h2 className="h1-heading-bold font-primary text-primary-blue-gem block text-left leading-[28px] lg:hidden">
              Monetization: Earn on Your Terms
            </h2>
            <div className="h4-body2-regular font-secondary block w-full leading-[16px] text-[#2E134D] lg:hidden">
              Monetize seamlessly with paid Circles, subscriptions, and
              exclusive content—driving higher sales and faster revenue growth.
              With CapCons, creators and brands set their own pricing, ensuring
              sustainable income and deeper community engagement.
            </div>
          </div>
        </div>
        <div>
          {/* mobile */}

          <div className="mt-8 block lg:hidden">
            <div className="space-y-4">
              {accordionData1?.map((item, index) => (
                <div key={index}>
                  <CustomAccordion
                    title={item?.title}
                    content={item?.content}
                    isOpen={openItem === index}
                    onToggle={() => handleToggle(index, 'monetization')}
                  />
                  {openItem === index && (
                    <div className="mt-4">
                      <Image
                        src={getImageUrl(item.img)}
                        alt={item?.title || 'Feature image'}
                        width={500}
                        height={300}
                        className="h-auto w-full rounded-lg object-contain transition-opacity duration-300 ease-in-out"
                        style={{ opacity: imageOpacity }}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Desktop Layout - lg breakpoint and above */}
          <div className="3xl:gap-[130px] mt-8 hidden w-full lg:mt-0 lg:flex lg:items-center lg:justify-between lg:gap-[90px] xl:gap-[100px]">
            <div className="flex-1">
              <div className="lg:mb-25">
                <div className="h3-body1-medium font-secondary hidden w-full leading-[24px] text-[#2E134D] lg:block">
                  Monetize seamlessly with paid Circles, subscriptions, and
                  exclusive content—driving higher sales and faster revenue
                  growth. With CapCons, creators and brands set their own
                  pricing, ensuring sustainable income and deeper community
                  engagement cl.
                </div>
              </div>
              <div className="space-y-4">
                {accordionData1?.map((item, index) => (
                  <CustomAccordion
                    key={index}
                    title={item?.title}
                    content={item?.content}
                    isOpen={openItem === index}
                    onToggle={() => handleToggle(index, 'monetization')}
                  />
                ))}
              </div>
            </div>
            <div className="flex-shrink-0">
              <Image
                src={getImageUrl(displayImage)}
                alt={accordionData1?.[openItem]?.title || 'Feature image'}
                width={500}
                height={500}
                className="3xl:w-[768px] h-auto w-full object-contain transition-opacity duration-300 ease-in-out lg:w-[540px]"
                style={{ opacity: imageOpacity }}
              />
            </div>
          </div>
        </div>
      </div>
      )}

      {/* CapCons Pro Section */}
      {activeSection === 'capcons-pro' && (
      <div>
        {/* Mobile Layout - Below lg breakpoint */}
        <div className="mt-8 block lg:hidden">
          <div className="flex flex-col gap-[16px] lg:gap-[24px]">
            <Badge className="font-primary h3-body1-medium inline-flex w-fit rounded-[26px] border border-[#6E40A3] bg-transparent px-[14px] py-[6px] leading-[24px] font-medium! text-[#6E40A3] lg:px-[18px] lg:py-[10px]">
              CapCons Pro
            </Badge>
            <h2 className="h0-marketing-heading-bold font-primary text-primary-blue-gem hidden text-left lg:block">
              Your Inner Community Hub
            </h2>
            <h2 className="h1-heading-bold font-primary text-primary-blue-gem text-left leading-[28px] lg:hidden">
              Your Inner Community Hub
            </h2>
          </div>
          <div className="h3-body1-medium font-secondary mt-4 hidden w-full leading-[24px] text-[#2E134D] lg:block">
            Circles on CapCons are focused spaces where members connect,
            collaborate, and grow together. Whether for exclusive discussions,
            niche interests, or VIP groups, Circles offer a tight-knit
            experience within your larger community—free from distractions and
            algorithms.
          </div>
          <div className="h4-body2-regular font-secondary mt-4 block w-full leading-[16px] text-[#2E134D] lg:hidden">
            Circles on CapCons are focused spaces where members connect,
            collaborate, and grow together. Whether for exclusive discussions,
            niche interests, or VIP groups, Circles offer a tight-knit
            experience within your larger community—free from distractions and
            algorithms.
          </div>
          <div className="mt-6 space-y-4">
            {accordionData2?.map((item, index) => (
              <div key={index}>
                <CustomAccordion
                  title={item?.title}
                  content={item?.content}
                  isOpen={openItem2 === index}
                  onToggle={() => handleToggle(index, 'capcons-pro')}
                />
                {/* Show image below accordion content on mobile when open */}
                {openItem2 === index && (
                  <div className="mt-4">
                    <Image
                      src={getImageUrl(item.img)}
                      alt={item?.title || 'Feature image'}
                      width={500}
                      height={300}
                      className="h-auto w-full rounded-lg object-contain transition-opacity duration-300 ease-in-out"
                      style={{ opacity: imageOpacity }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Desktop Layout - lg breakpoint and above */}
        <div className="3xl:gap-[130px] mt-8 hidden w-full lg:mt-8 lg:flex lg:flex-row lg:items-start lg:justify-between lg:gap-[90px] xl:gap-[100px]">
          <div className="flex-shrink-0">
            <Image
              src={getImageUrl(displayImage2)}
              alt={accordionData2?.[openItem2]?.title || 'Feature image'}
              width={500}
              height={500}
              className="3xl:w-[768px] h-auto w-full object-contain transition-opacity duration-300 ease-in-out lg:w-[540px]"
              style={{ opacity: imageOpacity }}
            />
          </div>
          <div className="flex-1">
            <div className="3xl:gap-[74px] flex flex-col items-start justify-between gap-[24px] lg:gap-[40px] xl:gap-[50px]">
              <div className="flex w-full flex-col gap-[16px] lg:gap-[24px]">
                <Badge className="font-primary h3-body1-medium inline-flex w-fit rounded-[26px] border border-[#6E40A3] bg-transparent px-[18px] py-[10px] leading-[24px] font-medium! text-[#6E40A3]">
                  CapCons Pro
                </Badge>
                <h2 className="h0-marketing-heading-bold font-primary text-primary-blue-gem text-left">
                  Monetization: Earn on Your Terms
                </h2>
              </div>
              <div className="h3-body1-medium font-secondary w-full leading-[24px] text-[#2E134D]">
                Monetize seamlessly with paid Circles, subscriptions, and
                exclusive content—driving higher sales and faster revenue
                growth. With CapCons, creators and brands set their own pricing,
                ensuring sustainable income and deeper community engagement cl.
              </div>

              <div className="flex flex-col gap-4">
                {accordionData2?.map((item, index) => (
                  <CustomAccordion
                    key={index}
                    title={item?.title}
                    content={item?.content}
                    isOpen={openItem2 === index}
                    onToggle={() => handleToggle(index, 'capcons-pro')}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      )}
    </div>
  );
};

export default Monetization;
