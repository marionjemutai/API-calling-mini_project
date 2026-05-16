import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./shared/component/Navbar";
import Home from "./features/pages/Home";
import Recipelist from "./features/pages/Recipelist";
import Recipedetail from "./features/pages/Recipedetail";
import MealExplorer from "./features/pages/Maelxplorer";
import Saved from "./features/pages/Saved";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-stone-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recipes" element={<Recipelist />} />
          <Route path="/recipes/:id" element={<Recipedetail />} />
          <Route path="/explore" element={<MealExplorer />} />
          <Route path="/saved" element={<Saved />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}