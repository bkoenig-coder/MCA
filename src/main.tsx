import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import '@fontsource-variable/golos-text/wght.css'; // the typeface of the whole site
import '@fontsource-variable/source-serif-4/wght.css'; // only for the news pages (the Gazette)
import '@fontsource/cormorant-garamond/300.css'; // only for the words on the opening carpet
import '@fontsource/cormorant-garamond/300-italic.css';
import '@fontsource/noto-sans-mongolian/mongolian-400.css';
import { polyfillCountryFlagEmojis } from 'country-flag-emoji-polyfill';
import flagsFontUrl from './assets/fonts/TwemojiCountryFlags.woff2?url';
import './index.css';
import './i18n';

// Windows has no flag emoji: load a small flags-only font (self-hosted) when the browser needs it.
polyfillCountryFlagEmojis('Twemoji Country Flags', flagsFontUrl);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
