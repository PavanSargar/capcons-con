import React from 'react';

type Props = {
  isLoggedIn: boolean;
};

const CircleHome = ({ isLoggedIn }: Props) => {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <h1 className="text-primary-blue-gem text-4xl font-bold">Circle with custom domain</h1>
    </div>
  );
};

export default CircleHome;
