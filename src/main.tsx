import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../css/index.css';
import App from './app/App.tsx';
import { ThemeProvider } from '@mui/material/styles';
import theme from "./app/MaterialTheme";
import CssBaseline from '@mui/material/CssBaseline';


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
       <App />
    </ThemeProvider>
    
  </StrictMode>,
);
