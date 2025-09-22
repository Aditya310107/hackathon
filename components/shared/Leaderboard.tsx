import React from 'react';
import { LeaderboardEntry, User } from '../../types';

interface LeaderboardProps {
  data: LeaderboardEntry[];
  user: User;
  isKid: boolean;
}

const Leaderboard: React.FC<LeaderboardProps> = ({ data, user, isKid }) => {
  const sortedData = [...data, { rank: 0, username: user.username, score: user.score, avatar: 'fas fa-user' }]
    .sort((a, b) => b.score - a.score)
    .map((item, index) => ({ ...item, rank: index + 1 }));

  const currentUser = sortedData.find(u => u.username === user.username);
  const isUserInTop = data.some(u => u.username === user.username);
  
  const KidsLeaderboard = () => (
    <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-2xl font-kid max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <i className="fas fa-trophy text-7xl text-eco-yellow" style={{ filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.2))' }}></i>
        <h2 className="text-5xl font-extrabold text-eco-green-dark mt-2">Top Planet Heroes</h2>
      </div>
      <div className="space-y-4">
        {sortedData.slice(0, 5).map((entry) => {
          const isCurrentUser = entry.username === user.username;
          return (
            <div key={entry.rank} className={`flex items-center p-4 rounded-xl transition-all duration-300 ${isCurrentUser ? 'bg-eco-yellow scale-105 shadow-lg' : 'bg-white/80'}`}>
              <span className="text-3xl font-bold w-12 text-center text-kid-secondary">{entry.rank}</span>
              <div className="flex items-center gap-4 flex-1">
                <div className="w-12 h-12 rounded-full bg-kid-primary text-white flex items-center justify-center text-2xl">
                    <i className={entry.avatar}></i>
                </div>
                <span className="text-2xl font-semibold text-gray-800">{entry.username}{isCurrentUser && ' (You!)'}</span>
              </div>
              <span className="text-3xl font-bold text-eco-green-dark">{entry.score} pts</span>
            </div>
          );
        })}
      </div>
       {!isUserInTop && currentUser && (
         <>
            <div className="text-center text-4xl my-6">...</div>
            <div className="flex items-center p-4 rounded-xl bg-eco-yellow scale-105 shadow-lg">
                <span className="text-3xl font-bold w-12 text-center text-kid-secondary">{currentUser.rank}</span>
                <div className="flex items-center gap-4 flex-1">
                    <div className="w-12 h-12 rounded-full bg-kid-primary text-white flex items-center justify-center text-2xl">
                        <i className={currentUser.avatar}></i>
                    </div>
                    <span className="text-2xl font-semibold text-gray-800">{currentUser.username} (You!)</span>
                </div>
                <span className="text-3xl font-bold text-eco-green-dark">{currentUser.score} pts</span>
            </div>
         </>
      )}
    </div>
  );
  
  const AdultsLeaderboard = () => (
     <div className="bg-white p-8 rounded-lg shadow-lg font-adult max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold text-adult-primary mb-6 border-b pb-4">Leaderboard</h2>
      <div className="flow-root">
        <ul role="list" className="divide-y divide-gray-200">
          {sortedData.slice(0, 5).map((entry) => {
             const isCurrentUser = entry.username === user.username;
            return (
              <li key={entry.rank} className={`py-4 px-2 rounded-md ${isCurrentUser ? 'bg-eco-green-light' : ''}`}>
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0 w-8 text-center">
                    <span className="text-lg font-bold text-gray-500">{entry.rank}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-lg font-medium text-gray-900 truncate">
                      {entry.username}{isCurrentUser && ' (You)'}
                    </p>
                  </div>
                  <div className="inline-flex items-center text-lg font-semibold text-eco-blue">
                    {entry.score} points
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      {!isUserInTop && currentUser && (
        <div className="mt-6 border-t-2 border-dashed pt-4">
            <div className="py-4 px-2 rounded-md bg-eco-green-light">
                 <div className="flex items-center space-x-4">
                     <div className="flex-shrink-0 w-8 text-center">
                        <span className="text-lg font-bold text-gray-500">{currentUser.rank}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-lg font-medium text-gray-900 truncate">
                            {currentUser.username} (You)
                        </p>
                    </div>
                    <div className="inline-flex items-center text-lg font-semibold text-eco-blue">
                        {currentUser.score} points
                    </div>
                 </div>
            </div>
        </div>
      )}
    </div>
  );

  return isKid ? <KidsLeaderboard /> : <AdultsLeaderboard />;
};

export default Leaderboard;
