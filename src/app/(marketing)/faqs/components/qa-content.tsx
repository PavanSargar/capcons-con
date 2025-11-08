'use client';

import React, { useState } from 'react';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';

import { Faq } from '@/lib/api/types';

interface QAContentProps {
  faqs: Faq[];
}

const QAContent = ({ faqs }: QAContentProps) => {
  const [visibleItems, setVisibleItems] = useState(5);
  const [openItems, setOpenItems] = useState<string[]>(
    faqs?.slice(0, 5).map((faq) => faq?.id)
  );

  const handleLoadMore = () => {
    setVisibleItems((prev) => {
      const newVisibleCount = Math.min(prev + 5, faqs?.length);
      const newItems = faqs.slice(prev, newVisibleCount).map((faq) => faq?.id);
      setOpenItems((currentOpen) => [...currentOpen, ...newItems]);
      return newVisibleCount;
    });
  };

  return (
    <div className="w-full">
      <div className="rounded-[16px] bg-transparent px-[16px] pb-[16px] lg:px-[32px] lg:pb-[32px]">
        <Accordion
          type="multiple"
          value={openItems}
          onValueChange={setOpenItems}
          className="w-full space-y-0"
        >
          {faqs?.slice(0, visibleItems).map((faq, index) => (
            <AccordionItem
              key={faq?.id}
              value={faq?.id}
              className="border-b border-[#A5A5A5] last:border-b-0"
            >
              <AccordionTrigger className="group py-[16px] text-left hover:no-underline lg:py-[24px]">
                <div className="flex w-full items-start lg:gap-2">
                  <div className="flex h-[32px] w-[32px] flex-shrink-0 items-center justify-center rounded-full bg-white">
                    <span className="font-primary h2-subheading-bold block text-[#2E134D]">
                      {index + 1}.
                    </span>
                  </div>
                  <h3 className="font-primary h2-subheading-bold mt-2 text-left leading-[28px] text-[#2E134D]">
                    {faq?.question}
                  </h3>
                </div>
              </AccordionTrigger>
              <AccordionContent className="lg:pb-[24px]">
                <div className="lg:ml-[48px]">
                  <p
                    dangerouslySetInnerHTML={{ __html: faq?.answer }}
                    className="font-secondary text-[14px]! leading-[18px] font-medium text-[#2E134D] lg:text-[18px]! 3xl:text-[20px] lg:leading-[24px]"
                  ></p>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {visibleItems < faqs.length && (
        <div className="mt-[32px] flex justify-center">
          <Button
            onClick={handleLoadMore}
            className="bg-primary-blue-gem hover:bg-primary-blue-gem/90 font-primary h3-body1-medium h-auto rounded-[24px] px-[24px] py-[10px] font-semibold text-white"
          >
            Load More
          </Button>
        </div>
        )}
      </div>
    </div>
  );
};

export default QAContent;
