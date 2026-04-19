const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

// Fix for expo-sqlite web resolution (wasm)
config.resolver.assetExts.push('wasm');
config.resolver.sourceExts.push('mjs');

module.exports = withNativeWind(config, { input: "./global.css" });

