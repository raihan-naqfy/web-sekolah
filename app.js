import { Navbar } from "./components/Navbar.js";
// Coba render Navbar saja dulu, anggap halaman yang aktif adalah "home"
const navbar = new Navbar({ activePage: "home" }).render();
document.getElementById("app").innerHTML = navbar;