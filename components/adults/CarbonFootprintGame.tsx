
import React, { useState, useMemo } from 'react';

const CarbonFootprintGame: React.FC<{ onGameComplete: (score: number) => void }> = ({ onGameComplete }) => {
  const [choices, setChoices] = useState({
    transport: 'car',
    diet: 'medium',
    energy: '50',
  });
  const [result, setResult] = useState<number | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setChoices(prev => ({ ...prev, [name]: value }));
    setResult(null);
  };
  
  const calculateFootprint = () => {
    let score = 0;
    // Transport
    if (choices.transport === 'bike') score += 5;
    else if (choices.transport === 'public') score += 15;
    else if (choices.transport === 'car') score += 50;
    // Diet
    if (choices.diet === 'vegan') score += 10;
    else if (choices.diet === 'medium') score += 30;
    else if (choices.diet === 'high') score += 60;
    // Energy
    score += Number(choices.energy);
    
    setResult(score);
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    calculateFootprint();
  };

  const scoreFeedback = useMemo(() => {
      if (result === null) return null;
      if (result < 70) return { text: "Excellent! You have a low carbon footprint.", color: "text-green-600" };
      if (result < 120) return { text: "Good job. There are still areas to improve.", color: "text-yellow-600" };
      return { text: "High footprint. Consider making more eco-friendly choices.", color: "text-red-600" };
  }, [result]);
  
  const handleClaimPoints = () => {
    if (result !== null) {
      const points = Math.max(0, 150 - result); // More points for lower footprint
      onGameComplete(points);
    }
  };

  return (
    <div className="p-8 bg-white rounded-lg shadow-lg font-adult">
      <h2 className="text-3xl font-bold text-adult-primary mb-2">Carbon Footprint Calculator</h2>
      <p className="text-gray-600 mb-6">Estimate your environmental impact based on daily choices.</p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Transport */}
        <div>
          <label className="block text-lg font-semibold text-gray-700 mb-2">How do you primarily commute?</label>
          <select name="transport" value={choices.transport} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-eco-blue">
            <option value="bike">Bicycle / Walk</option>
            <option value="public">Public Transport</option>
            <option value="car">Personal Car</option>
          </select>
        </div>

        {/* Diet */}
        <div>
          <label className="block text-lg font-semibold text-gray-700 mb-2">What best describes your diet?</label>
          <select name="diet" value={choices.diet} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-eco-blue">
            <option value="vegan">Vegan / Vegetarian</option>
            <option value="medium">Average meat consumption</option>
            <option value="high">High meat consumption</option>
          </select>
        </div>

        {/* Energy Usage */}
        <div>
          <label htmlFor="energy" className="block text-lg font-semibold text-gray-700 mb-2">Monthly energy usage (in kWh): <span className="font-bold text-eco-blue">{choices.energy}</span></label>
          <input type="range" id="energy" name="energy" min="10" max="200" value={choices.energy} onChange={handleChange} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer" />
        </div>

        <button type="submit" className="w-full bg-eco-green-dark text-white font-bold py-3 px-4 rounded-lg hover:bg-eco-blue transition duration-300">
          Calculate My Footprint
        </button>
      </form>
      
      {result !== null && (
        <div className="mt-8 p-6 border-t-4 border-eco-blue bg-gray-50 rounded-lg text-center">
            <p className="text-lg text-gray-700">Your estimated carbon score is:</p>
            <p className="text-6xl font-bold text-adult-primary my-2">{result}</p>
            <p className={`text-lg font-semibold ${scoreFeedback?.color}`}>{scoreFeedback?.text}</p>
            <button onClick={handleClaimPoints} className="mt-4 bg-eco-blue text-white font-bold py-2 px-6 rounded-lg hover:bg-eco-green-dark transition-colors">
                Claim {Math.max(0, 150 - result)} Points
            </button>
        </div>
      )}
    </div>
  );
};

export default CarbonFootprintGame;
