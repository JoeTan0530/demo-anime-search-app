import './App.css';
import { BrowserRouter as Router, Routes, Route, Outlet, useLocation, useNavigate } from "react-router-dom";

// css
import "./assets/css";
import "bootstrap/dist/css/bootstrap.min.css";

// pages import
import SearchAnime from "./pages/SearchAnime.jsx";
import AnimeDetails from "./pages/AnimeDetails.jsx";

function App() {
  return (
    <div className="main-display">
      <Router>
        <Routes>
          <Route path="*" element={<SearchAnime />} />
          <Route path="/anime-details" element={<AnimeDetails />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
