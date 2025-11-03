import React, { useState, useEffect } from 'react';
import { 
  getProjects, 
  createProject, 
  updateProject, 
  deleteProject, 
  uploadImage, 
  deleteImage 
} from '../firebase/config.js';
import './Crudproyectos.css';

const Crudproyectos = () => {
  const [projects, setProjects] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    titulo: '',
    descripcion: '',
    año: new Date().getFullYear(),
    tecnologias: [],
    url: '',
    repositorio: '',
    imagenUrl: ''
  });
  const [imageFile, setImageFile] = useState(null);
  const [imageOption, setImageOption] = useState('url'); // 'url' o 'file'
  const [tecnologiaInput, setTecnologiaInput] = useState('');

  // Cargar proyectos al montar el componente
  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      setLoading(true);
      const projectsData = await getProjects();
      setProjects(projectsData.sort((a, b) => (b.año || 0) - (a.año || 0)));
    } catch (error) {
      console.error('Error loading projects:', error);
      alert('Error al cargar los proyectos');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      // Crear preview de la imagen
      const reader = new FileReader();
      reader.onload = (e) => {
        setFormData(prev => ({
          ...prev,
          imagenUrl: e.target.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const addTecnologia = () => {
    if (tecnologiaInput.trim() && !formData.tecnologias.includes(tecnologiaInput.trim())) {
      setFormData(prev => ({
        ...prev,
        tecnologias: [...prev.tecnologias, tecnologiaInput.trim()]
      }));
      setTecnologiaInput('');
    }
  };

  const removeTecnologia = (tech) => {
    setFormData(prev => ({
      ...prev,
      tecnologias: prev.tecnologias.filter(t => t !== tech)
    }));
  };

  const openModal = (project = null) => {
    if (project) {
      setEditingProject(project);
      setFormData({
        titulo: project.titulo || '',
        descripcion: project.descripcion || '',
        año: project.año || new Date().getFullYear(),
        tecnologias: project.tecnologias || [],
        url: project.url || '',
        repositorio: project.repositorio || '',
        imagenUrl: project.imagenUrl || ''
      });
      // Detectar si es una URL de archivo local o Firebase
      setImageOption(project.imagenUrl?.startsWith('http') ? 'file' : 'url');
    } else {
      setEditingProject(null);
      setFormData({
        titulo: '',
        descripcion: '',
        año: new Date().getFullYear(),
        tecnologias: [],
        url: '',
        repositorio: '',
        imagenUrl: ''
      });
      setImageOption('url');
    }
    setImageFile(null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingProject(null);
    setImageFile(null);
    setImageOption('url');
    setTecnologiaInput('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let finalFormData = { ...formData };

      // Si hay una nueva imagen subida, subirla a Firebase
      if (imageFile && imageOption === 'file') {
        const projectId = editingProject?.id || 'temp_' + Date.now();
        const imageUrl = await uploadImage(imageFile, projectId);
        finalFormData.imagenUrl = imageUrl;
      }

      if (editingProject) {
        // Actualizar proyecto existente
        await updateProject(editingProject.id, finalFormData);
        setProjects(prev => prev.map(p => 
          p.id === editingProject.id 
            ? { ...p, ...finalFormData }
            : p
        ));
        alert('Proyecto actualizado correctamente');
      } else {
        // Crear nuevo proyecto
        const newProject = await createProject(finalFormData);
        setProjects(prev => [newProject, ...prev]);
        alert('Proyecto creado correctamente');
      }

      closeModal();
    } catch (error) {
      console.error('Error saving project:', error);
      alert('Error al guardar el proyecto');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (projectId, imagenUrl) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este proyecto?')) {
      try {
        setLoading(true);
        
        // Eliminar imagen de Firebase Storage si es una URL de Firebase
        if (imagenUrl && imagenUrl.startsWith('https://firebasestorage')) {
          await deleteImage(imagenUrl);
        }
        
        // Eliminar proyecto
        await deleteProject(projectId);
        setProjects(prev => prev.filter(p => p.id !== projectId));
        alert('Proyecto eliminado correctamente');
      } catch (error) {
        console.error('Error deleting project:', error);
        alert('Error al eliminar el proyecto');
      } finally {
        setLoading(false);
      }
    }
  };

  // Función para obtener la URL correcta de la imagen
  const getImageUrl = (imagenUrl) => {
    if (!imagenUrl) return '';
    
    // Si es una URL completa (Firebase Storage o externa)
    if (imagenUrl.startsWith('http')) {
      return imagenUrl;
    }
    
    // Si es una ruta local, agregar el prefijo de public
    return `/trabajos/${imagenUrl}`;
  };

  return (
    <div className="crud-container">
      <div className="crud-header">
        <h1>Gestión de Proyectos</h1>
        <button 
          className="btn-add-project"
          onClick={() => openModal()}
          disabled={loading}
        >
          + Nuevo Proyecto
        </button>
      </div>

      {loading && <div className="loading">Cargando...</div>}

      <div className="projects-grid">
        {projects.map(project => (
          <div key={project.id} className="project-card">
            <div className="project-image">
              {project.imagenUrl ? (
                <img 
                  src={getImageUrl(project.imagenUrl)} 
                  alt={project.titulo}
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
              ) : null}
              <div className="no-image" style={{display: project.imagenUrl ? 'none' : 'flex'}}>
                Sin imagen
              </div>
            </div>
            
            <div className="project-content">
              <h3>{project.titulo}</h3>
              <p className="project-year">Año: {project.año}</p>
              <p className="project-description">{project.descripcion}</p>
              
              <div className="project-tech">
                {project.tecnologias?.map((tech, index) => (
                  <span key={`${tech}-${index}`} className="tech-tag">{tech}</span>
                ))}
              </div>
              
              <div className="project-links">
                {project.url && (
                  <a href={project.url} target="_blank" rel="noopener noreferrer">
                    Demo
                  </a>
                )}
                {project.repositorio && (
                  <a href={project.repositorio} target="_blank" rel="noopener noreferrer">
                    Repo
                  </a>
                )}
              </div>
              
              <div className="project-actions">
                <button 
                  className="btn-edit"
                  onClick={() => openModal(project)}
                  disabled={loading}
                >
                  Editar
                </button>
                <button 
                  className="btn-delete"
                  onClick={() => handleDelete(project.id, project.imagenUrl)}
                  disabled={loading}
                >
                  Eliminar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {projects.length === 0 && !loading && (
        <div className="no-projects">
          <p>No hay proyectos aún. ¡Crea tu primer proyecto!</p>
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingProject ? 'Editar Proyecto' : 'Nuevo Proyecto'}</h2>
              <button className="btn-close" onClick={closeModal}>&times;</button>
            </div>
            
            <form onSubmit={handleSubmit} className="project-form">
              <div className="form-group">
                <label>Título *</label>
                <input
                  type="text"
                  name="titulo"
                  value={formData.titulo}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Descripción *</label>
                <textarea
                  name="descripcion"
                  value={formData.descripcion}
                  onChange={handleInputChange}
                  rows="3"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Año *</label>
                  <input
                    type="number"
                    name="año"
                    value={formData.año}
                    onChange={handleInputChange}
                    min="2000"
                    max={new Date().getFullYear() + 1}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Tipo de Imagen</label>
                  <select 
                    value={imageOption} 
                    onChange={(e) => setImageOption(e.target.value)}
                  >
                    <option value="url">Imagen local (public/trabajos/)</option>
                    <option value="file">Subir nueva imagen</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                {imageOption === 'url' ? (
                  <>
                    <label>Nombre de imagen (ej: proyecto1.jpg)</label>
                    <input
                      type="text"
                      name="imagenUrl"
                      value={formData.imagenUrl}
                      onChange={handleInputChange}
                      placeholder="proyecto1.jpg"
                    />
                  </>
                ) : (
                  <>
                    <label>Subir Imagen</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                    />
                  </>
                )}
              </div>

              {formData.imagenUrl && (
                <div className="image-preview">
                  <img 
                    src={imageOption === 'file' ? formData.imagenUrl : getImageUrl(formData.imagenUrl)} 
                    alt="Preview" 
                  />
                </div>
              )}

              <div className="form-group">
                <label>Tecnologías</label>
                <div className="tech-input">
                  <input
                    type="text"
                    value={tecnologiaInput}
                    onChange={(e) => setTecnologiaInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTecnologia())}
                    placeholder="Agregar tecnología"
                  />
                  <button type="button" onClick={addTecnologia}>Agregar</button>
                </div>
                <div className="tech-list">
                  {formData.tecnologias.map((tech, index) => (
                    <span key={`${tech}-${index}`} className="tech-item">
                      {tech}
                      <button type="button" onClick={() => removeTecnologia(tech)}>×</button>
                    </span>
                  ))}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>URL Demo</label>
                  <input
                    type="url"
                    name="url"
                    value={formData.url}
                    onChange={handleInputChange}
                    placeholder="https://..."
                  />
                </div>

                <div className="form-group">
                  <label>Repositorio</label>
                  <input
                    type="url"
                    name="repositorio"
                    value={formData.repositorio}
                    onChange={handleInputChange}
                    placeholder="https://github.com/..."
                  />
                </div>
              </div>

              <div className="form-actions">
                <button type="button" onClick={closeModal} disabled={loading}>
                  Cancelar
                </button>
                <button type="submit" disabled={loading}>
                  {loading ? 'Guardando...' : (editingProject ? 'Actualizar' : 'Crear')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Crudproyectos;