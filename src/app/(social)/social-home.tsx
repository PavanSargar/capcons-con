import React from 'react';

import Feed from './(components)/feed';
import Onboarding from './(components)/onboarding';

type Props = {};

const SocialHomePage = (props: Props) => {
  return (
    <>
      <Feed />
      <Onboarding />
    </>
  );
};

export default SocialHomePage;
