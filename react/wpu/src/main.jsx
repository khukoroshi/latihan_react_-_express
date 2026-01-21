import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './style/index.css'
import Header from './component/Header.jsx'

import App from './App.jsx'
import AppToDo from './AppToDo.jsx'
import AppTest from './AppTest.jsx'
import AppTicTacToe from './AppTicTacToe.jsx'
import AppWaifu from './AppWaifu.jsx'
 
createRoot(document.getElementById('root')).render(
  <StrictMode> 
    <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/appwaifu" element={<AppWaifu />} />
          <Route path="/apptodo" element={<AppToDo />} />
          <Route path="/apptes" element={<AppTest />} />
          <Route path="/tictactoe" element={<AppTicTacToe />} />
        </Routes>
      </main>
    </BrowserRouter>
  </StrictMode>,
)
