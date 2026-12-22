// Fonts travel inside the bundle so the wallpaper and the Android app stay fully offline.
import regular from '@fontsource/alegreya/files/alegreya-latin-500-normal.woff2';
import bold from '@fontsource/alegreya/files/alegreya-latin-800-normal.woff2';
import swash from '@fontsource/berkshire-swash/files/berkshire-swash-latin-400-normal.woff2';

const style = document.createElement('style');
style.textContent = [
  ['Alegreya', regular, '100 599'],
  ['Alegreya', bold, '600 900'],
  ['Berkshire Swash', swash, '400'],
]
  .map(([family, url, weight]) => `@font-face{font-family:'${family}';src:url(${url}) format('woff2');font-weight:${weight};font-display:swap}`)
  .join('');
document.head.appendChild(style);
