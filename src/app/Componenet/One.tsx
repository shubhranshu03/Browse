import Image from 'next/image';
import React from 'react';

const One: React.FC = () => {
  return (
    <div className="flex justify-center items-center min-h-screen p-8 bg-[#F0F0F0]">
      <div className="max-w-full max-h-full">
        <Image 
          src="/one.png" 
          alt="One Image" 
          width={1200} 
          height={800} 
          className="object-contain w-full h-full"
        />
      </div>
    </div>
  );
};

export default One;
