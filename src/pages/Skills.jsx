import React, { useEffect, useRef, useState } from 'react';
import './Skills.css';

const BallPit = ({ title, skills, onSecretClick }) => {
  const containerRef = useRef(null);
  const ballsRef = useRef([]);
  const [balls, setBalls] = useState([]);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const rect = container.getBoundingClientRect();
    const ballSize = 70;
    const padding = 10;

    const initialBalls = skills.map((skill, index) => ({
      id: index,
      x: Math.random() * (rect.width - ballSize - padding * 2) + padding,
      y: Math.random() * (rect.height - ballSize - padding * 2) + padding,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2,
      skill,
    }));

    ballsRef.current = initialBalls;
    setBalls(initialBalls);

    let animationId;
    const gravity = 0.3;
    const friction = 0.98;
    const bounce = 0.7;

    const animate = () => {
      const rect = container.getBoundingClientRect();

      ballsRef.current = ballsRef.current.map(ball => {
        let { x, y, vx, vy } = ball;

        vy += gravity;
        vx *= friction;
        vy *= friction;
        x += vx;
        y += vy;

        // Rebotes con bordes
        if (x <= padding || x >= rect.width - ballSize - padding) vx *= -bounce;
        if (y <= padding || y >= rect.height - ballSize - padding) vy *= -bounce;

        return { ...ball, x: Math.min(Math.max(x, padding), rect.width - ballSize - padding), y: Math.min(Math.max(y, padding), rect.height - ballSize - padding), vx, vy };
      });

      setBalls([...ballsRef.current]);
      animationId = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(animationId);
  }, [skills]);

  const handleBallClick = (index) => {
    const ball = ballsRef.current[index];
    ball.vx = (Math.random() - 0.5) * 15;
    ball.vy = (Math.random() - 0.5) * 15;

    // 🔹 Si se hace clic en Flutter, avisamos al App
    if (ball.skill.name === "Flutter" && onSecretClick) {
      onSecretClick("flutter");
    }
  };

  return (
    <div className="ball-pit-container">
      <h4 className="ball-pit-title">{title}</h4>
      <div className="ball-pit" ref={containerRef}>
        {balls.map((ball, index) => (
          <div
            key={ball.id}
            className="ball"
            style={{ transform: `translate(${ball.x}px, ${ball.y}px)` }}
            onClick={() => handleBallClick(index)}
          >
            <img src={ball.skill.icon} alt={ball.skill.name} />
            <span className="ball-label">{ball.skill.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const Skills = ({ onSecretClick }) => {
  const skillsData = {
    frontend: [
      { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'HTML', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
      { name: 'CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
      { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
      { name: 'Svelte', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/svelte/svelte-original.svg' },
      { name: 'Bootstrap', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg' },
    ],
    backend: [
      { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
      { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
      { name: 'C#', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg' },
      { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
      { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
      { name: 'Firebase', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg' },
    ],
    design: [
      { name: 'Figma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
      { name: 'Canva', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg' },
      { name: 'Sketch', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sketch/sketch-original.svg' },
    ],
    mobile: [
      { name: 'Flutter', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg' },
    ],
  };

  return (
    <section id="skills">
      <h1>Mis Habilidades</h1>
      <div className="Contenido experiencia">
        <div className="experience-section">
          <h2>Experiencia</h2>
          <div className="experience-card">
            <h3>Desarrolladora Front-End</h3>
            <p className="exp-company">Freelance | 2023 - Actualidad</p>
            <p>Diseño e implementación de interfaces modernas con React, Tailwind y Vite.</p>
          </div>

          <div className="experience-card">
            <h3>Desarrolladora Back-End</h3>
            <p className="exp-company">Proyecto académico | 2022 - 2023</p>
            <p>Implementación de APIs con Java y MySQL para sistemas CRUD.</p>
          </div>

          <div className="experience-card">
            <h3>Diseñadora UX/UI</h3>
            <p className="exp-company">Proyectos personales | 2021 - 2022</p>
            <p>Creación de prototipos y wireframes con Figma, mejorando la experiencia de usuario.</p>
          </div>
        </div>

        <div className="skills-grid">
          <h2>Habilidades Técnicas</h2>
          <BallPit title="FRONT-END" skills={skillsData.frontend} />
          <BallPit title="BACK-END" skills={skillsData.backend} />
          <BallPit title="DISEÑO" skills={skillsData.design} />
          {/* 🔹 Solo el BallPit de Flutter dispara la secuencia secreta */}
          <BallPit title="MOBILE" skills={skillsData.mobile} onSecretClick={onSecretClick} />
        </div>
      </div>
    </section>
  );
};

export default Skills;
