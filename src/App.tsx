import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ScrollToTop } from "./components/ScrollToTop";
import { SiteLayout } from "./components/site/SiteLayout";
import { getBasename } from "./utils/Functions";
import Home from "./pages/Home.tsx";
import About from "./pages/About.tsx";
import Book from "./pages/Book.tsx";
import Stories from "./pages/Stories.tsx";
import Excerpts from "./pages/Excerpts.tsx";
import Gallery from "./pages/Gallery.tsx";
import Contact from "./pages/Contact.tsx";
import GetTheBook from "./pages/GetTheBook.tsx";
import NotFound from "./pages/NotFound.tsx";

const App = () => (
  <BrowserRouter basename={getBasename() || undefined}>
    <ScrollToTop />
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/book" element={<Book />} />
        <Route path="/stories" element={<Stories />} />
        <Route path="/excerpts" element={<Excerpts />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/get-the-book" element={<GetTheBook />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  </BrowserRouter>
);

export default App;
