const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const projectRoot = path.resolve(__dirname, 'apps/mobile');
const monorepoRoot = __dirname;

const config = getDefaultConfig(projectRoot);

config.watchFolders = [monorepoRoot];

const resolveFromMobile = (pkg) =>
  path.dirname(require.resolve(`${pkg}/package.json`, { paths: [projectRoot, monorepoRoot] }));

config.resolver.extraNodeModules = {
  'react': resolveFromMobile('react'),
  'react-native': resolveFromMobile('react-native'),
  'expo': resolveFromMobile('expo'),
};

config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(monorepoRoot, 'node_modules'),
];

module.exports = config;
