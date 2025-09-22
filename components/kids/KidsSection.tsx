import React, { useState } from 'react';
import { User } from '../../types';
import Quiz from '../shared/Quiz';
import { KIDS_QUIZ_QUESTIONS, KIDS_LEARNING_TOPICS, KIDS_LEADERBOARD_DATA, BADGES, KIDS_VIDEOS } from '../../constants';
import KidsLearning from './KidsLearning';
import TrashSorterGame from './TrashSorterGame';
import Leaderboard from '../shared/Leaderboard';
import VideoGallery from '../shared/VideoGallery';

interface KidsSectionProps {
  user: User;
  onLogout: () => void;
  onUpdateScore: (points: number) => void;
}

const KidsSection: React.FC<KidsSectionProps> = ({ user, onLogout, onUpdateScore }) => {
  const [activeTab, setActiveTab] = useState('home');

  const navItems = [
    { id: 'home', icon: 'fas fa-home', label: 'Home' },
    { id: 'quiz', icon: 'fas fa-question-circle', label: 'Quiz' },
    { id: 'learn', icon: 'fas fa-book-open', label: 'Learn' },
    { id: 'videos', icon: 'fas fa-video', label: 'Videos' },
    { id: 'games', icon: 'fas fa-gamepad', label: 'Games' },
    { id: 'leaderboard', icon: 'fas fa-trophy', label: 'Ranks' },
  ];
  
  const UserProfile: React.FC<{user: User}> = ({ user }) => (
    <div className="bg-white/80 backdrop-blur-sm p-4 rounded-xl flex flex-col items-center text-center font-kid">
        <div className="relative">
            <img src={`https://picsum.photos/seed/${user.username}/100`} alt="avatar" className="w-24 h-24 rounded-full border-4 border-eco-yellow shadow-lg" />
            <span className="absolute bottom-0 right-0 bg-kid-secondary text-white text-xs font-bold px-2 py-1 rounded-full">{user.score} pts</span>
        </div>
        <h3 className="text-xl font-bold text-eco-green-dark mt-3">{user.username}</h3>
        <div className="flex space-x-2 mt-2">
            {BADGES.filter(b => user.score >= b.minScore).map(badge => (
                <div key={badge.name} className="group relative">
                    <i className={`${badge.icon} text-2xl text-eco-yellow`}></i>
                    <div className="absolute bottom-full mb-2 w-max px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {badge.name}
                    </div>
                </div>
            ))}
        </div>
    </div>
  );

  const getGardenStage = (score: number) => {
    if (score < 50) {
      return { icon: 'fas fa-seedling', text: 'Your little seedling is just starting to grow! Keep learning!', color: 'text-yellow-500' };
    } else if (score < 200) {
      return { icon: 'fab fa-pagelines', text: 'Look! It\'s a sprout! You\'re doing great!', color: 'text-lime-500' };
    } else if (score < 500) {
      return { icon: 'fas fa-leaf', text: 'Your plant is getting bigger. Amazing!', color: 'text-green-500' };
    } else {
      return { icon: 'fas fa-tree', text: 'Wow! A big, strong tree! You are a true Planet Hero!', color: 'text-emerald-700' };
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        const gardenStage = getGardenStage(user.score);
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <UserProfile user={user} />
             <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl font-kid text-center">
                <h2 className="text-3xl font-bold text-eco-green-dark mb-4">Your Eco Garden</h2>
                <i className={`${gardenStage.icon} ${gardenStage.color} text-8xl my-4 transition-all duration-500`}></i>
                <p className="text-gray-700 text-lg mb-6">{gardenStage.text}</p>
                 <div className="grid grid-cols-2 gap-4">
                     <button onClick={() => setActiveTab('quiz')} className="bg-eco-red text-white p-4 rounded-lg flex flex-col items-center justify-center space-y-2 hover:scale-105 transition-transform">
                         <i className="fas fa-question-circle text-3xl"></i>
                         <span className="font-bold">Quiz Time</span>
                     </button>
                      <button onClick={() => setActiveTab('games')} className="bg-eco-yellow text-eco-green-dark p-4 rounded-lg flex flex-col items-center justify-center space-y-2 hover:scale-105 transition-transform">
                         <i className="fas fa-gamepad text-3xl"></i>
                         <span className="font-bold">Fun Games</span>
                     </button>
                 </div>
            </div>
          </div>
        );
      case 'quiz':
        return <Quiz questions={KIDS_QUIZ_QUESTIONS} isKid={true} onQuizComplete={onUpdateScore} />;
      case 'learn':
        return <KidsLearning topics={KIDS_LEARNING_TOPICS} />;
      case 'videos':
        return <VideoGallery videos={KIDS_VIDEOS} isKid={true} />;
      case 'games':
        return <TrashSorterGame onGameComplete={onUpdateScore} />;
      case 'leaderboard':
        return <Leaderboard data={KIDS_LEADERBOARD_DATA} user={user} isKid={true} />;
      default:
        return <div>Home</div>;
    }
  };

  return (
    <div className="min-h-screen bg-cover bg-center" style={{backgroundImage: "url('https://picsum.photos/seed/kid-bg/1920/1080')"}}>
      <div className="min-h-screen bg-eco-green-light/80 backdrop-blur-sm flex">
        {/* Sidebar Navigation */}
        <nav className="w-24 bg-eco-green-dark p-4 flex flex-col items-center justify-between shadow-2xl">
            <div>
              <div className="p-2 bg-white rounded-full mb-8">
                  <i className="fas fa-leaf text-4xl text-eco-green-dark"></i>
              </div>
              <ul className="space-y-6">
                {navItems.map(item => (
                  <li key={item.id}>
                    <button
                      onClick={() => setActiveTab(item.id)}
                      className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl transition-all duration-300 ${activeTab === item.id ? 'bg-eco-blue text-white scale-110' : 'bg-white/20 text-eco-green-light hover:bg-eco-blue/50'}`}
                      title={item.label}
                    >
                      <i className={item.icon}></i>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <button onClick={onLogout} title="Logout" className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl bg-red-500/50 text-white hover:bg-red-500 transition-colors">
                <i className="fas fa-sign-out-alt"></i>
            </button>
        </nav>

        {/* Main Content */}
        <main className="flex-1 p-8 overflow-y-auto">
          <header className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-extrabold text-white font-kid" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
              Hello, {user.username}!
            </h1>
          </header>
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default KidsSection;
