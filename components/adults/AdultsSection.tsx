import React, { useState } from 'react';
import { User } from '../../types';
import Quiz from '../shared/Quiz';
import { ADULTS_QUIZ_QUESTIONS, ADULTS_LEARNING_TOPICS, ADULTS_LEADERBOARD_DATA, BADGES, ADULTS_ECO_CHALLENGES, ADULTS_VIDEOS } from '../../constants';
import AdultsLearning from './AdultsLearning';
import CarbonFootprintGame from './CarbonFootprintGame';
import Leaderboard from '../shared/Leaderboard';
import VideoGallery from '../shared/VideoGallery';

interface AdultsSectionProps {
  user: User;
  onLogout: () => void;
  onUpdateScore: (points: number) => void;
}

const AdultsSection: React.FC<AdultsSectionProps> = ({ user, onLogout, onUpdateScore }) => {
  const [activeTab, setActiveTab] = useState('home');

  const navItems = [
    { id: 'home', icon: 'fas fa-tachometer-alt', label: 'Dashboard' },
    { id: 'quiz', icon: 'fas fa-graduation-cap', label: 'Quizzes' },
    { id: 'learn', icon: 'fas fa-book', label: 'Learn' },
    { id: 'videos', icon: 'fas fa-film', label: 'Videos' },
    { id: 'games', icon: 'fas fa-cogs', label: 'Simulations' },
    { id: 'leaderboard', icon: 'fas fa-chart-bar', label: 'Leaderboard' },
  ];
  
  const UserProfile: React.FC<{user: User}> = ({ user }) => (
    <div className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center text-center font-adult">
        <img src={`https://picsum.photos/seed/${user.username}/120`} alt="avatar" className="w-28 h-28 rounded-full border-4 border-gray-200" />
        <h3 className="text-2xl font-bold text-adult-primary mt-4">{user.username}</h3>
        <p className="text-lg text-eco-blue font-semibold">{user.score} Points</p>
        <div className="flex space-x-3 mt-3">
             {BADGES.filter(b => user.score >= b.minScore).map(badge => (
                <div key={badge.name} className="group relative">
                    <i className={`${badge.icon} text-2xl text-gray-500`}></i>
                    <div className="absolute bottom-full mb-2 w-max px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {badge.name}: {badge.description}
                    </div>
                </div>
            ))}
        </div>
    </div>
  );


  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1">
                    <UserProfile user={user} />
                </div>
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white p-6 rounded-lg shadow-md font-adult">
                        <h2 className="text-3xl font-bold text-adult-primary mb-2">Welcome Back, {user.username}</h2>
                        <p className="text-gray-600">Your actions today shape tomorrow. Continue your journey to become an eco-champion.</p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-md font-adult">
                      <h3 className="text-2xl font-bold text-adult-primary mb-4">This Week's Eco-Challenges</h3>
                      <div className="space-y-4">
                        {ADULTS_ECO_CHALLENGES.map(challenge => (
                          <div key={challenge.title} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                            <div className="w-10 h-10 bg-eco-green-light rounded-full flex items-center justify-center">
                                <i className={`${challenge.icon} text-eco-green-dark text-xl`}></i>
                            </div>
                            <div className="flex-1">
                                <p className="font-semibold text-gray-800">{challenge.title}</p>
                                <p className="text-sm text-gray-500">{challenge.description}</p>
                            </div>
                            <button className="font-bold text-eco-blue hover:underline whitespace-nowrap">+ {challenge.points} pts</button>
                          </div>
                        ))}
                      </div>
                    </div>
                </div>
            </div>
        );
      case 'quiz':
        return <Quiz questions={ADULTS_QUIZ_QUESTIONS} isKid={false} onQuizComplete={onUpdateScore} />;
      case 'learn':
        return <AdultsLearning topics={ADULTS_LEARNING_TOPICS} />;
      case 'videos':
        return <VideoGallery videos={ADULTS_VIDEOS} isKid={false} />;
      case 'games':
        return <CarbonFootprintGame onGameComplete={onUpdateScore} />;
      case 'leaderboard':
        return <Leaderboard data={ADULTS_LEADERBOARD_DATA} user={user} isKid={false} />;
      default:
        return <div>Home</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 font-adult flex">
        {/* Sidebar Navigation */}
        <nav className="w-64 bg-white p-6 flex flex-col shadow-lg">
            <div className="flex items-center space-x-2 mb-10">
                 <i className="fas fa-leaf text-3xl text-eco-green-dark"></i>
                 <span className="text-2xl font-bold text-adult-primary">Eco Learner</span>
            </div>
            <ul className="space-y-2 flex-1">
                 {navItems.map(item => (
                  <li key={item.id}>
                    <button
                      onClick={() => setActiveTab(item.id)}
                      className={`w-full flex items-center space-x-3 p-3 rounded-lg text-lg transition-colors ${activeTab === item.id ? 'bg-eco-green-dark text-white' : 'text-adult-secondary hover:bg-gray-200'}`}
                    >
                      <i className={`${item.icon} w-6 text-center`}></i>
                      <span>{item.label}</span>
                    </button>
                  </li>
                ))}
            </ul>
            <button onClick={onLogout} className="w-full flex items-center space-x-3 p-3 rounded-lg text-lg text-red-600 hover:bg-red-100 transition-colors">
                <i className="fas fa-sign-out-alt w-6 text-center"></i>
                <span>Logout</span>
            </button>
        </nav>
        
        {/* Main Content */}
        <main className="flex-1 p-8 overflow-y-auto">
           {renderContent()}
        </main>
    </div>
  );
};

export default AdultsSection;
