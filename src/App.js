import { useNavigate } from 'react-router-dom';
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MaringoLoginScreen from './screens/MaringoLoginScreen';
import MaringoDashboard from './screens/MaringoDashboard';
import MaringoGrammarQuiz from './screens/MaringoGrammarQuiz';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MaringoLoginScreen />} />
        <Route path="/dashboard" element={<MaringoDashboard />} />
        <Route path="/quiz" element={<MaringoGrammarQuiz />} />
      </Routes>
    </Router>
  );
}

export default App;
