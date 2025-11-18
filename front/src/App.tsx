import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Suggestion from "./pages/Suggestion";
import History from "./pages/History";
import { SuggestionProvider } from "./context/AppContext";

function App() {
  return (
    <>
      <SuggestionProvider>
        <Router>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/palpite" element={<Suggestion />} />
            <Route path="/historico" element={<History />} />
          </Routes>
        </Router>
      </SuggestionProvider>
    </>
  );
}

export default App;