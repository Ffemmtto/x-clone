import "./Sidebar.css";
import { useState } from "react";
import RegisterModal from "./RegisterModal";

export default function Sidebar() {
  const [showRegister, setShowRegister] = useState(false);

  return (
    <aside className="sidebar">
      <h2 className="logo">PINKLE</h2>

      <nav className="menu">
        <button>Home</button>
        <button>Explore</button>
        <button onClick={() => setShowRegister(!showRegister)}>
          Register
        </button>
      </nav>

      {showRegister && <RegisterModal />}
    </aside>
  );
}
