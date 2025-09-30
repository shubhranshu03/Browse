import React from 'react';

const VideoPlayer = () => {
  return (
    <div className="w-full h-screen bg-gray-100 flex items-center justify-center p-8">
      <video
        className="w-full h-full object-cover rounded-3xl shadow-2xl"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="/demo.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

export default VideoPlayer;