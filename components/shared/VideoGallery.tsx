import React, { useState } from 'react';
import { Video } from '../../types';
import YoutubeEmbed from './YoutubeEmbed';

interface VideoGalleryProps {
  videos: Video[];
  isKid: boolean;
}

const VideoGallery: React.FC<VideoGalleryProps> = ({ videos, isKid }) => {
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(videos[0] || null);

  const containerClass = isKid 
    ? "font-kid" 
    : "font-adult";
  
  const headerClass = isKid
    ? "text-5xl font-bold text-white mb-6 text-center"
    : "text-4xl font-bold text-adult-primary mb-6 border-b-2 border-gray-200 pb-2";

  const listContainerClass = isKid
    ? "w-full lg:w-1/3 bg-white/70 backdrop-blur-sm p-4 rounded-2xl shadow-lg max-h-[70vh] overflow-y-auto"
    : "w-full lg:w-1/3 bg-white p-4 rounded-lg shadow-md max-h-[75vh] overflow-y-auto";

  const videoContainerClass = isKid
    ? "w-full lg:w-2/3 bg-white/70 backdrop-blur-sm p-4 rounded-2xl shadow-lg"
    : "w-full lg:w-2/3";
  
  const videoPlayerWrapperClass = isKid ? "" : "bg-white p-4 rounded-lg shadow-md";

  return (
    <div className={containerClass}>
      <h2 className={headerClass} style={isKid ? { textShadow: '2px 2px 4px rgba(0,0,0,0.5)' } : {}}>
        Video Center
      </h2>
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Video Player */}
        <div className={videoContainerClass}>
          {selectedVideo ? (
            <div className={videoPlayerWrapperClass}>
              <YoutubeEmbed embedId={selectedVideo.videoId} title={selectedVideo.title} />
              <h3 className={`mt-4 ${isKid ? 'text-3xl font-bold text-eco-green-dark' : 'text-2xl font-bold text-adult-primary'}`}>{selectedVideo.title}</h3>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full">
              <p className="text-2xl text-gray-500">Select a video to watch!</p>
            </div>
          )}
        </div>

        {/* Video List */}
        <div className={listContainerClass}>
          <h3 className={`mb-4 ${isKid ? 'text-3xl font-bold text-kid-secondary' : 'text-xl font-bold text-adult-secondary'}`}>
            More Videos
          </h3>
          <div className="space-y-4">
            {videos.map(video => (
              <button
                key={video.videoId}
                onClick={() => setSelectedVideo(video)}
                className={`w-full flex items-center gap-4 p-3 rounded-xl text-left transition-all duration-300 transform hover:scale-105 hover:shadow-xl ${
                  isKid 
                  ? (selectedVideo?.videoId === video.videoId ? 'bg-eco-yellow shadow-lg' : 'bg-white')
                  : (selectedVideo?.videoId === video.videoId ? 'bg-eco-green-light' : 'hover:bg-gray-100')
                }`}
              >
                <img src={video.thumbnail} alt={video.title} className="w-24 h-16 rounded-lg object-cover" />
                <div>
                  <h4 className={`font-bold ${isKid ? 'text-xl text-eco-green-dark' : 'text-md text-adult-primary'}`}>{video.title}</h4>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoGallery;
