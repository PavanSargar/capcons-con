import Image from 'next/image';

import { getImageUrl } from '@/lib/utils';

interface AuthorCardProps {
  name?: string;
  description?: string;
}

const AuthorCard = ({ name, description }: AuthorCardProps) => {
  if (!name) {
    return null;
  }

  const avatarSrc = getImageUrl('marketing/about-us/varun.png');

  const hasValidSrc = avatarSrc && avatarSrc.trim() !== '' && !avatarSrc.includes('undefined');

  return (
    <div className="flex items-start gap-[13px] xl:gap-[11px] 2xl:gap-[13px] rounded-[16px] bg-[#F6F6F6] p-[20px] xl:p-[16px] 2xl:p-[20px]">
      {hasValidSrc ? (
        <Image
          src={avatarSrc}
          alt={`${name} avatar`}
          width={60}
          height={60}
          className="h-[60px] shadow-xs border border-gray-200 w-[60px] xl:h-[50px] xl:w-[50px] 2xl:h-[60px] 2xl:w-[60px] rounded-full"
        />
      ) : (
        <div className="h-[60px] w-[60px] xl:h-[50px] xl:w-[50px] 2xl:h-[60px] 2xl:w-[60px] rounded-full bg-gray-300 flex items-center justify-center">
          <span className="text-gray-600 font-bold text-lg">
            {name.charAt(0).toUpperCase()}
          </span>
        </div>
      )}
      <div className="flex flex-col gap-1">
        <h3 className="text-primary font-secondary leading-normal h3-body1-medium">
          {name}
        </h3>
        {description && (
          <p className="font-secondary leading-relaxed! lg:leading-[20px]! h5-body3-regular text-gray-500">
            {description}
          </p>
        )}
      </div>
    </div>
  );
};

export default AuthorCard;
