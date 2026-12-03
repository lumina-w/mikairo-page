import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const packageDist = dirname(fileURLToPath(import.meta.resolve('@lumina-w/kairo-ui')));
const publicDir = new URL('../public/', import.meta.url);
const publicPath = fileURLToPath(publicDir);
mkdirSync(publicPath, { recursive: true });

const assets = [
  'favicon.svg',
  'favicon-16.png',
  'favicon-32.png',
  'apple-touch-icon.png',
  'icon-192.png',
  'icon-512.png',
  'icon-maskable-192.png',
  'icon-maskable-512.png',
];

for (const asset of assets) {
  copyFileSync(join(packageDist, 'pwa', asset), join(publicPath, asset));
}
