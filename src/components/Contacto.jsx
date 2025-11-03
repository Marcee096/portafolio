import React, { useState } from 'react';
import './Contacto.css';
import mifoto from '../assets/mifotoperfil.png'
import '../styles/themes.css';

const Contacto = () => {
  const [copiedItem, setCopiedItem] = useState(null);

  // Función para copiar al portapapeles
  const copyToClipboard = async (text, type) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedItem(type);
      
      // Limpiar el estado después de 2 segundos
      setTimeout(() => {
        setCopiedItem(null);
      }, 2000);
    } catch (error) {
      console.error('Error al copiar:', error);
      // Fallback para navegadores que no soportan clipboard API
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      
      setCopiedItem(type);
      setTimeout(() => setCopiedItem(null), 2000);
    }
  };

  // Datos de contacto
  const contactData = {
    email: 'marcela.ah96@gmail.com', 
    whatsapp: '+549 2646046799', // 
    linkedin: 'https://www.linkedin.com/in/marcela-herrera-03a6a322a/' 
  };

  const contactItems = [
    {
      id: 'email',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-.904.732-1.636 1.636-1.636h3.819l6.545 4.91 6.545-4.91h3.819A1.636 1.636 0 0 1 24 5.457z"/>
        </svg>
      ),
      label: 'Gmail',
      value: contactData.email,
      action: 'copy',
      bgColor: '#ea4335'
    },
    {
      id: 'whatsapp',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.570-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.731 3.488"/>
        </svg>
      ),
      label: 'WhatsApp',
      value: contactData.whatsapp,
      action: 'copy',
      bgColor: '#25d366'
    },
    {
      id: 'linkedin',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      ),
      label: 'LinkedIn',
      value: contactData.linkedin,
      action: 'link',
      bgColor: '#0077b5'
    }
  ];

  return (
    <section className="contacto-section">
      <div className="contacto-container">
        {/* Header */}
        <div className="contacto-header">
          <h2 className="contacto-title">
            ¡Conectemos!
            <span className="title-decoration"></span>
          </h2>
          <p className="contacto-subtitle">
            ¿Tienes algún proyecto en mente o quieres charlar sobre desarrollo? 
            <br />Estaré encantada de escucharte.
          </p>
        </div>

        {/* Contenido principal */}
        <div className="contacto-content">
          {/* Foto e información personal */}
          <div className="contacto-info">
            <div className="profile-image-container">
              <img 
                src={mifoto}
                alt="Marcela - Desarrolladora Frontend" 
                className="profile-image"
              />
              <div className="image-decoration"></div>
            </div>
            
            <div className="personal-info">
              <h3>Marcela</h3>
              <p className="role">Desarrolladora Frontend</p>
              <p className="description">
                Especializada en React, Flutter y tecnologías modernas. 
                Siempre lista para nuevos desafíos y colaboraciones.
              </p>
            </div>
          </div>

          {/* Botones de contacto */}
          <div className="contacto-buttons">
            {contactItems.map((item) => (
              <button
                key={item.id}
                className={`contact-btn ${copiedItem === item.id ? 'copied' : ''}`}
                onClick={() => {
                  if (item.action === 'copy') {
                    copyToClipboard(item.value, item.id);
                  } else {
                    window.open(item.value, '_blank');
                  }
                }}
                style={{ '--btn-color': item.bgColor }}
              >
                <div className="btn-icon">
                  {item.icon}
                </div>
                
                <div className="btn-content">
                  <span className="btn-label">{item.label}</span>
                  <span className="btn-value">
                    {item.action === 'copy' ? item.value : 'Ver perfil'}
                  </span>
                </div>

                <div className="btn-action">
                  {item.action === 'copy' ? (
                    copiedItem === item.id ? (
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>
                      </svg>
                    )
                  ) : (
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/>
                    </svg>
                  )}
                </div>

                {/* Indicador de copiado */}
                {copiedItem === item.id && (
                  <div className="copied-indicator">
                    ¡Copiado!
                  </div>
                )}

                {/* Efecto de hover */}
                <div className="btn-hover-effect"></div>
              </button>
            ))}
          </div>
        </div>

        {/* Footer decorativo */}
        <div className="contacto-footer">
          <div className="footer-decoration">
            <div className="decoration-dot"></div>
            <div className="decoration-line"></div>
            <div className="decoration-dot"></div>
          </div>
          <p className="footer-text">
            Respondo rápido • Disponible para proyectos • Siempre aprendiendo
          </p>
        </div>
      </div>

      {/* Partículas decorativas */}
      <div className="floating-particles">
        <div className="particle particle-1"></div>
        <div className="particle particle-2"></div>
        <div className="particle particle-3"></div>
        <div className="particle particle-4"></div>
      </div>
    </section>
  );
};

export default Contacto;