
import React from 'react';

interface YoutubeEmbedProps {
  embedId: string;
  title: string;
}

const YoutubeEmbed: React.FC<YoutubeEmbedProps> = ({ embedId, title }) => (
  <div className="aspect-w-16 aspect-h-9">
    <iframe
      width="100%"
      height="100%"
      src={`https://www.youtube.com/embed/${embedId}`}
      frameBorder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
      title={title}
      className="rounded-lg shadow-lg"
    />
  </div>
);

export default YoutubeEmbed;
