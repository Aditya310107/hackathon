
import React, { useState } from 'react';
import { LearningTopic } from '../../types';
import YoutubeEmbed from '../shared/YoutubeEmbed';

interface KidsLearningProps {
  topics: LearningTopic[];
}

const KidsLearning: React.FC<KidsLearningProps> = ({ topics }) => {
  const [selectedTopic, setSelectedTopic] = useState<LearningTopic | null>(topics[0]);

  return (
    <div className="font-kid">
      <h2 className="text-5xl font-bold text-white mb-6 text-center" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
        Explore & Learn
      </h2>
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Video Player */}
        <div className="w-full lg:w-2/3 bg-white/70 backdrop-blur-sm p-4 rounded-2xl shadow-lg">
          {selectedTopic ? (
            <div>
              <YoutubeEmbed embedId={selectedTopic.videoId} title={selectedTopic.title} />
              <h3 className="text-3xl font-bold text-eco-green-dark mt-4">{selectedTopic.title}</h3>
              <p className="text-gray-700 mt-2 text-lg">{selectedTopic.description}</p>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full">
              <p className="text-2xl text-gray-500">Select a topic to watch a video!</p>
            </div>
          )}
        </div>

        {/* Topic List */}
        <div className="w-full lg:w-1/3 bg-white/70 backdrop-blur-sm p-4 rounded-2xl shadow-lg max-h-[70vh] overflow-y-auto">
          <h3 className="text-3xl font-bold text-kid-secondary mb-4">Topics</h3>
          <div className="space-y-4">
            {topics.map(topic => (
              <button
                key={topic.title}
                onClick={() => setSelectedTopic(topic)}
                className={`w-full flex items-center gap-4 p-3 rounded-xl text-left transition-all duration-300 transform hover:scale-105 hover:shadow-xl ${selectedTopic?.title === topic.title ? 'bg-eco-yellow shadow-lg' : 'bg-white'}`}
              >
                <img src={topic.thumbnail} alt={topic.title} className="w-24 h-16 rounded-lg object-cover" />
                <div>
                  <h4 className="font-bold text-xl text-eco-green-dark">{topic.title}</h4>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default KidsLearning;
