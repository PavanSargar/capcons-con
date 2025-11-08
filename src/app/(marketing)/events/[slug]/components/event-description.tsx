import React from 'react';

import SpeakersComponent, {
  type Speaker,
} from '@/components/speakers-component';

import { EventSpeaker } from '@/lib/api/types';
import {
  convertEventSpeakersToSpeakers,
  parseEventAgenda,
} from '@/lib/helpers';

type Props = {
  speakers?: EventSpeaker[];
  description?: string;
  agenda?: string;
  speakersType?: 'slider' | 'primary';
};

const EventDescription = ({
  speakers,
  description,
  agenda,
  speakersType = 'slider',
}: Props) => {
  const convertedSpeakers = convertEventSpeakersToSpeakers(speakers);
  const parsedAgenda = parseEventAgenda(agenda);

  return (
    <div className="space-y-12 overflow-hidden">
      <SpeakersComponent
        speakers={convertedSpeakers}
        type={speakersType}
        title="Speakers"
      />

      <div>
        <h2 className="font-secondary text-primary h2-subheading-bold mb-3 lg:mb-6 leading-[20px] lg:leading-[40px]">
          Description:
        </h2>
       
        <div className="font-tertiary text-editor space-y-4 text-justify text-sm leading-[18px] font-medium text-[#2E134D] md:text-[24px] md:leading-normal md:font-normal">
          {description ? (
            <div className='text-tertiary' dangerouslySetInnerHTML={{ __html: description }} />
          ) : (
            <p>No description available</p>
          )}
        </div>
      </div>

      <div>
        <h2 className="font-secondary text-primary h2-subheading-bold mb-6 hidden leading-[20px] font-bold! lg:block lg:leading-[40px]">
          Agenda:
        </h2>
        <h2 className="font-secondary lg:hidden block text-primary h2-subheading-bold mb-3 lg:mb-6 leading-[20px] lg:leading-[40px]">
          Agenda:
        </h2>
        <ul className="text-primary font-secondary space-y-3 text-justify text-[14px] leading-[24px] font-medium lg:text-[18px]">
          {parsedAgenda?.length > 0 ? (
            parsedAgenda.map((item, index) => (
              <li key={index} className="flex items-start">
                <span className="mt-2 mr-3 inline-block h-2 w-2 flex-shrink-0 rounded-full bg-black"></span>
                <div>
                  <span className="font-medium h4-body2-medium">{item?.time}</span>
                  <br />
                  <span className="font-bold h4-body2-bold">{item?.activity}</span>
                </div>
              </li>
            ))
          ) : (
            <li>No agenda available</li>
          )}
        </ul>
      </div>

      <div>
        {/* <SpeakersComponent
          speakers={convertedSpeakers?.slice?.(0, 2) || []}
          type="primary"
          title="Speakers"
        /> */}
      </div>
    </div>
  );
};

export default EventDescription;
