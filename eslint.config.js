const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*', '.playwright-mcp/*'],
  },
  {
    files: ['src/GameScreen.tsx', 'src/hooks/**/*.ts', 'src/ui/Joystick.tsx', 'src/render3d/Stage3DView.web.tsx'],
    rules: {
      'react-hooks/refs': 'off',
      'react-hooks/immutability': 'off',
      'react-hooks/preserve-manual-memoization': 'off',
    },
  },
]);
