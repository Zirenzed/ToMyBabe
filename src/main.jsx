import React from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'framer-motion';

// Self-hosted fonts (no external requests, no tracking)
import '@fontsource/noto-sans-thai/400.css';
import '@fontsource/noto-sans-thai/500.css';
import '@fontsource/noto-sans-thai/600.css';
import '@fontsource/noto-sans-thai/700.css';
import '@fontsource/sriracha/400.css';
import '@fontsource/playfair-display/500.css';
import '@fontsource/playfair-display/600-italic.css';

import './styles/global.css';
import './styles/story.css';
import './styles/animation.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* "user" = honour the OS prefers-reduced-motion setting for all Framer Motion transforms */}
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </React.StrictMode>,
);
