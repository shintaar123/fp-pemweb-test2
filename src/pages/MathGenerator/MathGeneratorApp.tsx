// src/pages/MathGenerator/MathGeneratorApp.tsx

import { useState } from 'react';
// Jalur benar: naik 2 level (../../)
import { getTheme } from '@/utils/themes';
import { MenuScreen } from './MenuScreen';
import { GeneratorScreen } from './GeneratorScreen';
import { Quiz } from './Games/Quiz';
import { MatchUp } from './Games/MatchUp';
import { TrueFalse } from './Games/TrueFalse';
import { FindMatch } from './Games/FindMatch';
import { WhackAMole } from './Games/WhackAMole';
import { GameshowQuiz } from './Games/GameshowQuiz';
import { BalloonPop } from './Games/BalloonPop';
import { MazeChase } from './Games/MazeChase';
import { RankOrder } from './Games/RankOrder';
import { Airplane } from './Games/Airplane';

// PERBAIKAN: Gunakan 'import type' untuk tipe
import type { GameTemplate, GameConfig } from '@/types/math-generator';

export default function MathGeneratorApp() {
  const [currentScreen, setCurrentScreen] = useState<'menu' | 'generator' | 'game'>('menu');
  const [selectedTemplate, setSelectedTemplate] = useState<GameTemplate | null>(null);
  const [gameConfig, setGameConfig] = useState<GameConfig | null>(null);

  const goToGenerator = () => {
    setCurrentScreen('generator');
  };

  const startGame = (template: GameTemplate, config: GameConfig) => {
    setSelectedTemplate(template);
    setGameConfig(config);
    setCurrentScreen('game');
  };

  const backToGenerator = () => {
    setCurrentScreen('generator');
    setSelectedTemplate(null);
    setGameConfig(null);
  };

  const backToMenu = () => {
    setCurrentScreen('menu');
    setSelectedTemplate(null);
    setGameConfig(null);
  };

  const renderGame = () => {
    if (!gameConfig || !selectedTemplate) return null;

    const gameProps = {
      config: gameConfig,
      onBack: backToGenerator,
    };

    switch (selectedTemplate) {
      case 'quiz':
        return <Quiz {...gameProps} />;
      case 'matchup':
        return <MatchUp {...gameProps} />;
      case 'truefalse':
        return <TrueFalse {...gameProps} />;
      case 'findmatch':
        return <FindMatch {...gameProps} />;
      case 'whackamole':
        return <WhackAMole {...gameProps} />;
      case 'gameshow':
        return <GameshowQuiz {...gameProps} />;
      case 'balloonpop':
        return <BalloonPop {...gameProps} />;
      case 'mazechase':
        return <MazeChase {...gameProps} />;
      case 'rankorder':
        return <RankOrder {...gameProps} />;
      case 'airplane':
        return <Airplane {...gameProps} />;
      default:
        return null;
    }
  };
  
  // Terapkan background tema ke seluruh halaman game
  const backgroundClass = gameConfig
    ? getTheme(gameConfig.theme).background
    : currentScreen === 'menu'
    ? 'bg-gradient-to-br from-purple-400 via-pink-300 to-blue-400'
    : 'bg-gradient-to-br from-[#E0F7FA] to-[#FFF8E1]'; // Background untuk GeneratorScreen (halaman setting)

  return (
    <div className={`min-h-screen font-sans ${backgroundClass}`}>
      {currentScreen === 'menu' ? (
        <MenuScreen onStartGenerator={goToGenerator} />
      ) : currentScreen === 'generator' ? (
        <GeneratorScreen onStartGame={startGame} onBack={backToMenu} />
      ) : (
        renderGame()
      )}
    </div>
  );
}