import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Game from "./components/game/Game";
import Tradition from "./components/Tradition";
import Package from "./components/Package";
import Contact from "./components/Contact";

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Game />
        <Tradition />
        <Package />
        <Contact />
      </main>
      <footer className="footer">
        <p>
          <span className="script" style={{ fontSize: "1.4rem" }}>
            Her Way
          </span>{" "}
          · A Taste of Tradition · Sta. Cruz, Laguna 🍃
        </p>
        <p>Made with love for carabao milk, banana leaves, and slow travel.</p>
      </footer>
    </>
  );
}
