import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx'
import "./assets/scss/index.scss";
import CarGame from './Modules/Car/View/CarGame.jsx';
import "./assets/images/car_1.png";



createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
)
