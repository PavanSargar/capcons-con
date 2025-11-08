import React from 'react';

interface CirclePageProps {
  params: Promise<{
    slug: string;
  }>;
}

const CirclePage = async ({ params }: CirclePageProps) => {
  const { slug } = await params;
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <h1 className="text-primary-blue-gem text-4xl font-bold">
        CirclePage Page with dynamic route CirclePage/{slug}
      </h1>
    </div>
  );
};

export default CirclePage;
