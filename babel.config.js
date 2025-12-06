module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        alias: {
          '@': './src',
        },
      },
    ],
    [
      'react-native-unistyles/plugin',
      {
        root: 'src',
      },
    ],
    'react-native-worklets/plugin',
  ],
};
