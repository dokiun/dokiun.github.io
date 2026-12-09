import { initAccordions } from '../acordeon.js';

export default function ProyectosPage() {
    const div = document.createElement('div');
    div.innerHTML = `
<div class="caja">
<div class="faq-container">
    <details>
      <summary>
        <span class="faq-title"> <!-- Título del proyecto -->
            Sistema de autolavado
        </span>
        <svg xmlns="http://www.w3.org/2000/svg" class="expand-icon" width="24" height="24" viewBox="0 0 24 24"
          stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
          <path d="M9 6l6 6l-6 6"></path>
        </svg>
      </summary>
      <div class="faq-content"> <!-- Contenido del proyecto -->
        <p>Coordino el proyecto y desarrollo la propuesta técnica del sistema, que integra las etapas de prelavado, jabón, cera y enjuague. Modelé el circuito hidráulico y térmico en OpenModelica para evaluar presiones, caudales y temperaturas.</p>
        <p>&nbsp;</p>
        <p><a class="link" href="https://github.com/dokiun/Autolavado" target="_blank" rel="noopener noreferrer">Repositorio de Autolavado</a></p>
      </div>
    </details>
    <details>
      <summary>
        <span class="faq-title"> <!-- Título del proyecto -->
            Simulación térmica de microcanales en OpenFOAM
        </span>
        <svg xmlns="http://www.w3.org/2000/svg" class="expand-icon" width="24" height="24" viewBox="0 0 24 24"
          stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
          <path d="M9 6l6 6l-6 6"></path>
        </svg>
      </summary>
      <div class="faq-content"> <!-- Contenido del proyecto -->
        <p>Configuré casos de transferencia de calor conjugada entre agua y silicio y desarrollé scripts para comparar condiciones de flujo y calcular el número de Nusselt. Contrasto los resultados con referencias físicas como parte del semillero GNUM-FOSSCFD.</p>
        <p>&nbsp;</p>
        <p><a class="link" href="https://github.com/dokiun/Microcanal" target="_blank" rel="noopener noreferrer">Repositorio de Microcanal</a></p>
      </div>
    </details>
    <details>
      <summary>
        <span class="faq-title"> <!-- Título del proyecto -->
            Sitio web de RMZ Solutions
        </span>
        <svg xmlns="http://www.w3.org/2000/svg" class="expand-icon" width="24" height="24" viewBox="0 0 24 24"
          stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
          <path d="M9 6l6 6l-6 6"></path>
        </svg>
      </summary>
      <div class="faq-content"> <!-- Contenido del proyecto -->
        <p>Estoy actualizando y poniendo en marcha el sitio de RMZ Solutions, una empresa de servicios eléctricos y contratación general en Utah. El sitio presenta sus servicios, su portafolio y un canal para solicitar cotizaciones.</p>
        <p>&nbsp;</p>
        <p><a class="link" href="https://rmzsolutionsutah.com/" target="_blank" rel="noopener noreferrer">Visitar RMZ Solutions</a></p>
      </div>
    </details>
    <details> <!-- Análisis de datos CyT -->
      <summary> <!-- Título del proyecto -->
        <span class="faq-title">
            Pineda 2000 - IME
        </span>
        <svg xmlns="http://www.w3.org/2000/svg" class="expand-icon" width="24" height="24" viewBox="0 0 24 24"
          stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
          <path d="M9 6l6 6l-6 6"></path>
        </svg>
      </summary>
      <div class="faq-content"> <!-- Contenido del proyecto -->
        <p>Cálculos, diseño y construcción de un transformador AC (requisito para aprobar la materia de Instalaciones y Máquinas Eléctricas [IME]).</p>
        </p>
        <p>&nbsp;</p>
         <p><a class="link" href="https://www.overleaf.com/read/ntrgtkrnpknf#a11acb" target="_blank"  >Enlace -></a></p>
      </div>
    </details>
    <details> <!-- Blackjack -->
      <summary>
        <span class="faq-title"> <!-- Título del proyecto -->
            Blackjack - PDC
        </span>
        <svg xmlns="http://www.w3.org/2000/svg" class="expand-icon" width="24" height="24" viewBox="0 0 24 24"
          stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
          <path d="M9 6l6 6l-6 6"></path>
        </svg>
      </summary>
      <div class="faq-content"> <!-- Contenido del proyecto -->
        <p>Programa de blackjack en python, incluye interfaz gráfica y juego contra la máquina. Realizado en la materia de Programación de Computadores [PDC].
        realizado en su totalidad por mi.</p>
        <p>&nbsp;</p>
         <p><a class="link" href="https://github.com/dokiun/blackjack" target="_blank"  >Enlace -></a></p>
      </div>
    </details>
    <details> <!-- Repositorio CAD -->
      <summary>
        <span class="faq-title"> <!-- Título del proyecto -->
            Repositorio CAD
        </span>
        <svg xmlns="http://www.w3.org/2000/svg" class="expand-icon" width="24" height="24" viewBox="0 0 24 24"
          stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
          <path d="M9 6l6 6l-6 6"></path>
        </svg>
      </summary>
      <div class="faq-content"> <!-- Contenido del proyecto -->
        <p>Un pequeño repertorio de la materia de Dibujo de Máquinas, incluye dibujos de piezas, ensambles y despieces.</p>
        <p>&nbsp;</p>
         <p><a class="link" href="#" target="_blank"  >Enlace -></a></p>
      </div>
    </details>
    <details> <!-- Página WEB -->
        <summary>
          <span class="faq-title"> <!-- Título del proyecto -->
              Página WEB
          </span>
          <svg xmlns="http://www.w3.org/2000/svg" class="expand-icon" width="24" height="24" viewBox="0 0 24 24"
            stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
            <path d="M9 6l6 6l-6 6"></path>
          </svg>
        </summary>
        <div class="faq-content"> <!-- Contenido del proyecto -->
          <p>Ésta página web en su totalidad está desarrollada por mi, inluye HTML y CSS, además de un poco de JavaScript.</p>
          <p>&nbsp;</p>
           <p><a class="link" href="index.html"  >Enlace -></a></p>
        </div>
    </details>
</div>
</div>
    `;

  ProyectosPage.afterRender = () => initAccordions(div);

    return div;
  }
  