import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './css/index.css';
import App from './app/App.tsx';
import { ThemeProvider } from '@mui/material/styles';
import theme from "./app/MaterialTheme";
import CssBaseline from '@mui/material/CssBaseline';
import {BrowserRouter as Router} from "react-router-dom";
import { Provider } from 'react-redux';
import { store } from './app/store.ts';
import ContextProvider from './app/context/ContextProvider.tsx';

// Global Integration: MUI, Router, Redux
const root=document.getElementById('root');
createRoot(root!).render(
  <StrictMode>
    <Provider store={store}>
      <ContextProvider>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <Router>
            <App />
          </Router>
        </ThemeProvider>
      </ContextProvider>
    </Provider>
  </StrictMode>,
);
