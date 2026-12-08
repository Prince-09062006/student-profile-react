import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)


      const dark= document.getElementById("dark");
      dark.addEventListener("click", function() {document.body.classNameList.toggle("dark-mode");});
