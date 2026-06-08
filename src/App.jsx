import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Footer from "./components/common/Footer";
import Navbar from "./components/common/Navbar";
import Card from "./components/popilo/Card";
import Topic from "./components/view/Topic";
import Popilo from "./components/view/Popilo";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Popilo />} />
        <Route path="/blog" element={<Card />}/>
        <Route path="/topic/:cardName" element={<Topic />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
