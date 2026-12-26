import { Routes, Route, useNavigate } from 'react-router-dom';
import './App.css';

import CompA from './ComponentA.jsx';
import CompB from './ComponentB.jsx';
import CompC from './ComponentC.jsx';

function Navigation() {
  const navigate = useNavigate();

  return (
    <div>
      <button onClick={() => navigate('/a')}>Component A</button>
      <button onClick={() => navigate('/b')}>Component B</button>
      <button onClick={() => navigate('/c')}>Component C</button>
    </div>
  );
}

function App() {
  return (
    <>
      <Navigation />

      <Routes>
        <Route path="/a" element={<CompA />} />
        <Route path="/b" element={<CompB />} />
        <Route path="/c" element={<CompC />} />
      </Routes>
    </>
  );
}

export default App;