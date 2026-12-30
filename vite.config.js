import { packedData } from './tools/packed-data.mjs';

export default {
  base: './',
  plugins: [packedData()],
  build: { chunkSizeWarningLimit: 1500 },
};
