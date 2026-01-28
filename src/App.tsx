import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Origin from './pages/Origin';
import Rules from './pages/Rules';
import Culture from './pages/Culture';
import Philosophy from './pages/Philosophy';
import SolarTerms from './pages/SolarTerms';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/origin" element={<Origin />} />
        <Route path="/rules" element={<Rules />} />
        <Route path="/culture" element={<Culture />} />
        <Route path="/philosophy" element={<Philosophy />} />
        <Route path="/solar-terms" element={<SolarTerms />} />
      </Routes>
    </Router>
  );
}

export default App;
