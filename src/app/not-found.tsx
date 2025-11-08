import Image from 'next/image';

import { getImageUrl } from '@/lib/utils';

export default function NotFound() {
  return (
    <div className=" flex bg-black h-screen w-screen absolute  top-0 left-0 z-50 items-center justify-center overflow-hidden">
        <Image
          src={getImageUrl('marketing/404.png')}
          alt="404 - Page Not Found"
          width={1920}
          height={1080}
          className="h-full w-full hidden lg:flex object-cover object-center sm:object-contain md:mt-[-50px] lg:mt-[-100px] lg:h-auto"
          priority
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 100vw, (max-width: 1200px) 100vw, 100vw"
        />
        <Image
          src={getImageUrl('marketing/404-mobile.png')}
          alt="404 - Page Not Found"
          width={1920}
          height={1080}
          className="h-full w-full lg:hidden block object-contain object-center sm:object-contain md:mt-[-50px] lg:mt-[-100px] lg:h-auto"
          priority
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 100vw, (max-width: 1200px) 100vw, 100vw"
        />
    </div>
  );
}
