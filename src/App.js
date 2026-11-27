import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Rodape from './components/Rodape';
import Home from './pages/Home';
import Atualmente from './pages/Atualmente';
import Futuro from './pages/Futuro';
import Familia from './pages/Familia';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/atualmente" element={<Atualmente />} />
        <Route path="/futuro" element={<Futuro />} />
        <Route path="/familia" element={<Familia />} />
      </Routes>
      <Rodape />
    </BrowserRouter>
  );
}

export default App;