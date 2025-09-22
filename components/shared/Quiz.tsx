import React, { useState } from 'react';
import { QuizQuestion } from '../../types';
import YoutubeEmbed from './YoutubeEmbed';

interface QuizProps {
  questions: QuizQuestion[];
  isKid: boolean;
  onQuizComplete: (score: number) => void;
}

interface AdultAnswer {
  question: string;
  selected: string;
  correct: string;
  isCorrect: boolean;
  explanation: string;
  videoUrl?: string;
}

const Quiz: React.FC<QuizProps> = ({ questions, isKid, onQuizComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showSummary, setShowSummary] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [quizFinished, setQuizFinished] = useState(false);
  const [adultsAnswers, setAdultsAnswers] = useState<AdultAnswer[]>([]);
  const [expandedVideo, setExpandedVideo] = useState<string | null>(null);

  const currentQuestion = questions[currentQuestionIndex];
  const pointsPerQuestion = isKid ? 20 : 50;

  const handleAnswerClick = (answer: string) => {
    if (selectedAnswer) return;

    const correct = answer === currentQuestion.correctAnswer;
    setSelectedAnswer(answer);
    setIsCorrect(correct);

    if (correct) {
      setScore(prev => prev + pointsPerQuestion);
    }
    
    if (isKid) {
      setShowSummary(true);
    } else {
        setAdultsAnswers([...adultsAnswers, { 
            question: currentQuestion.question,
            selected: answer,
            correct: currentQuestion.correctAnswer,
            isCorrect: correct,
            explanation: currentQuestion.explanation,
            videoUrl: currentQuestion.videoUrl
        }]);
        setTimeout(nextQuestion, 1000);
    }
  };

  const nextQuestion = () => {
    setShowSummary(false);
    setSelectedAnswer(null);
    setIsCorrect(null);
    setExpandedVideo(null);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setQuizFinished(true);
      if(!isKid) {
        setShowSummary(true);
      }
      onQuizComplete(score);
    }
  };

  const kidSummary = () => (
    <div className="mt-4 p-6 bg-white rounded-xl shadow-lg text-center font-kid">
      <h3 className={`text-3xl font-bold mb-2 ${isCorrect ? 'text-green-500' : 'text-red-500'}`}>
        {isCorrect ? 'Awesome!' : 'Oops!'}
      </h3>
      <p className="text-gray-700 text-lg mb-4">{currentQuestion.explanation}</p>
      {currentQuestion.videoUrl && (
        <div className="my-4">
            <p className="font-bold text-xl mb-2 text-kid-primary">Watch & Learn!</p>
            <YoutubeEmbed embedId={currentQuestion.videoUrl} title="Solution Video" />
        </div>
      )}
      <button onClick={nextQuestion} className="bg-kid-primary text-white font-bold py-3 px-8 rounded-full text-xl hover:bg-kid-secondary transition-transform hover:scale-105">
        {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
      </button>
    </div>
  );
  
  const adultsFinalSummary = () => (
      <div className="p-8 bg-white rounded-lg shadow-xl font-adult max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-adult-primary mb-4 text-center">Quiz Complete!</h2>
          <p className="text-2xl text-gray-700 mb-8 text-center">You scored <span className="font-bold text-eco-blue">{score}</span> points!</p>
          <div className="space-y-6 text-left">
              {adultsAnswers.map((ans, index) => (
                  <div key={index} className={`p-4 rounded-lg border-l-4 ${ans.isCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'}`}>
                      <p className="font-semibold text-lg text-gray-800">{index + 1}. {ans.question}</p>
                      <p className={`mt-2 ${ans.isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                          Your answer: <span className="font-medium">{ans.selected}</span>
                          {!ans.isCorrect && <span className="ml-2 font-medium text-gray-600">(Correct: {ans.correct})</span>}
                      </p>
                       <p className="mt-2 text-sm text-gray-600">{ans.explanation}</p>
                       {ans.videoUrl && (
                         <div className="mt-3">
                            <button onClick={() => setExpandedVideo(expandedVideo === ans.videoUrl ? null : ans.videoUrl)} className="text-sm text-eco-blue font-semibold hover:underline">
                                {expandedVideo === ans.videoUrl ? 'Hide' : 'Show'} Video Solution <i className={`fas fa-chevron-down transition-transform ${expandedVideo === ans.videoUrl ? 'rotate-180' : ''}`}></i>
                            </button>
                            {expandedVideo === ans.videoUrl && (
                                <div className="mt-2">
                                    <YoutubeEmbed embedId={ans.videoUrl} title={`Solution for ${ans.question}`} />
                                </div>
                            )}
                         </div>
                       )}
                  </div>
              ))}
          </div>
      </div>
  );

  if (quizFinished && !isKid) {
      return adultsFinalSummary();
  }

  if (quizFinished && isKid) {
    return (
        <div className="p-8 bg-white rounded-2xl shadow-2xl text-center font-kid">
            <h2 className="text-5xl font-bold text-kid-primary mb-4">You did it!</h2>
            <i className="fas fa-trophy text-7xl text-eco-yellow mb-6"></i>
            <p className="text-3xl text-gray-700">You finished the quiz and scored <span className="font-bold text-kid-secondary">{score}</span> points!</p>
        </div>
    );
  }

  return (
    <div className={`p-4 sm:p-6 md:p-8 rounded-2xl shadow-lg ${isKid ? 'bg-gradient-to-br from-blue-200 to-cyan-200 font-kid' : 'bg-gray-100 font-adult'}`}>
      <div className="flex justify-between items-center mb-4">
        <p className={`text-xl font-bold ${isKid ? 'text-kid-primary' : 'text-adult-primary'}`}>
          Question {currentQuestionIndex + 1} / {questions.length}
        </p>
        <p className={`text-xl font-bold ${isKid ? 'text-kid-secondary' : 'text-eco-blue'}`}>Score: {score}</p>
      </div>
      
      {currentQuestion.image && isKid && (
        <img src={currentQuestion.image} alt="Quiz visual" className="w-full h-48 object-cover rounded-xl mb-6 shadow-md" />
      )}

      <h2 className={`text-2xl md:text-3xl font-bold mb-6 ${isKid ? 'text-gray-800' : 'text-adult-primary'}`}>{currentQuestion.question}</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {currentQuestion.options.map(option => {
          const isSelected = selectedAnswer === option;
          const isCorrectAnswer = currentQuestion.correctAnswer === option;
          
          let buttonClass = `w-full p-4 rounded-lg text-lg font-semibold transition-all duration-200 text-left ${
            isKid ? 'rounded-full text-white' : 'rounded-lg border-2'
          }`;

          if (isSelected) {
            buttonClass += isCorrect ? (isKid ? ' bg-green-500' : ' bg-green-100 border-green-500 text-green-800') : (isKid ? ' bg-red-500' : ' bg-red-100 border-red-500 text-red-800');
          } else if (showSummary && isCorrectAnswer) {
             buttonClass += isKid ? ' bg-green-500' : ' bg-green-100 border-green-500 text-green-800';
          } else {
            buttonClass += isKid ? ' bg-kid-primary hover:bg-kid-secondary' : ' bg-white border-gray-300 hover:bg-gray-50 hover:border-eco-blue text-gray-700';
          }
          
          return (
            <button key={option} onClick={() => handleAnswerClick(option)} disabled={!!selectedAnswer} className={buttonClass}>
              {option}
            </button>
          );
        })}
      </div>

      {showSummary && isKid && kidSummary()}
    </div>
  );
};

export default Quiz;