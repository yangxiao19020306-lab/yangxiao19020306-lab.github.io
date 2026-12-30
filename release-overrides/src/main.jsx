import React, {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './attio/App.jsx';
import './attio/style.css';
createRoot(document.getElementById('root')).render(<StrictMode><App/></StrictMode>);

// Native fonts render immediately. The optional web font can arrive later.
import('@fontsource-variable/noto-sans-sc').catch(() => {});
