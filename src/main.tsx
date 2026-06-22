import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import { GlobalContextProvider } from './context/Global.tsx';
import { BrowserRouter } from 'react-router-dom';
import "./style/index.js"

createRoot(document.getElementById('root')!).render(
<BrowserRouter>
  <GlobalContextProvider>
        <StrictMode>
        <App />
      </StrictMode>
  </GlobalContextProvider>
</BrowserRouter>
);
