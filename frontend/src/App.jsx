import { Routes, Route } from "react-router-dom";
import Dashboard from './pages/Dashboard.jsx'; // default import

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<Dashboard />} />
    </Routes>
  );
}

export default App;
