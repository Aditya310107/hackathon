
import React, { useState, useEffect, useCallback } from 'react';
import { User, View } from './types';
import KidsSection from './components/kids/KidsSection';
import AdultsSection from './components/adults/AdultsSection';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<View>(View.LOGIN);
  const [usernameInput, setUsernameInput] = useState('');
  const [ageInput, setAgeInput] = useState('');

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('eco-learner-user');
      if (savedUser) {
        const parsedUser: User = JSON.parse(savedUser);
        setUser(parsedUser);
        if (parsedUser.age < 13) {
          setView(View.KIDS_SECTION);
        } else {
          setView(View.ADULTS_SECTION);
        }
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      localStorage.removeItem('eco-learner-user');
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (usernameInput.trim()) {
      setUser({
        username: usernameInput.trim(),
        age: 0, 
        score: 0,
        badges: [],
      });
      setView(View.AGE_PROMPT);
    }
  };

  const handleAgeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const age = parseInt(ageInput, 10);
    if (user && !isNaN(age) && age > 0) {
      const updatedUser = { ...user, age };
      setUser(updatedUser);
      localStorage.setItem('eco-learner-user', JSON.stringify(updatedUser));
      if (age < 13) {
        setView(View.KIDS_SECTION);
      } else {
        setView(View.ADULTS_SECTION);
      }
    }
  };
  
  const handleUpdateScore = useCallback((points: number) => {
    setUser(currentUser => {
      if (!currentUser) return null;
      const updatedUser = { ...currentUser, score: currentUser.score + points };
      localStorage.setItem('eco-learner-user', JSON.stringify(updatedUser));
      return updatedUser;
    });
  }, []);


  const handleLogout = () => {
    localStorage.removeItem('eco-learner-user');
    setUser(null);
    setUsernameInput('');
    setAgeInput('');
    setView(View.LOGIN);
  };

  const renderContent = () => {
    switch (view) {
      case View.LOGIN:
        return (
          <div className="flex flex-col items-center justify-center min-h-screen bg-eco-green-light font-adult">
            <div className="p-10 bg-white rounded-2xl shadow-2xl text-center max-w-md w-full">
              <i className="fas fa-leaf text-6xl text-eco-green-dark mb-4"></i>
              <h1 className="text-4xl font-bold text-eco-green-dark mb-2">Welcome to Eco Learner!</h1>
              <p className="text-gray-600 mb-8">Let's save the planet together.</p>
              <form onSubmit={handleLogin} className="space-y-6">
                <input
                  type="text"
                  value={usernameInput}
                  onChange={(e) => setUsernameInput(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-eco-blue"
                />
                <button type="submit" className="w-full bg-eco-green-dark text-white font-bold py-3 px-4 rounded-lg hover:bg-eco-blue transition duration-300">
                  Start Learning
                </button>
              </form>
            </div>
          </div>
        );
      case View.AGE_PROMPT:
        return (
          <div className="flex flex-col items-center justify-center min-h-screen bg-eco-green-light font-adult">
            <div className="p-10 bg-white rounded-2xl shadow-2xl text-center max-w-md w-full">
               <i className="fas fa-birthday-cake text-6xl text-eco-blue mb-4"></i>
              <h1 className="text-3xl font-bold text-eco-green-dark mb-2">How old are you?</h1>
               <p className="text-gray-600 mb-8">This helps us create the best experience for you.</p>
              <form onSubmit={handleAgeSubmit} className="space-y-6">
                <input
                  type="number"
                  value={ageInput}
                  onChange={(e) => setAgeInput(e.target.value)}
                  placeholder="Enter your age"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-eco-blue"
                />
                <button type="submit" className="w-full bg-eco-blue text-white font-bold py-3 px-4 rounded-lg hover:bg-eco-green-dark transition duration-300">
                  Continue
                </button>
              </form>
            </div>
          </div>
        );
      case View.KIDS_SECTION:
        if (user) return <KidsSection user={user} onLogout={handleLogout} onUpdateScore={handleUpdateScore} />;
        return null;
      case View.ADULTS_SECTION:
        if (user) return <AdultsSection user={user} onLogout={handleLogout} onUpdateScore={handleUpdateScore} />;
        return null;
      default:
        return <div>Loading...</div>;
    }
  };

  return <div className="App">{renderContent()}</div>;
};

export default App;
