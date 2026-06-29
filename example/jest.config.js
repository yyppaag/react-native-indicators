module.exports = {
  preset: 'react-native',
  moduleNameMapper: {
    // Resolve the library to its local TypeScript source (same as Metro).
    '^react-native-indicators$': '<rootDir>/../src/index.ts',
    // Dedupe react / react-native to the example's single (mocked) copy, even
    // when imported from the linked library source under ../src.
    '^react$': '<rootDir>/node_modules/react',
    '^react-native$': '<rootDir>/node_modules/react-native',
  },
};
