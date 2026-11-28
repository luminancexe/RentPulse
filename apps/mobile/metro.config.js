const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const projectRoot = __dirname;
const monorepoRoot = path.resolve(projectRoot, '../..');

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
