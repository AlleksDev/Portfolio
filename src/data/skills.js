// `icon` es el identificador del símbolo en public/tech.svg.
const tool = (name, icon, level) => ({ name, icon, level })
const [high, mid, low] = ['Avanzado', 'Medio', 'Principiante']

export const levels = [high, mid, low]

// Clase que da a cada nivel su tono y su peso.
export const toneOf = { [high]: 'tone-high', [mid]: 'tone-mid', [low]: 'tone-low' }

export const techSkillsCategories = [
  {
    title: 'Frontend y móvil',
    icon: 'window',
    tools: [
      tool('HTML', 'html', high), tool('CSS', 'css', high),
      tool('React', 'react', mid), tool('Angular', 'angular', mid),
      tool('Next.js', 'nextjs', mid), tool('Tailwind', 'tailwind', mid),
      tool('Jetpack Compose', 'compose', low), tool('Flutter', 'flutter', low),
    ],
  },
  {
    title: 'Backend y datos',
    icon: 'data',
    tools: [
      tool('MySQL', 'mysql', high), tool('MongoDB', 'mongodb', high), tool('Express', 'express', high),
      tool('PostgreSQL', 'postgresql', mid), tool('Node.js', 'nodejs', mid), tool('Nest.js', 'nestjs', mid),
      tool('FastAPI', 'fastapi', low),
    ],
  },
  {
    title: 'Lenguajes',
    icon: 'code',
    tools: [
      tool('Go', 'go', high), tool('Kotlin', 'kotlin', high),
      tool('JavaScript', 'javascript', mid), tool('Python', 'python', mid),
      tool('Java', 'java', mid), tool('Dart', 'dart', mid),
      tool('C++', 'cpp', low),
    ],
  },
  {
    title: 'Diseño',
    icon: 'pen',
    tools: [
      tool('Affinity', 'affinity', high), tool('Figma', 'figma', high),
      tool('SolidWorks', 'solidworks', mid),
      tool('Gimp', 'gimp', low), tool('Blender', 'blender', low),
    ],
  },
  {
    title: 'DevOps',
    icon: 'terminal',
    tools: [
      tool('GitHub', 'github', high),
      tool('Ubuntu', 'ubuntu', mid), tool('AWS', 'aws', mid), tool('Cloudflare', 'cloudflare', mid),
      tool('Docker', 'docker', low), tool('Nginx', 'nginx', low),
    ],
  },
  {
    title: 'IoT y herramientas',
    icon: 'signal',
    tools: [
      tool('ESP32', 'esp32', high), tool('Arduino', 'arduino', high), tool('Git', 'git', high),
      tool('RabbitMQ', 'rabbitmq', mid),
      tool('Raspberry Pi', 'raspberrypi', low),
    ],
  },
]

// `match` busca el patrón en las fichas de projects.js para enlazar dónde se aplicó.
export const patternsAndArchitectures = [
  { title: 'Arquitectura limpia', art: 'clean', match: /clean architecture/i, desc: 'Separo las reglas de negocio de la interfaz y los servicios externos.' },
  { title: 'Hexagonal', art: 'hexagonal', match: /hexagonal/i, desc: 'Defino puertos y adaptadores para comunicar el dominio con la infraestructura.' },
  { title: 'Orientada a eventos', art: 'events', match: /rabbitmq/i, desc: 'Comunico servicios mediante eventos y colas de mensajes.' },
  { title: 'MVVM', art: 'mvvm', match: /mvvm/i, desc: 'Uso un modelo de vista para gestionar el estado que consume la interfaz.' },
  { title: 'MVC', art: 'mvc', match: /mvc/i, desc: 'Organizo los datos, la vista y el controlador de forma independiente.' },
  { title: 'Patrones de diseño', art: 'patterns', match: /factory|repository/i, desc: 'Singleton, Observer, Factory y Repository.' },
]

export const softSkills = [
  { title: 'Trabajo en equipo', desc: 'Colaboro con personas de diseño, ingeniería y otras disciplinas en proyectos de software.' },
  { title: 'Comunicación', desc: 'Explico las decisiones de implementación tanto a desarrolladores como a quienes van a usar el producto.' },
  { title: 'Creatividad', desc: 'Combino ilustración, prototipos y programación para probar alternativas de diseño.' },
  { title: 'Liderazgo', desc: 'He dirigido la identidad visual de productos y coordinado la entrega de interfaces y recursos gráficos.' },
  { title: 'Aprendizaje y adaptación', desc: 'Investigo herramientas nuevas y ajusto la implementación cuando cambian los requisitos.' },
  { title: 'Pensamiento crítico', desc: 'Analizo las restricciones del proyecto antes de elegir una solución técnica.' },
  { title: 'Trabajo bajo presión', desc: 'En hackatones he priorizado las funciones necesarias para tener una demostración funcional a tiempo.' },
]
