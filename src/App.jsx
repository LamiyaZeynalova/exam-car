import { Route, Routes } from "react-router-dom";
import CarGame from "./Modules/Car/View/CarGame";
import Home from "./Modules/HOME/View/Home";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/car-game" element={<CarGame />} />
    </Routes>
  );
};

export default App;
