
import "./Home.css";
import mifoto from '../assets/mifotoperfil.png';
import SplitText from '../components/TextoHello';
import Gatito from "../components/Gatito";


export default function Home({ onSecretClick }) {

  const handleAnimationComplete = () => {
  console.log('All letters have animated!');
};
  return (
    <section className="home-container">

        <div className="home-content">
          <SplitText
            text="HOLA, TÚ!"
            className="text-2xl font-semibold text-center"
            delay={100}
            duration={0.6}
            ease="power3.out"
            splitType="chars"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-100px"
            textAlign="center"
            onLetterAnimationComplete={handleAnimationComplete}
          />
          <h3>Mi nombre es:</h3>
          <h1>HERRERA MARCELA</h1>
          <p>
            Soy estudiante de Programación Web en la Universidad Nacional de San Juan, con una fuerte inclinación hacia el desarrollo Front-End.
            Disfruto combinar lógica y creatividad para construir experiencias web atractivas y funcionales.

          </p>
          <button className="btn-contact">Contactame</button>
        </div>
        <div className="image-container">
          <img src={mifoto} alt="Foto de perfil" className="profile-pic" />
        </div>
         <Gatito onCatClick={() => onSecretClick("cat")} />



      
    </section>
  );
}
