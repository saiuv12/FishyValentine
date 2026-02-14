import { useState } from 'react';
import GiftUnwrapping from './components/GiftUnwrapping';
import QuestionPage from './components/QuestionPage';
import MainPage from './components/MainPage';
import './App.css';

type PageState = 'unwrapping' | 'question' | 'main';

function App() {
  const [currentPage, setCurrentPage] = useState<PageState>('unwrapping');

  const handleUnwrappingComplete = () => {
    setCurrentPage('question');
  };

  const handleYesClick = () => {
    setCurrentPage('main');
  };

  return (
    <div className="w-full min-h-screen">
      {currentPage === 'unwrapping' && (
        <GiftUnwrapping onComplete={handleUnwrappingComplete} />
      )}
      
      {currentPage === 'question' && (
        <QuestionPage onYesClick={handleYesClick} />
      )}
      
      {currentPage === 'main' && (
        <MainPage />
      )}
    </div>
  );
}

export default App;
