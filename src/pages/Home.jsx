import React, { useEffect, useState, useCallback } from 'react';
import { useTypingGame } from '../hooks/useTypingGame';
import { fetchRandomQuote } from '../services/api';
import TypingArea from '../components/TypingArea';
import ScoreDisplay from '../components/ScoreDisplay';
import { RotateCcw } from 'lucide-react';

const Home = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const defaultText = "Welcome to the typing test. Press any key to begin and test your exact spacing layout setup.";
  const { status, text, userInput, wpm, accuracy, elapsedTime, resetGame } = useTypingGame(defaultText);

  const fetchQuote = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const quote = await fetchRandomQuote();
      resetGame(quote);
    } catch (err) {
      setError("Failed to fetch. Using fallback text.");
      resetGame(defaultText);
    } finally {
      setLoading(false);
    }
  }, [resetGame]);

  useEffect(() => {
    fetchQuote();
  }, [fetchQuote]);

  const handleRestart = () => {
    fetchQuote();
  };

  return (
    <div className="w-full flex justify-center mt-12 mb-12 flex-1 relative z-10 px-6">
      <div className="w-full max-w-4xl flex flex-col items-center">
        
        <div className="w-full flex justify-end mb-4">
          <button 
            onClick={handleRestart}
            className="p-3 rounded-full bg-primary-surface border border-white/5 shadow-xl hover:bg-white/10 hover:scale-110 transition-all duration-300 focus:outline-none"
            title="Restart Test"
            tabIndex={-1}
          >
            <RotateCcw className="text-text-main w-5 h-5" />
          </button>
        </div>

        {loading ? (
          <div className="w-full max-w-4xl p-8 flex justify-center py-20 flex-col items-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent mb-4"></div>
            <p className="text-text-dim text-sm animate-pulse">Loading exact quotes...</p>
          </div>
        ) : (
          <TypingArea text={text} userInput={userInput} />
        )}

        <ScoreDisplay wpm={wpm} accuracy={accuracy} elapsedTime={elapsedTime} />

        {status === 'idle' && !loading && (
          <div className="mt-12 text-text-dim text-sm animate-pulse z-10">
            Start typing to begin the test
          </div>
        )}

        {error && (
          <div className="fixed bottom-4 right-4 bg-primary-surface border border-incorrect/50 text-incorrect px-4 py-2 rounded-lg text-sm shadow-xl z-50">
            {error}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
