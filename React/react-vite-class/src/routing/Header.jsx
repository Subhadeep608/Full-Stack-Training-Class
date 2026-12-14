import Home from "./Home";
import About from "./About";
import Service from "./Service";
import Contact from "./Contact";

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function Header() {
  return (
    <div>
      <BrowserRouter>
        <nav style={{display: "flex", gap: "20px", background: " black", color: "white", fontSize: "20px", padding: "20px", marginBottom: "40px"   }}>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/service">Service</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <Routes>
          < Route path="/" element={<Home />} />
          < Route path="/about" element={<About />} />
          < Route path="/service" element={<Service />} />
          < Route path="/contact" element={<Contact />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default Header;
