module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    'react-native-reanimated/plugin', // Quan trọng: Plugin này phải ở cuối cùng
  ],
};
