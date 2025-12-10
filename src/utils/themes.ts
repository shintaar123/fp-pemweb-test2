export interface ThemeColors {
  background: string;
  primary: string;
  secondary: string;
  accent: string;
  text: string;
  cardBg: string;
}

export const getTheme = (themeName: string = 'candy'): ThemeColors => {
  const themes: Record<string, ThemeColors> = {
    candy: {
      background: 'bg-gradient-to-br from-pink-400 via-purple-400 to-cyan-400',
      primary: 'from-pink-500 to-purple-500',
      secondary: 'from-purple-500 to-cyan-500',
      accent: 'from-yellow-400 to-pink-400',
      text: 'text-purple-800',
      cardBg: 'bg-white/90'
    },
    ocean: {
      background: 'bg-gradient-to-br from-blue-400 via-cyan-400 to-teal-400',
      primary: 'from-blue-500 to-cyan-500',
      secondary: 'from-cyan-500 to-teal-500',
      accent: 'from-teal-400 to-blue-400',
      text: 'text-blue-900',
      cardBg: 'bg-white/85'
    },
    space: {
      background: 'bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600',
      primary: 'from-indigo-500 to-purple-500',
      secondary: 'from-purple-500 to-pink-500',
      accent: 'from-pink-400 to-purple-400',
      text: 'text-purple-100',
      cardBg: 'bg-indigo-900/80'
    },
    forest: {
      background: 'bg-gradient-to-br from-green-400 via-emerald-400 to-teal-400',
      primary: 'from-green-500 to-emerald-500',
      secondary: 'from-emerald-500 to-teal-500',
      accent: 'from-lime-400 to-green-400',
      text: 'text-green-900',
      cardBg: 'bg-white/85'
    },
    sunset: {
      background: 'bg-gradient-to-br from-orange-400 via-pink-400 to-purple-500',
      primary: 'from-orange-500 to-pink-500',
      secondary: 'from-pink-500 to-purple-500',
      accent: 'from-yellow-400 to-orange-400',
      text: 'text-purple-900',
      cardBg: 'bg-white/90'
    },
    neon: {
      background: 'bg-gradient-to-br from-cyan-500 via-blue-600 to-purple-600',
      primary: 'from-cyan-400 to-blue-500',
      secondary: 'from-blue-500 to-purple-500',
      accent: 'from-pink-400 to-cyan-400',
      text: 'text-cyan-100',
      cardBg: 'bg-gray-900/80'
    },
    rainbow: {
      background: 'bg-gradient-to-br from-red-400 via-yellow-400 via-green-400 to-blue-400',
      primary: 'from-red-500 via-yellow-500 to-green-500',
      secondary: 'from-green-500 via-blue-500 to-purple-500',
      accent: 'from-pink-400 via-yellow-400 to-cyan-400',
      text: 'text-gray-900',
      cardBg: 'bg-white/90'
    },
    galaxy: {
      background: 'bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-600',
      primary: 'from-violet-500 to-purple-500',
      secondary: 'from-purple-500 to-fuchsia-500',
      accent: 'from-pink-400 to-violet-400',
      text: 'text-purple-100',
      cardBg: 'bg-violet-900/80'
    }
  };

  return themes[themeName] || themes.candy;
};

export const getThemeEmoji = (themeName: string = 'candy'): string[] => {
  const emojis: Record<string, string[]> = {
    candy: ['🍬', '🍭', '🍡', '🧁', '🍩', '🍰', '🎀'],
    ocean: ['🌊', '🐠', '🐟', '🐙', '🦈', '🐚', '⭐'],
    space: ['🚀', '🌟', '⭐', '🪐', '🌙', '✨', '🛸'],
    forest: ['🌲', '🌳', '🍄', '🦋', '🐿️', '🌿', '🍃'],
    sunset: ['🌅', '☀️', '🌇', '🌤️', '⛅', '🌞', '🌻'],
    neon: ['🌃', '💎', '⚡', '🔮', '💫', '✨', '🌟'],
    rainbow: ['🌈', '🎨', '🎭', '🎪', '🎉', '🎊', '✨'],
    galaxy: ['🌌', '🌠', '💜', '🔮', '✨', '⭐', '💫']
  };

  return emojis[themeName] || emojis.candy;
};