
import React, { useState, useCallback } from 'react';

type TrashCategory = 'recycle' | 'compost' | 'trash';

interface TrashItem {
  id: number;
  name: string;
  icon: string;
  category: TrashCategory;
}

const initialTrashItems: TrashItem[] = [
  { id: 1, name: 'Plastic Bottle', icon: 'fas fa-bottle-water', category: 'recycle' },
  { id: 2, name: 'Apple Core', icon: 'fas fa-apple-alt', category: 'compost' },
  { id: 3, name: 'Candy Wrapper', icon: 'fas fa-candy-cane', category: 'trash' },
  { id: 4, name: 'Newspaper', icon: 'far fa-newspaper', category: 'recycle' },
  { id: 5, name: 'Banana Peel', icon: 'fas fa-carrot', category: 'compost' }, // No banana icon, using carrot
  { id: 6, name: 'Glass Jar', icon: 'fas fa-wine-bottle', category: 'recycle'},
  { id: 7, name: 'Chip Bag', icon: 'fas fa-cookie', category: 'trash'},
];

const bins: { category: TrashCategory; name: string; color: string; icon: string }[] = [
  { category: 'recycle', name: 'Recycle', color: 'bg-blue-500', icon: 'fas fa-recycle' },
  { category: 'compost', name: 'Compost', color: 'bg-green-600', icon: 'fas fa-leaf' },
  { category: 'trash', name: 'Trash', color: 'bg-gray-700', icon: 'fas fa-trash-alt' },
];

const TrashSorterGame: React.FC<{ onGameComplete: (score: number) => void }> = ({ onGameComplete }) => {
  const [trashItems, setTrashItems] = useState<TrashItem[]>(initialTrashItems);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, item: TrashItem) => {
    e.dataTransfer.setData('application/json', JSON.stringify(item));
  };
  
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, binCategory: TrashCategory) => {
    e.preventDefault();
    const item: TrashItem = JSON.parse(e.dataTransfer.getData('application/json'));
    
    if (item.category === binCategory) {
      setScore(s => s + 15);
      setTrashItems(items => items.filter(i => i.id !== item.id));
      setFeedback({ message: 'Great job!', type: 'success' });
    } else {
      setScore(s => s - 5);
      setFeedback({ message: `Oops! ${item.name} doesn't go there.`, type: 'error' });
    }
    setTimeout(() => setFeedback(null), 1500);
  };
  
  const handleGameEnd = useCallback(() => {
     onGameComplete(score);
  }, [onGameComplete, score]);
  
  if (trashItems.length === 0) {
    return (
        <div className="text-center p-8 bg-white/80 rounded-2xl shadow-lg font-kid">
            <h2 className="text-4xl font-bold text-eco-green-dark mb-4">All Clean!</h2>
            <i className="fas fa-party-popper text-6xl text-eco-yellow"></i>
            <p className="text-2xl mt-4">You sorted everything! Your final score is <span className="font-bold text-kid-primary">{score}</span> points.</p>
            <button onClick={handleGameEnd} className="mt-6 bg-kid-secondary text-white font-bold py-3 px-6 rounded-full text-xl hover:scale-105 transition-transform">
                Claim Points
            </button>
        </div>
    );
  }

  return (
    <div className="p-6 bg-white/80 rounded-2xl shadow-lg font-kid">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-3xl font-bold text-eco-green-dark">Trash Sorter!</h2>
        <div className="text-2xl font-bold text-kid-secondary">Score: {score}</div>
      </div>
      <p className="text-gray-600 mb-6">Drag the items to the correct bin.</p>

      {/* Bins */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {bins.map(bin => (
          <div
            key={bin.category}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, bin.category)}
            className={`p-6 rounded-2xl text-white text-center flex flex-col items-center justify-center transition-all duration-300 border-4 border-dashed border-transparent hover:border-white ${bin.color}`}
          >
            <i className={`${bin.icon} text-4xl mb-2`}></i>
            <span className="text-2xl font-bold">{bin.name}</span>
          </div>
        ))}
      </div>

      {/* Trash Items */}
      <div className="flex flex-wrap justify-center gap-4 p-4 bg-gray-200 rounded-lg min-h-[120px]">
        {trashItems.map(item => (
          <div
            key={item.id}
            draggable
            onDragStart={(e) => handleDragStart(e, item)}
            className="p-4 bg-white rounded-lg shadow-md cursor-grab flex flex-col items-center w-32 hover:scale-110 transition-transform"
          >
            <i className={`${item.icon} text-4xl text-gray-700`}></i>
            <span className="mt-2 text-center font-semibold">{item.name}</span>
          </div>
        ))}
      </div>
      
      {feedback && (
        <div className={`fixed bottom-10 right-10 p-4 rounded-lg text-white font-bold text-xl shadow-2xl ${feedback.type === 'success' ? 'bg-green-500' : 'bg-red-500'}`}>
          {feedback.message}
        </div>
      )}
    </div>
  );
};

export default TrashSorterGame;
