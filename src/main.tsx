import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './css/index.css';
import App from './app/App.tsx';
import { ThemeProvider } from '@mui/material/styles';
import theme from "./app/MaterialTheme";
import CssBaseline from '@mui/material/CssBaseline';
import {BrowserRouter as Router} from "react-router-dom";

// Global Integration: MUI, Router
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <App />
      </Router>
      
    </ThemeProvider>
    
  </StrictMode>,
);
