// metro.config.js
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Tambahkan konfigurasi resolver di sini
config.resolver.extraNodeModules = {
    // Mengarahkan impor 'react-dom' ke 'react-native'
    'react-dom': require.resolve('react-native'),
};

module.exports = config;