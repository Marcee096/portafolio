import { useState } from 'react';
import './Menu.css';
import { FaHome, FaUser, FaFolderOpen, FaGraduationCap, FaBars, FaTimes, FaServicestack } from 'react-icons/fa';

const Menu = ({showMenu = true}) => {
    const [isOpen, setIsOpen] = useState(false);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }
        setIsOpen(false);
    };

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return(
        showMenu && (
            <nav className="menu">
                <button className="menu-toggle" onClick={toggleMenu}>
                    {isOpen ? <FaTimes /> : <FaBars />}
                </button>

                <ul className={`menu-list ${isOpen ? 'menu-list--open' : ''}`}>
                    <li>
                        <button 
                            onClick={() => scrollToSection('home')}
                            data-tooltip="Inicio"
                        >
                            <FaHome />
                            <span className="menu-text">Inicio</span>
                        </button>
                    </li>
                    <li>
                        <button 
                            onClick={() => scrollToSection('skills')}
                            data-tooltip="Habilidades"
                        >
                            <FaGraduationCap />
                            <span className="menu-text">Habilidades</span>
                        </button>
                    </li>
                    <li>
                        <button 
                            onClick={() => scrollToSection('about')}
                            data-tooltip="Acerca de"
                        >
                            <FaServicestack/>
                            <span className="menu-text">Servicios</span>
                        </button>
                    </li>
                    <li>
                        <button 
                            onClick={() => scrollToSection('proyectos')}
                            data-tooltip="Proyectos"
                        >
                            <FaFolderOpen />
                            <span className="menu-text">Proyectos</span>
                        </button>
                    </li>
                </ul>

                {isOpen && <div className="menu-overlay" onClick={() => setIsOpen(false)}></div>}
            </nav>
        )
    );
}

export default Menu;