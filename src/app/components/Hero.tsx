import "./hero.css";
import Btn from "./Btn";

export default function Hero() {
  return (
    <section className="hero">
      <img src="hero.png" alt="Praia Ilha Comprida" className="hero-img" />
      <div className="hero-overlay">
        <h1>
          Descubra um mundo novo com as <br /> belezas da Ilha Comprida
        </h1>
        <p>uyiuyyiuhbhhnjjbhn</p>
        <Btn name="Reserve já" />
      </div>
    </section>
  );
}