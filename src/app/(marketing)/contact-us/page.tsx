import React from 'react';

import Image from 'next/image';

import CtaBannerHero from '@/components/cta-banner-hero';
import { Badge } from '@/components/ui/badge';

import { getImageUrl } from '@/lib/utils';

import ContactForm from './components/contact-form';
import ContactHeader from './components/contact-header';

type Props = {};

const ContactUs = (props: Props) => {
  return (
    <div className="bg-primary-blue-gem">
      <div className="rounded-b-[100px] bg-white">
        <div className="mx-auto flex w-full max-w-[1920px] flex-col gap-[76px]">
          <ContactHeader />
          <div>
            <div className="mb-[24px] px-[16px] lg:px-[150px]">
              <Badge
                className="text-primary font-secondary bg-secondary-lime rounded-[20px] px-[16px] py-[8px] text-[14px]! leading-[16px] font-light"
                variant="secondary"
              >
                Contact Us
              </Badge>
            </div>
            <div className="flex flex-col items-start justify-between gap-[24px] px-[16px] lg:flex-row lg:px-[150px]">
              <div className="flex w-full flex-col gap-[40px]">
                <div className="flex flex-col gap-[24px]">
                  <div>
                    <h2 className="font-primary text-primary text-[16px] leading-[40px] font-bold lg:text-[20px] xl:text-[24px] 2xl:text-[28px] 3xl:text-[32px]">
                      We'd love to hear from you
                    </h2>
                    <span className="font-secondary text-[14px] leading-[24px] font-medium text-[#A5A5A5] lg:text-[15px] xl:text-[15px] 2xl:text-[16px] 3xl:text-[16px]">
                      Need something cleared up? Here are our most frequently
                      asked questions.
                    </span>
                  </div>
                  <div className="flex flex-col gap-[36px]">
                    <span className="flex items-center gap-[12px] lg:gap-[24px]">
                      <Image
                        src={getImageUrl(
                          '/marketing/contact-us/mail-filled.svg'
                        )}
                        alt="phone"
                        width={36}
                        height={36}
                        className="h-[20px] w-[20px] lg:h-[36px] lg:w-[36px]"
                      />
                      <a
                        href="mailto:conversations@capcons.com"
                        className="font-secondary text-[12px] leading-[24px] font-normal text-[#400E4D] lg:text-[16px] xl:text-[18px] 2xl:text-[20px] 3xl:text-[24px] lg:font-regular"
                      >
                        coversations@capcons.com
                      </a>
                    </span>
                    <span className="flex items-center gap-[12px] lg:gap-[24px]">
                      <Image
                        src={getImageUrl(
                          'marketing/contact-us/call-filled.svg'
                        )}
                        alt="phone"
                        width={36}
                        height={36}
                        className="h-[20px] w-[20px] lg:h-[36px] lg:w-[36px]"
                      />
                      <div className="flex flex-col gap-[6px] lg:gap-[12px]">
                        <span className="flex flex-col gap-[12px]">
                          <span className="font-secondary text-[14px] leading-[16px] font-light text-[#A5A5A5]">
                            Mon-Fri from 8:00 AM to 5:00 PM
                          </span>
                          <span className="flex items-center gap-[6px]">
                            <Image
                              src={getImageUrl('marketing/contact-us/flag.svg')}
                              alt="phone"
                              width={36}
                              height={36}
                              className="h-[15px] w-[20px] lg:h-[36px] lg:w-[36px]"
                            />
                            <span className="font-secondary text-[12px] leading-[24px] lg:text-[14px] xl:text-[16px] 2xl:text-[18px] 3xl:text-[20px]">
                              +91- 00000-00000
                            </span>
                          </span>
                          <span className="flex items-center gap-[6px]">
                            <Image
                              src={getImageUrl(
                                'marketing/contact-us/flag-us.svg'
                              )}
                              alt="phone"
                              width={36}
                              height={36}
                              className="h-[15px] w-[20px] lg:h-[36px] lg:w-[36px]"
                            />
                            <span className="font-secondary text-[12px] leading-[24px] lg:text-[14px] xl:text-[16px] 2xl:text-[18px] 3xl:text-[20px]">
                              +1 (555) 000-0000
                            </span>
                          </span>
                        </span>
                      </div>
                    </span>
                    <span className="flex items-center gap-[24px]">
                      <Image
                        src={getImageUrl(
                          'marketing/contact-us/location-filled.svg'
                        )}
                        alt="phone"
                        width={36}
                        height={36}
                        className="h-[20px] w-[20px] lg:h-[36px] lg:w-[36px]"
                      />
                      <div className="flex flex-col gap-[12px]">
                        <span className="flex flex-col gap-[12px]">
                          <span className="font-secondary text-[10px] leading-[16px] font-light text-[#A5A5A5] lg:text-[12px] xl:text-[13px] 2xl:text-[14px] 3xl:text-[14px]">
                            Mon-Fri from 8:00 AM to 5:00 PM
                          </span>
                          <span className="flex items-center gap-[6px]">
                            <Image
                              src={getImageUrl('marketing/contact-us/flag.svg')}
                              alt="phone"
                              width={36}
                              height={36}
                              className="h-[15px] w-[20px] lg:h-[36px] lg:w-[36px]"
                            />
                            <span className="font-secondary text-[12px] leading-[24px] lg:text-[14px] xl:text-[16px] 2xl:text-[18px] 3xl:text-[20px]">
                              D 197, Street no.8, Laxmi Nagar, 110092, Delhi.
                            </span>
                          </span>
                          <span className="flex items-center gap-[6px]">
                            <Image
                              src={getImageUrl(
                                'marketing/contact-us/flag-us.svg'
                              )}
                              alt="phone"
                              width={36}
                              height={36}
                              className="h-[15px] w-[20px] lg:h-[36px] lg:w-[36px]"
                            />
                            <span className="font-secondary text-[12px] leading-[24px] lg:text-[14px] xl:text-[16px] 2xl:text-[18px] 3xl:text-[20px]">
                              651 N Broad St, Suite 206, 19709 Middletown,
                              Delaware.
                            </span>
                          </span>
                        </span>
                      </div>
                    </span>
                  </div>
                </div>
              </div>
              <ContactForm />
            </div>

            <div className="px-[16px] py-[40px] lg:px-[150px]">
              <CtaBannerHero />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
