import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import HomePage from "./pages/HomePage";
import EnvelopePage from "./pages/EnvelopePage";

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/envelope" element={<EnvelopePage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
