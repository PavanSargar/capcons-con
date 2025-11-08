import React from 'react';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

type Props = {};

const PricingFaqs = (props: Props) => {
  const faqData = [
    {
      id: 'item-1',
      question: 'Which pricing plan is right for me?',
      answer:
        'We understand that each organization is unique, requiring specific features to support its workflows and projects. Above you can see the features included in the different plans to support your needs. If you need help in choosing the right plan for you, reach out to our sales team.',
    },
    {
      id: 'item-2',
      question: 'How does our pricing work?',
      answer:
        "Our pricing is based on the features and capabilities you need. We offer flexible plans designed to scale with your organization's growth and requirements.",
    },
    {
      id: 'item-3',
      question: 'What if I change my mind?',
      answer:
        'You can upgrade or downgrade your plan at any time. Changes to your subscription will be prorated based on your billing cycle.',
    },
    {
      id: 'item-4',
      question: 'Do you offer any discounted plans?',
      answer:
        'Yes, we offer annual billing discounts and special pricing for educational institutions and non-profit organizations. Contact our sales team for more information.',
    },
    {
      id: 'item-5',
      question: 'What payment methods do you accept?',
      answer:
        'We accept all major credit cards, PayPal, and bank transfers for enterprise plans. All payments are processed securely through our payment partners.',
    },
    {
      id: 'item-6',
      question: 'How can I manage my billing?',
      answer:
        'You can manage your billing, view invoices, and update payment methods through your account dashboard. Our billing system provides detailed usage reports and cost breakdowns.',
    },
    {
      id: 'item-7',
      question: 'Can I change my plan?',
      answer:
        'Absolutely! You can upgrade or downgrade your plan at any time through your account settings. Changes take effect immediately, and billing adjustments are handled automatically.',
    },
  ];

  return (
    <div className="mx-auto flex w-full flex-col gap-6  lg:gap-12">
      <div className="flex flex-col gap-1 lg:gap-2">
        <span className="h4-body2-medium text-primary-blue-gem font-secondary hidden leading-[24px] lg:block">
          Need to Know for guidance.
        </span>
        <span className="text-primary-blue-gem font-secondary block text-[11px] leading-[24px] font-medium lg:hidden">
          Need to Know for guidance.
        </span>
        <h2 className="font-primary text-light-text-1 text-[20px] leading-normal font-bold lg:text-[32px] 2xl:text-[40px]">
          Frequently Asked Questions
        </h2>
      </div>
      <div className='flex items-center justify-center lg:justify-start lg:flex-none'>
        <Accordion
          type="single"
          collapsible
          className="max-w-[309px] lg:max-w-none lg:w-full space-y-4"
        >
          {faqData.map((faq) => (
            <AccordionItem
              key={faq.id}
              value={faq.id}
              className="!lg:!border-4 rounded-[4px] !border !border-solid bg-white transition-all duration-200 data-[state=closed]:!border-[rgba(127,27,206,0.1)] data-[state=open]:!border-[rgba(127,27,206,0.33)] lg:rounded-[15.315px]"
            >
              <AccordionTrigger className="w-[309px] lg:max-w-none lg:w-full font-primary h2-subheading-bold h-[34px] px-[9px] py-[7px] text-left leading-[28px] text-[#39089D] hover:no-underline lg:h-[80px] lg:px-9 lg:py-[27px] [&>svg]:h-[12px] [&>svg]:w-[12px] [&>svg]:text-[#39089D] [&>svg]:lg:h-[26px] [&>svg]:lg:w-[26px] [&>svg]:lg:text-[#39089D]">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="w-[309px] lg:max-w-none lg:w-full font-secondary px-[9px] text-[14px] leading-[18px] font-medium text-[#400E4D] lg:px-9 lg:pt-0 lg:pb-6 lg:text-[20px] lg:leading-[24px]">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div >
    </div>
  );
};

export default PricingFaqs;
