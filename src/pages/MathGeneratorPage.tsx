import { useState } from 'react';
import { motion } from 'motion/react';
import { Brain, Settings, Play, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Components
import { MathGenerator } from '@/components/MathGenerator';
import Navbar from '@/components/ui/layout/Navbar';
import { Button } from '@/components/ui/button';

// Game Components
import { Quiz } from '@/components/games/Quiz';
import { MatchUp } from '@/components/games/MatchUp';
import { TrueOrFalse } from '@/components/games/TrueOrFalse';
import { FindTheMatch } from '@/components/games/FindTheMatch';
import { WhackAMole } from '@/components/games/WhackAMole';
import { GameshowQuiz } from '@/components/games/GameshowQuiz';
import { BalloonPop } from '@/components/games/BalloonPop';
import { MazeChase } from '@/components/games/MazeChase';
import { RankOrder } from '@/components/games/RankOrder';
import { Airplane } from '@/components/games/Airplane';

// Types (Disamakan dengan App.tsx untuk konsistensi)
export interface MathQuestion {
  question: string;
  answer: number;
  options?: number[];
  display: string;
}

export interface GameSettings {
  operation: 'addition' | 'subtraction' | 'multiplication' | 'division';
  minNumber: number;
  maxNumber: number;
  questionCount: number;
}

export default function MathGeneratorPage() {
  const navigate = useNavigate();
  const [currentScreen, setCurrentScreen] = useState<'home' | 'generator' | 'playing'>('home');
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [questions, setQuestions] = useState<MathQuestion[]>([]);
  const [gameSettings, setGameSettings] = useState<GameSettings>({
    operation: 'addition',
    minNumber: 1,
    maxNumber: 10,
    questionCount: 10,
  });

  const gameTemplates = [
    { id: 'quiz', name: 'Quiz', icon: '📝', description: 'Standard quiz format', color: 'from-blue-500 to-purple-600' },
    { id: 'matchup', name: 'Match up', icon: '🔗', description: 'Matching pairs game', color: 'from-green-500 to-teal-600' },
    { id: 'truefalse', name: 'True or false', icon: '✓✗', description: 'Binary choice questions', color: 'from-orange-500 to-red-600' },
    { id: 'findmatch', name: 'Find the match', icon: '🎴', description: 'Memory card game', color: 'from-pink-500 to-rose-600' },
    { id: 'whackamole', name: 'Whack-a-mole', icon: '🔨', description: 'Interactive whack game', color: 'from-yellow-500 to-orange-600' },
    { id: 'gameshow', name: 'Gameshow quiz', icon: '📺', description: 'TV-style gameshow', color: 'from-purple-500 to-indigo-600' },
    { id: 'balloon', name: 'Balloon pop', icon: '🎈', description: 'Pop balloons game', color: 'from-cyan-500 to-blue-600' },
    { id: 'maze', name: 'Maze chase', icon: '🏃', description: 'Maze navigation game', color: 'from-emerald-500 to-green-600' },
    { id: 'rankorder', name: 'Rank order', icon: '📊', description: 'Ordering items game', color: 'from-violet-500 to-purple-600' },
    { id: 'airplane', name: 'Airplane', icon: '✈️', description: 'Flying game format', color: 'from-sky-500 to-blue-600' },
  ];

  const handleStartGame = (template: string) => {
    setSelectedTemplate(template);
    setCurrentScreen('generator');
  };

  const handlePlayGame = (generatedQuestions: MathQuestion[], settings: GameSettings) => {
    setQuestions(generatedQuestions);
    setGameSettings(settings);
    setCurrentScreen('playing');
  };

  const handleBackToHome = () => {
    setCurrentScreen('home');
    setSelectedTemplate(null);
    setQuestions([]);
  };

  const handleBackToGenerator = () => {
    setCurrentScreen('generator');
  };

  const handleBackToDashboard = () => {
    navigate('/');
  };

  const renderGame = () => {
    const commonProps = { 
      questions, 
      onComplete: handleBackToGenerator, 
      settings: gameSettings 
    };
    
    // Kita bungkus dalam div relative agar tidak overlap dengan navbar
    return (
      <div className="relative w-full overflow-hidden">
        {(() => {
          switch (selectedTemplate) {
            case 'quiz': return <Quiz {...commonProps} />;
            case 'matchup': return <MatchUp {...commonProps} />;
            case 'truefalse': return <TrueOrFalse {...commonProps} />;
            case 'findmatch': return <FindTheMatch {...commonProps} />;
            case 'whackamole': return <WhackAMole {...commonProps} />;
            case 'gameshow': return <GameshowQuiz {...commonProps} />;
            case 'balloon': return <BalloonPop {...commonProps} />;
            case 'maze': return <MazeChase {...commonProps} />;
            case 'rankorder': return <RankOrder {...commonProps} />;
            case 'airplane': return <Airplane {...commonProps} />;
            default: return <div>Game not found</div>;
          }
        })()}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      
      <div className="flex-1 flex flex-col">
        {currentScreen === 'playing' ? (
          renderGame()
        ) : currentScreen === 'generator' ? (
          <div className="flex-1 bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 p-4 md:p-8">
            <div className="container mx-auto max-w-4xl">
              <Button
                variant="outline"
                onClick={handleBackToHome}
                className="mb-6 bg-white hover:bg-white/90 shadow-sm border-0"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Templates
              </Button>
              
              <MathGenerator
                templateName={gameTemplates.find(t => t.id === selectedTemplate)?.name || ''}
                onPlay={handlePlayGame}
              />
            </div>
          </div>
        ) : (
          <div className="flex-1 bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 py-12 px-4">
            <div className="container mx-auto">
              {/* Header */}
              <div className='flex justify-start mb-6'>
                 <Button variant="ghost" onClick={handleBackToDashboard} className='hover:bg-white/20'>
                    <ArrowLeft className="w-5 h-5 mr-2" /> Back to Dashboard
                 </Button>
              </div>

              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-12"
              >
                <div className="flex items-center justify-center gap-3 mb-4">
                  <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl shadow-lg">
                    <Brain className="w-10 h-10 text-white" />
                  </div>
                  <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Math Quiz Generator
                  </h1>
                </div>
                <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                  Create engaging math games instantly. Choose a template, customize parameters, and play!
                </p>
              </motion.div>

              {/* Game Templates Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 max-w-7xl mx-auto">
                {gameTemplates.map((template, index) => (
                  <motion.div
                    key={template.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="group cursor-pointer h-full"
                    onClick={() => handleStartGame(template.id)}
                  >
                    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
                      <div className={`h-32 bg-gradient-to-br ${template.color} flex items-center justify-center relative overflow-hidden`}>
                        <motion.div
                          className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"
                        />
                        <span className="text-5xl filter drop-shadow-lg">{template.icon}</span>
                      </div>
                      <div className="p-4 flex flex-col flex-1">
                        <h3 className="text-lg font-bold mb-1 text-slate-800">{template.name}</h3>
                        <p className="text-gray-500 text-sm mb-4 flex-1">{template.description}</p>
                        <Button className={`w-full bg-gradient-to-r ${template.color} border-0 shadow-sm hover:shadow-md`}>
                          <Play className="w-4 h-4 mr-2" />
                          Create
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Features Info */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
              >
                <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 text-center shadow-lg border border-white/50">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-3 shadow-md">
                    <Settings className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold mb-2 text-slate-800">Customizable</h3>
                  <p className="text-gray-600 text-sm">Adjust difficulty, operations, and number ranges to fit your needs.</p>
                </div>
                <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 text-center shadow-lg border border-white/50">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-3 shadow-md">
                    <Play className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold mb-2 text-slate-800">Interactive</h3>
                  <p className="text-gray-600 text-sm">Engaging gameplay with smooth animations and instant feedback.</p>
                </div>
                <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 text-center shadow-lg border border-white/50">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-3 shadow-md">
                    <Brain className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold mb-2 text-slate-800">Educational</h3>
                  <p className="text-gray-600 text-sm">Learn math concepts while having fun with diverse game modes.</p>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}