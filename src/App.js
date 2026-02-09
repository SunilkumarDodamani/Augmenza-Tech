import Home from "./pages/Home";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CareerForm from "./components/Careers";
import Navbar from "./components/common/Navbar";

function App() {
  return (
    <BrowserRouter>
      <div className="app-wrapper">
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/careers" element={<CareerForm />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
