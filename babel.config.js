module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['.'],
        alias: {
          '@components': './src/components',
          '@screens': './src/screens',
          '@assets': './src/assets',
          '@navigation': './src/navigation',
          '@contexts': './src/contexts',
          '@stores': './src/stores/index',
          '@api': './src/api',
          '@hooks': './src/hooks',
          '@query': './src/query',
        },
        extensions: [
          '.ios.tsx',
          '.android.tsx',
          '.tsx',
          '.ios.ts',
          '.android.ts',
          '.ts',
          '.ios.js',
          '.android.js',
          '.js',
          '.json',
        ],
      },
    ],
    'react-native-worklets/plugin',
  ],
};
