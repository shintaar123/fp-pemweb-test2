import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Trophy, Star } from 'lucide-react';
import type { GameConfig } from '@/types/math-generator';
import { getTheme } from '@/utils/themes'; // Import utility function
interface QuizProps {
  config: GameConfig;
  onBack: () => void;
}

export function Quiz({ config, onBack }: QuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  const question = config.questions[currentQuestion];
  const themeColors = getTheme(config.theme); // Get theme colors

  const handleAnswer = (answer: number) => {
    setSelectedAnswer(answer);
    setShowResult(true);

    if (answer === question.answer) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentQuestion < config.questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        setGameOver(true);
      }
    }, 1500);
  };

  if (gameOver) {
    return (
      // Menggunakan background dari tema yang dipilih
      <div className={`min-h-screen flex items-center justify-center p-8 ${themeColors.background}`}>
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', duration: 0.8 }}
          className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-12 text-center max-w-md"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <Trophy className="w-24 h-24 mx-auto mb-6 text-yellow-500" />
          </motion.div>
          {/* Menggunakan gradient dari tema untuk judul */}
          <h2 className={`mb-4 text-transparent bg-clip-text bg-gradient-to-r ${themeColors.primary}`}>
            Quiz Complete!
          </h2>
          <div className="mb-6">
            <div className="text-6xl mb-2">{score}/{config.questions.length}</div>
            <p className="text-gray-600">Correct Answers</p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={onBack}
              // Menggunakan primary color dari tema
              className={`flex-1 py-3 bg-gradient-to-r ${themeColors.primary} text-white rounded-xl hover:scale-105 transition-transform`}
            >
              New Game
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    // Menggunakan background dari tema yang dipilih
    <div className={`min-h-screen p-8 ${themeColors.background}`}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onBack}
            className="flex items-center gap-2 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </motion.button>

          <div className="flex items-center gap-6">
            <div className="bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg">
              <span className="text-gray-600">Question </span>
              <span>{currentQuestion + 1}/{config.questions.length}</span>
            </div>
            {/* Menggunakan accent color dari tema untuk skor */}
            <div className={`flex items-center gap-2 bg-gradient-to-r ${themeColors.accent} px-6 py-3 rounded-full shadow-lg text-white`}>
              <Star className="w-5 h-5" />
              <span>{score}</span>
            </div>
          </div>
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -100, opacity: 0 }}
            className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-12 mb-8"
          >
            <div className="text-center mb-12">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.2 }}
                // Menggunakan primary color dari tema untuk kotak pertanyaan
                className={`inline-block bg-gradient-to-r ${themeColors.primary} text-white px-12 py-8 rounded-3xl text-6xl shadow-xl`}
              >
                {question.question} = ?
              </motion.div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {question.options?.map((option, index) => {
                const isSelected = selectedAnswer === option;
                const isCorrect = option === question.answer;
                const showCorrect = showResult && isCorrect;
                const showWrong = showResult && isSelected && !isCorrect;

                return (
                  <motion.button
                    key={index}
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: index * 0.1, type: 'spring' }}
                    whileHover={!showResult ? { scale: 1.05 } : {}}
                    whileTap={!showResult ? { scale: 0.95 } : {}}
                    onClick={() => !showResult && handleAnswer(option)}
                    disabled={showResult}
                    className={`py-8 rounded-2xl text-3xl transition-all ${
                      showCorrect
                        ? 'bg-gradient-to-r from-green-500 to-teal-500 text-white shadow-xl scale-110' // Warna Hijau untuk Benar
                        : showWrong
                        ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-xl' // Warna Merah untuk Salah
                        : `bg-gradient-to-r ${themeColors.secondary} text-white hover:shadow-xl` // Warna Sekunder dari tema
                    }`}
                  >
                    {option}
                    {showCorrect && <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="ml-3"
                    >✓</motion.span>}
                    {showWrong && <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="ml-3"
                    >✗</motion.span>}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}