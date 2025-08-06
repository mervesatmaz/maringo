import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'react-feather';
import { useNavigate } from 'react-router-dom';

// Sınav verilerini içeren bir dizi oluşturuyoruz
const quizData = [
  {
    text: "Which sentence is correct?",
    options: [
      "She don't like coffee very much.",
      "She doesn't like coffee very much.",
      "She not like coffee very much.",
      "She no likes coffee very much."
    ],
    correctAnswer: 1
  },
  {
    text: "He _____ to the store yesterday.",
    options: [
      "go",
      "goes",
      "went",
      "gone"
    ],
    correctAnswer: 2
  },
  {
    text: "They _____ watching a movie right now.",
    options: [
      "is",
      "are",
      "am",
      "be"
    ],
    correctAnswer: 1
  }
];

export default function MaringoGrammarQuiz() {
  const navigate = useNavigate();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const question = quizData[currentQuestionIndex];
  const isCorrect = selectedAnswer === question.correctAnswer;
  const isLastQuestion = currentQuestionIndex === quizData.length - 1;

  const handleAnswerSelect = (index) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
    setShowFeedback(true);
  };

  const handleNext = () => {
    if (isLastQuestion) {
      alert("Quiz finished! 🎉");
      navigate('/dashboard');
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    }
  };

  const handleBack = () => {
    navigate('/dashboard');
  };

  return (
    <div style={styles.appBackground}> {/* Ana arka plan kapsayıcısı */}
      <div style={styles.container}> {/* Ana uygulama kutusu */}
        
        {/* Header */}
        <div style={styles.header}>
          <button onClick={handleBack} style={styles.backButton}>
            <ArrowLeft size={20} color="#2C3E50" />
          </button>
          <p style={styles.headerTitle}>Grammar Test</p>
          <div style={{ width: '36px' }} /> {/* Boşluk için */}
        </div>

        <p style={styles.progressText}>Question {currentQuestionIndex + 1}/{quizData.length}</p>

        {/* Progress Bar */}
        <div style={styles.progressBar}>
          <div style={{ ...styles.progressFill, width: `${((currentQuestionIndex + 1) / quizData.length) * 100}%` }} />
        </div>

        {/* Question */}
        <div style={styles.questionCard}>
          <p style={styles.questionText}>{question.text}</p>
        </div>

        {/* Options */}
        <div style={styles.optionsContainer}>
          {question.options.map((option, index) => {
            let backgroundColor = '#FFFFFF';
            let borderColor = '#E0E0E0';
            
            if (selectedAnswer !== null) {
              if (index === question.correctAnswer) {
                backgroundColor = '#DFF6DD';
                borderColor = '#4CAF50';
              } else if (index === selectedAnswer) {
                backgroundColor = '#FFEBEB';
                borderColor = '#F44336';
              }
            }

            return (
              <div
                key={index}
                onClick={() => handleAnswerSelect(index)}
                style={{
                  ...styles.option,
                  backgroundColor,
                  borderColor,
                  cursor: selectedAnswer === null ? 'pointer' : 'default',
                }}
              >
                <p style={styles.optionText}>{option}</p>
              </div>
            );
          })}
        </div>

        {/* Feedback */}
        {showFeedback && (
          <div
            style={{
              ...styles.feedbackBox,
              backgroundColor: isCorrect ? '#DFF6DD' : '#FFEBEB',
              borderColor: isCorrect ? '#4CAF50' : '#F44336',
            }}
          >
            <p
              style={{
                fontSize: '16px',
                fontWeight: '600',
                color: isCorrect ? '#2E7D32' : '#C62828',
                margin: 0,
              }}
            >
              {isCorrect
                ? '✅ Correct!'
                : `❌ Incorrect. The correct answer is: "${question.options[question.correctAnswer]}"`}
            </p>
          </div>
        )}

        {/* Next Button */}
        {showFeedback && (
          <button style={styles.nextButton} onClick={handleNext}>
            <p style={styles.nextButtonText}>{isLastQuestion ? 'Finish' : 'Next'}</p>
            <ArrowRight size={18} color="#fff" />
          </button>
        )}
      </div>
    </div>
  );
}

const styles = {
  appBackground: {
    minHeight: '100vh',
    backgroundColor: '#F0F0F0',
    padding: '20px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  container: {
    minHeight: 'calc(100vh - 40px)', // Ekran yüksekliğine göre ayar
    backgroundColor: '#FFFFFF',
    padding: '24px',
    maxWidth: '400px',
    margin: '0 auto',
    boxShadow: '0 0 20px rgba(0,0,0,0.1)',
    borderRadius: '16px',
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '8px',
  },
  backButton: {
    padding: '8px',
    borderRadius: '8px',
    border: 'none',
    backgroundColor: 'transparent',
    cursor: 'pointer',
  },
  headerTitle: {
    fontSize: '22px',
    fontWeight: '700',
    color: '#2C3E50',
    flex: 1,
    textAlign: 'center',
    margin: 0,
  },
  progressText: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#7B8794',
    textAlign: 'center',
    marginBottom: '16px',
  },
  progressBar: {
    height: '4px',
    backgroundColor: '#E0E0E0',
    borderRadius: '2px',
    marginBottom: '24px',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#3A86FF',
    transition: 'width 0.3s ease',
  },
  questionCard: {
    backgroundColor: '#F8F9FA',
    padding: '24px',
    borderRadius: '16px',
    marginBottom: '24px',
    //flexGrow: 1, // Bu kısım içerik boşluğunu dolduracak
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  questionText: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#2C3E50',
    textAlign: 'center',
    margin: 0,
    lineHeight: '1.4',
  },
  optionsContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginBottom: '24px',
  },
  option: {
    borderWidth: '2px',
    borderStyle: 'solid',
    borderRadius: '16px',
    padding: '16px',
    transition: 'background-color 0.2s ease, border-color 0.2s ease',
  },
  optionText: {
    fontSize: '16px',
    fontWeight: '500',
    color: '#2C3E50',
    margin: 0,
  },
  feedbackBox: {
    borderRadius: '12px',
    padding: '16px',
    borderWidth: '1px',
    borderStyle: 'solid',
    marginBottom: '24px',
  },
  nextButton: {
    display: 'flex',
    flexDirection: 'row',
    backgroundColor: '#3A86FF',
    padding: '16px',
    borderRadius: '25px',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    border: 'none',
    cursor: 'pointer',
    width: '100%',
    fontWeight: '600',
    marginTop: 'auto', // En alta itmek için
  },
  nextButtonText: {
    color: '#fff',
    fontSize: '16px',
    fontWeight: '600',
    margin: 0,
  },
};