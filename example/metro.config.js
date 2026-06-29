const path = require('path');
const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');

// The library lives one directory up. We consume its TypeScript source directly
// (via its package.json "react-native"/"source" field) instead of a published
// build, so changes hot-reload into the example.
const root = path.resolve(__dirname, '..');

// react / react-native must resolve to a single copy (the example's), even when
// imported from the linked library source under ../src.
const dedupe = ['react', 'react-native'];

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const config = {
  watchFolders: [root],
  resolver: {
    extraNodeModules: {
      'react-native-indicators': root,
    },
    resolveRequest: (context, moduleName, platform) => {
      if (dedupe.includes(moduleName)) {
        return context.resolveRequest(
          {...context, originModulePath: path.join(__dirname, 'metro.config.js')},
          moduleName,
          platform,
        );
      }

      return context.resolveRequest(context, moduleName, platform);
    },
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
