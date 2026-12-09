function HomePage() {
    const div = document.createElement('div');
    div.innerHTML = `
    <div class="caja">
      <div class="title">
        <label for="model-selector">Modelo 3D:</label>
        <select id="model-selector" class="model-selector">
          <option value="">Cargando modelos...</option>
        </select>
      </div>
      <div id="viewer3d" style="width: 100%; height: 500px;"></div>
    </div>
  
    <p>&nbsp;</p>
    <div class="resistencia-container">
      <div class="cable"></div>
      <hr class="resistencia">
      <div class="cable"></div>
    </div>
    <p>&nbsp;</p>
  
    <div class="caja">
      <div class="title">Sobre mí:</div>
      <div class="text">
        <p>Estudiante de Ingeniería Mecánica de la Universidad Nacional de Colombia, próximo a graduarme, con formación en diseño mecánico, selección de materiales y sistemas hidráulicos. Busco aportar al modelamiento, diseño y análisis de sistemas desde una visión integral de la ingeniería mecánica, con bases fundamentadas, análisis de procesos térmicos y análisis de falla de elementos mecánicos.</p>
        <p>Aplico razonamiento físico y herramientas de simulación para evaluar críticamente resultados y sustentar decisiones de ingeniería. Me interesan las distintas ramas de la ingeniería mecánica, entre ellas el área térmica, el control, los materiales y el diseño.</p>
        <p>&nbsp;</p>
        <p>Para conocer los proyectos en los que estoy trabajando y he trabajado visita la página "Proyectos" o haz <a class="link" href="#/proyectos">click aquí</a>.</p>
      </div>
    </div>
  
    <p>&nbsp;</p>
    <div class="resistencia-container">
      <div class="cable"></div>
      <hr class="resistencia">
      <div class="cable"></div>
    </div>
    <p>&nbsp;</p>
  
    <div class="caja">
      <div class="title"><p>Formación:</p></div>
      <p>&nbsp;</p>
      <div class="cards">
        <div class="card">
          <img src="img/svg/oea_logo.svg" class="card-img" alt="Logo OEA">
          <div class="card-body">
            <h1 class="card-title">Técnico Mecatrónico</h1>
            <p class="card-sub">Colegio OEA</p>
            <p class="card-sub">2018-2019</p>
          </div>
        </div>
        <div class="card">
          <img src="img/svg/unal_logo.svg" class="card-img" alt="Logo UNAL">
          <div class="card-body">
            <h1 class="card-title">Ingeniería Mecánica</h1>
            <p class="card-sub">Universidad Nacional de Colombia</p>
            <p class="card-sub">2020-Actualidad</p>
          </div>
        </div>
        <div class="card">
          <img src="img/svg/sena_logo.svg" class="card-img" alt="Logo SENA">
          <div class="card-body">
            <h1 class="card-title">SENA</h1>
            <p class="card-sub">- Autocad 2D</p>
            <p class="card-sub">- Elementos de máquinas</p>
            <p class="card-sub">- Introd. a Sistemas de Automatización</p>
          </div>
        </div>
      </div>
    </div>
  
    <p>&nbsp;</p>
    <div class="resistencia-container">
      <div class="cable"></div>
      <hr class="resistencia">
      <div class="cable"></div>
    </div>
    <p>&nbsp;</p>
  
    <div class="caja">
      <p><img src="img/blog/20221010_180327.jpg" alt="Lain Iwakura on wired" width="100%" height="100%"></p>
      <div class="text">
        <a class="link" href="https://maps.app.goo.gl/gbc1xEZzsX6yznfx9" target="_blank">Click aquí</a> para conocer las coordenadas de esta foto.
      </div>
    </div>
  
    <p>&nbsp;</p>
    <div class="resistencia-container">
      <div class="cable"></div>
      <hr class="resistencia">
      <div class="cable"></div>
    </div>
    <p>&nbsp;</p>
  
    <div class="caja">
      <div class="text">
        <p>- Aprendiendo desarrollo web básico.</p>
        <p>- Aprendiendo análisis de datos.</p>
        <p>- Aprendiendo Matlab.</p>
        <p>- Aprendiendo Python.</p>
      </div>
      <div class="text">
        <a class="link" href="#/about">Click aquí</a> para conocer un poco más sobre mí.
      </div>
      <div class="text">
        <a class="link" href="#/blog">Click aquí</a> para el Debug.
      </div>
    </div>
    `;
  
    return div;
      
  }

  HomePage.afterRender = () => {
    const container = document.getElementById('viewer3d');
    const selector = document.getElementById('model-selector');
    if (container) {
      let models = [];
      let viewerModule;
      let destroyViewer;

      const renderSelectedModel = () => {
        if (!viewerModule) return;
        if (destroyViewer) destroyViewer();
        const selectedModel = models.find(model => model.id === selector.value);
        if (selectedModel) {
          destroyViewer = viewerModule.initModelViewer(container, selectedModel);
        }
      };

      selector.addEventListener('change', renderSelectedModel);

      const loadModelCatalog = fetch('/models/models.json')
        .then(response => {
          if (!response.ok) throw new Error('No se pudo cargar el catálogo de modelos');
          return response.json();
        })
        .then(catalog => {
          models = catalog;
          selector.replaceChildren(...models.map(model => {
            const option = document.createElement('option');
            option.value = model.id;
            option.textContent = model.label;
            return option;
          }));
          selector.disabled = models.length === 0;
          if (models.length === 0) throw new Error('No hay pares OBJ y MTL disponibles');
          selector.value = (models.find(model => model.id === 'Lanzador') || models[0]).id;
        });

      // Verificar si el elemento está visible antes de cargar el modelo
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            // Solo cargar cuando el contenedor sea visible
            Promise.all([import('/script/model-viewer.js'), loadModelCatalog]).then(([module]) => {
              viewerModule = module;
              renderSelectedModel();
            }).catch(error => {
              console.error('Error al cargar el modelo 3D:', error);
              // Mostrar un fallback en caso de error
              container.innerHTML = `
                <div style="
                  display: flex; 
                  align-items: center; 
                  justify-content: center; 
                  height: 100%; 
                  color: #666; 
                  flex-direction: column;
                  text-align: center;
                  padding: 2rem;
                ">
                  <div style="font-size: 2rem; margin-bottom: 1rem;">🛠️</div>
                  <div>PINEDA 2000</div>
                  <div style="font-size: 0.8rem; margin-top: 0.5rem;">Modelo 3D no disponible</div>
                </div>
              `;
            });
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.1,
        rootMargin: '100px' // Cargar cuando esté 100px antes de ser visible
      });
      
      observer.observe(container);
    }
  };
  
  export default HomePage;
  
