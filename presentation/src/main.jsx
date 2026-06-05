import React from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/inter/300.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/800.css';
import '@fontsource/inter/900.css';
import '@fontsource/instrument-sans/400.css';
import '@fontsource/instrument-sans/500.css';
import '@fontsource/instrument-sans/600.css';
import '@fontsource/instrument-sans/700.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/700.css';
import './index.css';
import PresentationTEB from './PresentationTEB';
import PresentationFlexa from './PresentationFlexa';
import PresentationEnergyBridge from './PresentationEnergyBridge';
import PresentationEV from './PresentationEV';

const deck = new URLSearchParams(window.location.search).get('deck');
createRoot(document.getElementById('root')).render(
  deck === 'ev' ? <PresentationEV />
  : deck === 'flexa' ? <PresentationFlexa />
  : deck === 'energy-bridge' ? <PresentationEnergyBridge />
  : deck === 'teb' ? <PresentationTEB />
  : <PresentationEV />
);
