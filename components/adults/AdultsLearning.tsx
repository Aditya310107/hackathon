
import React, { useState } from 'react';
import { LearningTopic } from '../../types';
import YoutubeEmbed from '../shared/YoutubeEmbed';

interface AdultsLearningProps {
  topics: LearningTopic[];
}

const AdultsLearning: React.FC<AdultsLearningProps> = ({ topics }) => {
  const [selectedTopic, setSelectedTopic] = useState<LearningTopic | null>(topics[0]);

  return (
    <div className="font-adult">
      <h2 className="text-4xl font-bold text-adult-primary mb-6 border-b-2 border-gray-200 pb-2">
        Learning Center
      </h2>
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Topic List */}
        <div className="w-full lg:w-1/3 bg-white p-4 rounded-lg shadow-md max-h-[75vh] overflow-y-auto">
          <h3 className="text-xl font-bold text-adult-secondary mb-4">Topics</h3>
          <div className="space-y-2">
            {topics.map(topic => (
              <button
                key={topic.title}
                onClick={() => setSelectedTopic(topic)}
                className={`w-full flex items-start gap-4 p-3 rounded-lg text-left transition-colors duration-200 ${selectedTopic?.title === topic.title ? 'bg-eco-green-light' : 'hover:bg-gray-100'}`}
              >
                <div className="flex-1">
                  <h4 className="font-semibold text-md text-adult-primary">{topic.title}</h4>
                </div>
              </button>
            ))}
          </div>
        </div>
        
        {/* Video Player */}
        <div className="w-full lg:w-2/3">
          {selectedTopic ? (
            <div className="bg-white p-4 rounded-lg shadow-md">
              <YoutubeEmbed embedId={selectedTopic.videoId} title={selectedTopic.title} />
              <h3 className="text-2xl font-bold text-adult-primary mt-4">{selectedTopic.title}</h3>
              <p className="text-gray-600 mt-2">{selectedTopic.description}</p>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full bg-white rounded-lg shadow-md">
              <p className="text-xl text-gray-500">Select a topic to begin.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdultsLearning;
