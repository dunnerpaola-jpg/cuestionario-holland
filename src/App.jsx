import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Check, X, Download, RotateCcw, FileText, User, Calendar } from 'lucide-react';

const occupations = [
  "Criminólogo", "Investigador privado", "Empleado de restaurant", "Detective", "Fotograbador",
  "Vendedor de hortalizas", "Profesor de Educación física", "Humorista", "Fotógrafo", "Diplomático",
  "Mecánico de aviones", "Meteorólogo", "Sociólogo", "Bibliotecario", "Corredor de la Bolsa",
  "Poeta", "Buzo", "Técnico de inventarios", "Profesor de Arte dramático", "Abogado",
  "Especialista en vida animal", "Biólogo", "Profesor Educación Media", "Empleado de comercio exterior", "Agente de aduanas",
  "Director de orquesta sinfónica", "Paracaidista", "Veterinario", "Profesor Educación Básica", "Médico",
  "Mecánico automotriz", "Astrónomo", "Experto en delincuencia juvenil", "Analista de presupuesto", "Ejecutivo de agencia de publicidad",
  "Músico", "Karateca", "Empleado de oficina de correo", "Ingeniero de investigación experimental", "Acomodador de teatro",
  "Mueblista", "Tecnólogo Médico", "Educador especial en lenguaje", "Contador Auditor", "Representante de fábrica",
  "Autor", "Bombero", "Vendedor de pasajes aéreos", "Animador de espectáculos", "Director de financiera",
  "Relojero", "Antropólogo", "Orientador matrimonial", "Investigador de crédito", "Productor de TV",
  "Actor/Actriz", "Entrenador de animales salvajes", "Supervisor administrativo", "Kinesiólogo", "Cajero",
  "Técnico dental", "Médico veterinario", "Director de colegio", "Taquígrafo de tribunal", "Gerente de hotel",
  "Escritor", "Acróbata", "Vendedor viajero", "Atleta profesional", "Sobrecargo de buses interprovinciales",
  "Inspector de construcciones", "Químico", "Presidente de Junta de Vecinos", "Cajero", "Gerente de empresa",
  "Arreglador musical", "Jinete profesional", "Decorador de interiores", "Piloto de aviones", "Presidente de Banco",
  "Radio operador", "Investigador científico independiente", "Psicólogo clínico", "Inspector de impuesto", "Concesionario automotriz",
  "Periodista", "Motociclista", "Gerente de tienda grande", "Árbitro deportivo", "Cartero",
  "Jefe de taller automotriz", "Escritor de artículos científicos", "Profesor jefe", "Empleado administrativo", "Locutor de radio y TV",
  "Pintor retratista", "Técnico en explosiones", "Oficial de las FFAA", "Profesor de Castellano", "Funcionario de la ONU",
  "Experto en patología de árboles", "Editor de revistas científicas", "Director de Hogar de Menores", "Operador de equipo IBM", "Agente de rentas",
  "Cantante", "Agente de Investigaciones de Chile", "Agente de custodia para libertad provisional", "Astronauta", "Profesor universitario",
  "Chofer de bus interprovincial", "Geólogo", "Jefe de grupos juveniles", "Analista de finanzas", "Comerciante",
  "Compositor", "Andinista", "Maestro de cocina", "Director de teatro", "Boletero",
  "Técnico industrial", "Botánico", "Orientador personal", "Telegrafista", "Director de publicidad",
  "Escultor", "Explorador", "Profesor de Jardín Infantil", "Experto en control de calidad", "Ministro de la Corte Suprema",
  "Maquinista de locomotora", "Asistente de investigaciones científicas", "Asistente Social psiquiátrico", "Empleado de contabilidad", "Promotor de deportes",
  "Dramaturgo", "Piloto de pruebas aéreas", "Programador de computadores", "Diseñador de modas", "Chofer de camión",
  "Técnico electrónico", "Físico", "Orientador vocacional", "Inspector de Bancos", "Gerente de ventas",
  "Caricaturista", "Corredor de autos", "Ingeniero Forestal", "Asistente Social", "Vendedor",
  "Administrador de funeraria", "Mentalista", "Arquitecto", "Empleado de envíos y entregas", "Psicólogo criminalista",
  "Empleado de seguros", "Peluquero", "Cobrador de cuentas", "Vigilante de pabellón carcelario", "Masajista"
];

const ITEMS_PER_PAGE = 10;
const TOTAL_PAGES = Math.ceil(occupations.length / ITEMS_PER_PAGE);
const STORAGE_KEY = 'holland-questionnaire-v1';

const RIASEC_KEYS = {
  R: { nombre: 'Realista',     items: [11, 21, 31, 41, 51, 61, 71, 81, 91, 101, 111, 121, 131, 141], color: 'amber' },
  I: { nombre: 'Investigador', items: [12, 22, 32, 42, 52, 62, 72, 82, 92, 102, 112, 122, 132, 142], color: 'sky' },
  A: { nombre: 'Artista',      items: [16, 26, 36, 46, 56, 66, 76, 86, 96, 106, 116, 126, 136, 146], color: 'fuchsia' },
  S: { nombre: 'Social',       items: [13, 23, 33, 43, 53, 63, 73, 83, 93, 103, 113, 123, 133, 143], color: 'emerald' },
  E: { nombre: 'Emprendedor',  items: [15, 25, 35, 45, 55, 65, 75, 85, 95, 105, 115, 125, 135, 145], color: 'rose' },
  C: { nombre: 'Convencional', items: [14, 24, 34, 44, 54, 64, 74, 84, 94, 104, 114, 124, 134, 144], color: 'indigo' },
};

const RIASEC_INFO = {
  R: {
    nombre: 'Realista',
    lema: 'Manejar y manipular',
    objeto: 'Objetos, instrumentos, maquinaria y animales',
    descripcion: 'Personas con capacidades deportivas o mecánicas. Prefieren trabajar con objetos, máquinas, herramientas, plantas o animales, o estar al aire libre. Prefieren los problemas concretos a los abstractos.',
    fortalezas: ['Trabajo manual', 'Coordinación física', 'Resolución práctica', 'Manejo de herramientas', 'Habilidad técnica'],
    valora: 'Lo concreto, lo tangible, los resultados visibles',
    ejemplos: 'Ingeniero, mecánico, agricultor, bombero, técnico, electricista, deportista, veterinario',
    icono: '🔧',
    iconoSecundario: '🛠️',
    hex: '#f59e0b',
    hexLight: '#fef3c7',
  },
  I: {
    nombre: 'Investigador',
    lema: 'Comprender y controlar',
    objeto: 'Fenómenos físicos, biológicos y culturales',
    descripcion: 'Personas que aman observar, aprender, indagar, analizar, evaluar o resolver problemas, principalmente de naturaleza científica o matemática. Prefieren trabajar con ideas más que con personas. No les gustan los entornos muy estructurados.',
    fortalezas: ['Pensamiento analítico', 'Curiosidad intelectual', 'Trabajo independiente', 'Resolución compleja', 'Reflexión profunda'],
    valora: 'El conocimiento, la verdad, la comprensión',
    ejemplos: 'Biólogo, médico, físico, programador, psicólogo, químico, astrónomo, investigador',
    icono: '🔬',
    iconoSecundario: '🧪',
    hex: '#0ea5e9',
    hexLight: '#e0f2fe',
  },
  A: {
    nombre: 'Artista',
    lema: 'Crear y autoexpresar',
    objeto: 'Materiales físicos, verbales o humanos',
    descripcion: 'Personas con capacidades artísticas, innovadoras o intuitivas. Aman trabajar en situaciones no estructuradas, usando su creatividad o su imaginación. Prefieren trabajar sobre la expresión de sí mismas.',
    fortalezas: ['Creatividad', 'Originalidad', 'Sensibilidad estética', 'Imaginación', 'Expresión personal'],
    valora: 'La belleza, la libertad creativa, la autoexpresión',
    ejemplos: 'Músico, escritor, diseñador, actor, fotógrafo, arquitecto, pintor, periodista',
    icono: '🎨',
    iconoSecundario: '🎭',
    hex: '#d946ef',
    hexLight: '#fae8ff',
  },
  S: {
    nombre: 'Social',
    lema: 'Apoyar y servir',
    objeto: 'Personas',
    descripcion: 'Personas que aman trabajar con la gente para informar, esclarecer, ayudar, formar o cuidar. Prefieren resolver los problemas mediante el diálogo. Tienen inclinaciones humanistas y se interesan por el desarrollo personal de los demás.',
    fortalezas: ['Empatía', 'Escucha activa', 'Capacidad de enseñar', 'Trabajo en equipo', 'Vocación de ayuda'],
    valora: 'El bienestar de los otros, la conexión humana, el servicio',
    ejemplos: 'Profesor, enfermero, psicólogo, trabajador social, terapeuta, educador, sacerdote',
    icono: '❤️',
    iconoSecundario: '🤝',
    hex: '#10b981',
    hexLight: '#d1fae5',
  },
  E: {
    nombre: 'Emprendedor',
    lema: 'Lograr, persuadir, demostrar',
    objeto: 'Con personas',
    descripcion: 'Personas que aman trabajar con la gente: influenciarla, persuadirla, dirigirla o gestionarla, ya sea para una ganancia económica o para alcanzar los objetivos de una organización. Aprecian los puestos de dirección y no les gustan los detalles.',
    fortalezas: ['Liderazgo', 'Persuasión', 'Iniciativa', 'Visión estratégica', 'Toma de decisiones'],
    valora: 'El logro, la influencia, el impacto, el éxito',
    ejemplos: 'Abogado, empresario, comercial, gerente, vendedor, ejecutivo, político, director',
    icono: '📊',
    iconoSecundario: '💼',
    hex: '#f43f5e',
    hexLight: '#ffe4e6',
  },
  C: {
    nombre: 'Convencional',
    lema: 'Conservar y mantener',
    objeto: 'Información y datos',
    descripcion: 'Personas que aman trabajar con datos, que tienen capacidades numéricas o administrativas. Realizan las cosas en detalle y siguen instrucciones de otras personas. Prefieren las situaciones estructuradas a las ambiguas.',
    fortalezas: ['Orden', 'Precisión', 'Atención al detalle', 'Fiabilidad', 'Organización sistemática'],
    valora: 'La estructura, la claridad, la responsabilidad, la exactitud',
    ejemplos: 'Contador, administrativo, bibliotecario, cajero, controlador, recepcionista, auditor',
    icono: '📋',
    iconoSecundario: '🗂️',
    hex: '#6366f1',
    hexLight: '#e0e7ff',
  },
};

const colorClasses = {
  amber:   { bg: 'bg-amber-50',   border: 'border-amber-300',   text: 'text-amber-800',   bar: 'bg-amber-500',   solid: 'bg-amber-600' },
  sky:     { bg: 'bg-sky-50',     border: 'border-sky-300',     text: 'text-sky-800',     bar: 'bg-sky-500',     solid: 'bg-sky-600' },
  fuchsia: { bg: 'bg-fuchsia-50', border: 'border-fuchsia-300', text: 'text-fuchsia-800', bar: 'bg-fuchsia-500', solid: 'bg-fuchsia-600' },
  emerald: { bg: 'bg-emerald-50', border: 'border-emerald-300', text: 'text-emerald-800', bar: 'bg-emerald-500', solid: 'bg-emerald-600' },
  rose:    { bg: 'bg-rose-50',    border: 'border-rose-300',    text: 'text-rose-800',    bar: 'bg-rose-500',    solid: 'bg-rose-600' },
  indigo:  { bg: 'bg-indigo-50',  border: 'border-indigo-300',  text: 'text-indigo-800',  bar: 'bg-indigo-500',  solid: 'bg-indigo-600' },
};

function calcularRIASEC(responses) {
  const resultados = {};
  Object.entries(RIASEC_KEYS).forEach(([codigo, config]) => {
    const itemsMarcadosSI = config.items.filter(numItem => responses[numItem - 1] === 'SI');
    resultados[codigo] = {
      ...config,
      codigo,
      total: config.items.length,
      puntaje: itemsMarcadosSI.length,
      itemsMarcados: itemsMarcadosSI,
      porcentaje: (itemsMarcadosSI.length / config.items.length) * 100,
    };
  });
  return resultados;
}

function permutaciones(arr, k) {
  if (k === 0) return [[]];
  if (arr.length === 0) return [];
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    const resto = [...arr.slice(0, i), ...arr.slice(i + 1)];
    const perms = permutaciones(resto, k - 1);
    for (const p of perms) result.push([arr[i], ...p]);
  }
  return result;
}

function generarCodigosHolland(riasecOrdenado) {
  const grupos = [];
  let grupoActual = [];
  let puntajeActual = null;
  for (const r of riasecOrdenado) {
    if (r.puntaje !== puntajeActual) {
      if (grupoActual.length > 0) grupos.push(grupoActual);
      grupoActual = [r.codigo];
      puntajeActual = r.puntaje;
    } else {
      grupoActual.push(r.codigo);
    }
  }
  if (grupoActual.length > 0) grupos.push(grupoActual);

  function generarDesdeGrupos(grupos, restantes) {
    if (restantes === 0) return [[]];
    if (grupos.length === 0) return [];
    const [primero, ...resto] = grupos;
    const tomar = Math.min(primero.length, restantes);
    const permsPrimero = permutaciones(primero, tomar);
    if (tomar === restantes) return permsPrimero;
    const subResultado = generarDesdeGrupos(resto, restantes - tomar);
    const result = [];
    for (const perm of permsPrimero) {
      for (const sub of subResultado) result.push([...perm, ...sub]);
    }
    return result;
  }

  const combinaciones = generarDesdeGrupos(grupos, 3);
  return [...new Set(combinaciones.map(c => c.join('')))];
}

function HexagonoRIASEC({ codigosDestacados = [], puntajes = null }) {
  const cx = 200, cy = 200, r = 130;
  const angulos = [-90, -30, 30, 90, 150, 210];
  const orden = ['R', 'I', 'A', 'S', 'E', 'C'];

  const puntos = orden.map((codigo, i) => {
    const rad = (angulos[i] * Math.PI) / 180;
    return {
      codigo,
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad),
      info: RIASEC_INFO[codigo],
      puntaje: puntajes ? puntajes[codigo]?.puntaje : null,
      destacado: codigosDestacados.includes(codigo),
    };
  });

  const pathHex = puntos.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';

  const triangulos = puntos.map((p, i) => {
    const next = puntos[(i + 1) % puntos.length];
    return {
      ...p,
      path: `M ${cx} ${cy} L ${p.x} ${p.y} L ${next.x} ${next.y} Z`,
      labelX: (cx + p.x + next.x) / 3,
      labelY: (cy + p.y + next.y) / 3,
    };
  });

  return (
    <svg viewBox="0 0 400 400" className="w-full h-auto max-w-md mx-auto">
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      {triangulos.map((t) => (
        <g key={t.codigo}>
          <path d={t.path} fill={t.destacado ? t.info.hex : t.info.hexLight} stroke="white" strokeWidth="2" opacity={t.destacado ? 1 : 0.55} />
          <text x={t.labelX} y={t.labelY} textAnchor="middle" dominantBaseline="middle" fontSize="13" fontWeight="600" fill={t.destacado ? 'white' : '#475569'} style={{ pointerEvents: 'none' }}>
            {t.info.nombre}
          </text>
        </g>
      ))}
      <path d={pathHex} fill="none" stroke="#1e293b" strokeWidth="2.5" />
      {puntos.map((p) => (
        <g key={p.codigo}>
          <circle cx={p.x} cy={p.y} r="22" fill={p.destacado ? p.info.hex : 'white'} stroke={p.info.hex} strokeWidth="3" filter={p.destacado ? 'url(#glow)' : undefined} />
          <text x={p.x} y={p.y} textAnchor="middle" dominantBaseline="central" fontSize="18" fontWeight="800" fill={p.destacado ? 'white' : p.info.hex}>
            {p.codigo}
          </text>
          {p.puntaje !== null && (
            <text x={p.x} y={p.y + 38} textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">
              {p.puntaje}/{RIASEC_KEYS[p.codigo].items.length}
            </text>
          )}
        </g>
      ))}
      <text x={cx} y={28} textAnchor="middle" fontSize="10" fontWeight="600" fill="#64748b" letterSpacing="2">OBJETOS</text>
      <text x={cx} y={385} textAnchor="middle" fontSize="10" fontWeight="600" fill="#64748b" letterSpacing="2">PERSONAS</text>
      <text x={15} y={cy} textAnchor="start" fontSize="10" fontWeight="600" fill="#64748b" letterSpacing="2">DATOS</text>
      <text x={385} y={cy} textAnchor="end" fontSize="10" fontWeight="600" fill="#64748b" letterSpacing="2">IDEAS</text>
    </svg>
  );
}

function IkigaiSVG() {
  const cx = 200, cy = 200, r = 90;
  const circulos = [
    { cx: cx - 50, cy: cy - 50, fill: '#a855f7', label: 'Lo que AMO',          labelX: cx - 110, labelY: cy - 130 },
    { cx: cx + 50, cy: cy - 50, fill: '#3b82f6', label: 'Lo que el mundo NECESITA', labelX: cx + 110, labelY: cy - 130 },
    { cx: cx + 50, cy: cy + 50, fill: '#10b981', label: 'Lo que pueden PAGARME',     labelX: cx + 110, labelY: cy + 145 },
    { cx: cx - 50, cy: cy + 50, fill: '#f59e0b', label: 'Para lo que soy BUENO',     labelX: cx - 110, labelY: cy + 145 },
  ];

  return (
    <svg viewBox="0 0 400 400" className="w-full h-auto max-w-md mx-auto">
      {circulos.map((c, i) => (
        <circle key={i} cx={c.cx} cy={c.cy} r={r} fill={c.fill} opacity="0.55" />
      ))}
      {circulos.map((c, i) => (
        <text key={i} x={c.labelX} y={c.labelY} textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e293b">
          {c.label}
        </text>
      ))}
      <text x={cx} y={cy} textAnchor="middle" dominantBaseline="central" fontSize="14" fontWeight="800" fill="white">IKIGAI</text>
    </svg>
  );
}

function TarjetaTipoRIASEC({ codigo, etiquetaPosicion, puntaje, total }) {
  const info = RIASEC_INFO[codigo];
  return (
    <div className="rounded-xl overflow-hidden border border-slate-200 shadow-sm">
      <div className="px-4 py-3 flex items-center justify-between text-white" style={{ background: `linear-gradient(135deg, ${info.hex}, ${info.hex}dd)` }}>
        <div className="flex items-center gap-3">
          <div className="text-3xl">{info.icono}</div>
          <div>
            <div className="text-[10px] font-medium opacity-90 tracking-wider">{etiquetaPosicion}</div>
            <div className="font-bold text-lg leading-tight">{codigo} — {info.nombre}</div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold">{puntaje}</div>
          <div className="text-[10px] opacity-90">de {total}</div>
        </div>
      </div>
      <div className="p-4 bg-white space-y-3" style={{ backgroundColor: info.hexLight + '40' }}>
        <div className="italic text-sm" style={{ color: info.hex }}>
          "{info.lema}" {info.objeto && <span className="not-italic text-slate-600">— {info.objeto}</span>}
        </div>
        <p className="text-sm text-slate-700 leading-relaxed">{info.descripcion}</p>
        <div>
          <div className="text-xs font-semibold text-slate-700 mb-1.5">Fortalezas características:</div>
          <div className="flex flex-wrap gap-1.5">
            {info.fortalezas.map(f => (
              <span key={f} className="text-xs px-2 py-0.5 rounded-full bg-white border" style={{ borderColor: info.hex, color: info.hex }}>{f}</span>
            ))}
          </div>
        </div>
        <div className="text-xs text-slate-600">
          <strong>Ejemplos de profesiones:</strong> {info.ejemplos}
        </div>
      </div>
    </div>
  );
}

export default function HollandQuestionnaire() {
  const [stage, setStage] = useState('welcome');
  const [patientInfo, setPatientInfo] = useState({
    nombre: '',
    edad: '',
    fecha: new Date().toISOString().split('T')[0],
    notas: ''
  });
  const [responses, setResponses] = useState({});
  const [currentPage, setCurrentPage] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [saveStatus, setSaveStatus] = useState('');

  useEffect(() => {
    const loadData = async () => {
      try {
        const savedRaw = localStorage.getItem(STORAGE_KEY);
if (savedRaw) {
  const data = JSON.parse(savedRaw);
          if (data.patientInfo) setPatientInfo(data.patientInfo);
          if (data.responses) setResponses(data.responses);
          if (data.stage) setStage(data.stage);
          if (typeof data.currentPage === 'number') setCurrentPage(data.currentPage);
        }
      } catch (e) {}
      setLoaded(true);
    };
    loadData();
  }, []);

  useEffect(() => {
    if (!loaded) return;
    const saveData = async () => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          patientInfo, responses, stage, currentPage
        }));
        setSaveStatus('Guardado ✓');
        setTimeout(() => setSaveStatus(''), 1500);
      } catch (e) {
        setSaveStatus('Error al guardar');
      }
    };
    saveData();
  }, [patientInfo, responses, stage, currentPage, loaded]);

  const handleResponse = (itemIndex, value) => {
    setResponses(prev => {
      const newResponses = { ...prev };
      if (newResponses[itemIndex] === value) {
        delete newResponses[itemIndex];
      } else {
        newResponses[itemIndex] = value;
      }
      return newResponses;
    });
  };

  const completedCount = Object.keys(responses).length;
  const progressPercent = (completedCount / occupations.length) * 100;

  const resetAll = async () => {
    if (window.confirm('¿Está seguro/a de que desea borrar todas las respuestas y comenzar de nuevo?')) {
      setResponses({});
      setPatientInfo({ nombre: '', edad: '', fecha: new Date().toISOString().split('T')[0], notas: '' });
      setCurrentPage(0);
      setStage('welcome');
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const exportResults = () => {
    const siItems = [];
    const noItems = [];
    const blankItems = [];

    occupations.forEach((occ, idx) => {
      const r = responses[idx];
      if (r === 'SI') siItems.push(`${idx + 1}. ${occ}`);
      else if (r === 'NO') noItems.push(`${idx + 1}. ${occ}`);
      else blankItems.push(`${idx + 1}. ${occ}`);
    });

    const riasec = calcularRIASEC(responses);
    const ordenados = Object.values(riasec).sort((a, b) => b.puntaje - a.puntaje);
    const codigosHolland = generarCodigosHolland(ordenados);
    const codigoPrincipal = codigosHolland[0] || '---';
    const lineaCodigos = codigosHolland.length > 1
      ? `${codigosHolland.join(' / ')}  (varias combinaciones por empate de puntajes)`
      : codigoPrincipal;

    const text = `INVENTARIO DE PREFERENCIAS VOCACIONALES - JOHN L. HOLLAND
=========================================================

DATOS DEL PACIENTE
------------------
Nombre: ${patientInfo.nombre || '(no indicado)'}
Edad: ${patientInfo.edad || '(no indicada)'}
Fecha de aplicación: ${patientInfo.fecha}

RESUMEN
-------
Total de respuestas SI: ${siItems.length}
Total de respuestas NO: ${noItems.length}
Sin marcar (indeciso): ${blankItems.length}
Total de ítems: ${occupations.length}

PUNTAJES RIASEC (cantidad de "SI" por categoría)
================================================
Código Holland (3 letras dominantes): ${lineaCodigos}

${ordenados.map((r, i) => `${i + 1}. ${r.codigo} - ${r.nombre.padEnd(13, ' ')} ${String(r.puntaje).padStart(2, ' ')} / ${r.total}  (${r.porcentaje.toFixed(1)}%)`).join('\n')}

DETALLE POR CATEGORÍA
---------------------
${Object.values(riasec).map(r => {
  const itemsConNombre = r.items.map(numItem => {
    const marcado = responses[numItem - 1] === 'SI' ? '[SI]' : responses[numItem - 1] === 'NO' ? '[NO]' : '[--]';
    return `   ${marcado} ${String(numItem).padStart(3, ' ')}. ${occupations[numItem - 1]}`;
  }).join('\n');
  return `\n${r.codigo} - ${r.nombre.toUpperCase()} (puntaje: ${r.puntaje}/${r.total})\n${itemsConNombre}`;
}).join('\n')}

RESPUESTAS COMPLETAS (1-160)
----------------------------
${occupations.map((occ, idx) => {
  const r = responses[idx];
  const mark = r === 'SI' ? 'SI' : r === 'NO' ? 'NO' : '--';
  return `[${mark}] ${String(idx + 1).padStart(3, ' ')}. ${occ}`;
}).join('\n')}

ITEMS MARCADOS COMO "SI" (${siItems.length})
${'-'.repeat(40)}
${siItems.length > 0 ? siItems.join('\n') : '(ninguno)'}

ITEMS MARCADOS COMO "NO" (${noItems.length})
${'-'.repeat(40)}
${noItems.length > 0 ? noItems.join('\n') : '(ninguno)'}

ITEMS SIN MARCAR / INDECISO (${blankItems.length})
${'-'.repeat(40)}
${blankItems.length > 0 ? blankItems.join('\n') : '(ninguno)'}

NOTAS DEL PACIENTE
------------------
${patientInfo.notas || '(sin notas)'}
`;

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const safeName = (patientInfo.nombre || 'paciente').replace(/[^a-zA-Z0-9áéíóúñÑ ]/g, '').replace(/\s+/g, '_');
    a.download = `Holland_${safeName}_${patientInfo.fecha}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const enviarPorEmail = () => {
    const riasec = calcularRIASEC(responses);
    const ordenados = Object.values(riasec).sort((a, b) => b.puntaje - a.puntaje);
    const codigos = generarCodigosHolland(ordenados);
    const lineaCodigos = codigos.length > 1 ? `${codigos.join(' / ')}` : (codigos[0] || '---');

    const siItems = [];
    occupations.forEach((occ, idx) => {
      if (responses[idx] === 'SI') siItems.push(`  ${idx + 1}. ${occ}`);
    });

    const cuerpo = `Estimada Paola,

Le envío los resultados de mi Inventario de Preferencias Vocacionales de Holland.

DATOS
-----
Nombre: ${patientInfo.nombre || '(no indicado)'}
Edad: ${patientInfo.edad || '(no indicada)'}
Fecha: ${patientInfo.fecha}

CÓDIGO HOLLAND: ${lineaCodigos}

PUNTAJES RIASEC
---------------
${ordenados.map(r => `${r.codigo} - ${r.nombre.padEnd(13, ' ')} ${r.puntaje}/${r.total}`).join('\n')}

OCUPACIONES MARCADAS COMO "SÍ" (${siItems.length})
${'-'.repeat(40)}
${siItems.length > 0 ? siItems.join('\n') : '(ninguna)'}

NOTAS
-----
${patientInfo.notas || '(sin notas adicionales)'}

---
Enviado desde el cuestionario digital de Holland.
`;

    const asunto = `Resultados Holland - ${patientInfo.nombre || 'Paciente'} - ${patientInfo.fecha}`;
    const mailto = `mailto:dunnerpaola@gmail.com?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;

    if (mailto.length > 1900) {
      const confirmar = window.confirm(
        'El correo es extenso y algunos clientes de email pueden truncarlo. Se recomienda DESCARGAR primero el archivo de respuestas y adjuntarlo al correo.\n\n¿Desea abrir el correo de todos modos?'
      );
      if (!confirmar) return;
    }

    window.location.href = mailto;
    setSaveStatus('Abriendo su correo... ✓');
    setTimeout(() => setSaveStatus(''), 2500);
  };

  const copyToClipboard = async () => {
    const lines = occupations.map((occ, idx) => {
      const r = responses[idx];
      const mark = r === 'SI' ? 'SI' : r === 'NO' ? 'NO' : '--';
      return `[${mark}] ${idx + 1}. ${occ}`;
    });
    const text = `Test de Holland - ${patientInfo.nombre || 'Paciente'} - ${patientInfo.fecha}\n\n${lines.join('\n')}`;
    try {
      await navigator.clipboard.writeText(text);
      setSaveStatus('Copiado al portapapeles ✓');
      setTimeout(() => setSaveStatus(''), 2000);
    } catch (e) {
      setSaveStatus('No se pudo copiar');
    }
  };

  // ============ PANTALLA DE BIENVENIDA ============
  if (stage === 'welcome') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4 sm:p-6">
        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white p-6 sm:p-8">
            <h1 className="text-2xl sm:text-3xl font-serif font-bold mb-2">Inventario de Preferencias Vocacionales</h1>
            <p className="text-blue-100 text-sm sm:text-base">John L. Holland</p>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded">
              <h2 className="font-semibold text-amber-900 mb-2">Instrucciones</h2>
              <p className="text-sm text-amber-900 leading-relaxed mb-3">
                A continuación encontrará una lista de 160 actividades y ocupaciones. Para cada una:
              </p>
              <ul className="text-sm text-amber-900 space-y-1.5 ml-4">
                <li>• Marque <strong>SÍ</strong> si la actividad le interesa, agrada o atrae.</li>
                <li>• Marque <strong>NO</strong> si la actividad no le interesa, agrada o atrae.</li>
                <li>• <strong>No marque nada</strong> si está indeciso/a.</li>
              </ul>
              <p className="text-sm text-amber-900 mt-3 italic">
                Esta no es una prueba de capacidades; no hay respuestas correctas o incorrectas. Responda con honestidad según sus preferencias actuales.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="font-semibold text-slate-800 text-lg flex items-center gap-2">
                <User className="w-5 h-5 text-blue-600" />
                Datos del paciente
              </h2>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nombre completo</label>
                <input
                  type="text"
                  value={patientInfo.nombre}
                  onChange={e => setPatientInfo({ ...patientInfo, nombre: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Nombre y apellido"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Edad</label>
                  <input
                    type="number"
                    value={patientInfo.edad}
                    onChange={e => setPatientInfo({ ...patientInfo, edad: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Años"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Fecha</label>
                  <input
                    type="date"
                    value={patientInfo.fecha}
                    onChange={e => setPatientInfo({ ...patientInfo, fecha: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            {completedCount > 0 && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-900">
                  Tiene una sesión guardada con <strong>{completedCount}</strong> respuestas. Puede continuar donde lo dejó.
                </p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => setStage('questionnaire')}
                className="flex-1 bg-blue-700 hover:bg-blue-800 text-white font-medium py-3 px-6 rounded-lg transition-colors shadow-sm"
              >
                {completedCount > 0 ? 'Continuar cuestionario' : 'Comenzar cuestionario'}
              </button>
              {completedCount > 0 && (
                <button
                  onClick={resetAll}
                  className="px-4 py-3 border border-slate-300 text-slate-700 hover:bg-slate-50 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reiniciar
                </button>
              )}
            </div>

            <p className="text-xs text-slate-500 text-center pt-4 border-t border-slate-100">
              Sus respuestas se guardan automáticamente en este dispositivo. Al finalizar, podrá descargarlas para enviar a su psicólogo/a.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // ============ PANTALLA DE RESULTADOS ============
  if (stage === 'results') {
    const siCount = Object.values(responses).filter(r => r === 'SI').length;
    const noCount = Object.values(responses).filter(r => r === 'NO').length;
    const blankCount = occupations.length - siCount - noCount;

    const riasecResultados = calcularRIASEC(responses);
    const riasecOrdenado = Object.values(riasecResultados).sort((a, b) => b.puntaje - a.puntaje);
    const codigosHolland = generarCodigosHolland(riasecOrdenado);
    const codigoPrincipal = codigosHolland[0] || '---';
    const hayEmpate = codigosHolland.length > 1;
    const maxPuntaje = Math.max(...riasecOrdenado.map(r => r.puntaje), 1);
    const letrasDestacadas = [...new Set(codigosHolland.join('').split(''))];
    const tipologiasParaDescribir = letrasDestacadas
      .map(c => riasecResultados[c])
      .filter(Boolean)
      .sort((a, b) => b.puntaje - a.puntaje);

    function etiquetaPosicion(idx, tipologias) {
      const actual = tipologias[idx];
      const anterior = idx > 0 ? tipologias[idx - 1] : null;
      const siguiente = idx < tipologias.length - 1 ? tipologias[idx + 1] : null;
      const empataConAnterior = anterior && anterior.puntaje === actual.puntaje;
      const empataConSiguiente = siguiente && siguiente.puntaje === actual.puntaje;

      let posicionReal = 1;
      for (let i = 0; i < idx; i++) {
        if (tipologias[i].puntaje !== actual.puntaje) posicionReal++;
      }
      const ordinales = ['PRIMERA', 'SEGUNDA', 'TERCERA', 'CUARTA', 'QUINTA', 'SEXTA'];
      const ordinal = ordinales[posicionReal - 1] || `${posicionReal}ª`;
      const sufijoEmpate = (empataConAnterior || empataConSiguiente) ? ' (EMPATE)' : '';
      return `${ordinal} TIPOLOGÍA${sufijoEmpate}`;
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-3 sm:p-6">
        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-700 to-teal-700 text-white p-6 sm:p-8">
            <h1 className="text-2xl sm:text-3xl font-serif font-bold mb-2">Su informe vocacional</h1>
            <p className="text-emerald-100 text-sm">Resultados del Inventario de Preferencias Vocacionales de Holland</p>
          </div>

          <div className="p-4 sm:p-8 space-y-6">
            <div className="bg-slate-50 rounded-lg p-4 space-y-1.5">
              <h2 className="font-semibold text-slate-800 mb-2 text-sm">Datos del paciente</h2>
              <div className="flex justify-between text-sm"><span className="text-slate-600">Nombre:</span><span className="font-medium">{patientInfo.nombre || '(no indicado)'}</span></div>
              <div className="flex justify-between text-sm"><span className="text-slate-600">Edad:</span><span className="font-medium">{patientInfo.edad || '(no indicada)'}</span></div>
              <div className="flex justify-between text-sm"><span className="text-slate-600">Fecha:</span><span className="font-medium">{patientInfo.fecha}</span></div>
            </div>

            <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white rounded-2xl p-5 sm:p-6 text-center">
              <div className="text-xs uppercase tracking-widest text-slate-400 mb-2">Su Código Holland</div>
              {hayEmpate ? (
                <div className="space-y-2">
                  <div className="flex flex-wrap justify-center gap-2">
                    {codigosHolland.map(c => (
                      <div key={c} className="font-mono font-bold text-2xl sm:text-3xl tracking-widest bg-white/10 backdrop-blur px-4 py-2 rounded-lg border border-white/20">
                        {c}
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-slate-400 italic mt-2">
                    Hay {codigosHolland.length} combinaciones equivalentes por empate de puntajes
                  </p>
                </div>
              ) : (
                <div className="font-mono font-bold text-4xl sm:text-5xl tracking-widest text-white">{codigoPrincipal}</div>
              )}
              <div className="mt-3 text-sm text-slate-300">
                {tipologiasParaDescribir.map(t => t.nombre).join(' · ')}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6">
              <h2 className="font-semibold text-slate-800 mb-1 text-center">Su perfil en el hexágono RIASEC</h2>
              <p className="text-xs text-slate-500 text-center mb-3">Modelo hexagonal de John L. Holland</p>
              <HexagonoRIASEC codigosDestacados={letrasDestacadas} puntajes={riasecResultados} />
            </div>

            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <div className="bg-gradient-to-r from-slate-800 to-slate-700 text-white p-4">
                <h2 className="font-semibold text-base sm:text-lg">Puntajes detallados</h2>
                <p className="text-xs text-slate-300 mt-1">Cantidad de respuestas "SÍ" por categoría vocacional</p>
              </div>
              <div className="p-4 space-y-2.5">
                {riasecOrdenado.map((r, i) => {
                  const c = colorClasses[r.color];
                  const widthPct = (r.puntaje / maxPuntaje) * 100;
                  return (
                    <div key={r.codigo} className={`${c.bg} ${c.border} border rounded-lg p-3`}>
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-2">
                          <span className={`${c.solid} text-white text-xs font-bold w-6 h-6 rounded flex items-center justify-center`}>
                            {r.codigo}
                          </span>
                          <span className={`font-semibold text-sm ${c.text}`}>{r.nombre}</span>
                          {i === 0 && r.puntaje > 0 && (
                            <span className="text-[10px] bg-yellow-200 text-yellow-900 px-1.5 py-0.5 rounded font-medium">DOMINANTE</span>
                          )}
                        </div>
                        <span className={`font-bold text-sm ${c.text}`}>
                          {r.puntaje} <span className="text-xs font-normal opacity-70">/ {r.total}</span>
                        </span>
                      </div>
                      <div className="w-full bg-white/60 rounded-full h-2 overflow-hidden">
                        <div className={`${c.bar} h-full transition-all duration-500`} style={{ width: `${widthPct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <h2 className="font-semibold text-slate-800 text-base sm:text-lg">Sus tipologías dominantes</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {tipologiasParaDescribir.length === 3
                    ? 'Las tres categorías que más reflejan sus intereses vocacionales'
                    : `Categorías destacadas en su perfil (${tipologiasParaDescribir.length} tipologías por empate de puntajes)`}
                </p>
              </div>
              {tipologiasParaDescribir.map((r, i) => (
                <TarjetaTipoRIASEC
                  key={r.codigo}
                  codigo={r.codigo}
                  etiquetaPosicion={etiquetaPosicion(i, tipologiasParaDescribir)}
                  puntaje={r.puntaje}
                  total={r.total}
                />
              ))}
            </div>

            <details className="bg-slate-50 rounded-xl border border-slate-200">
              <summary className="cursor-pointer p-4 font-semibold text-slate-800 text-sm hover:bg-slate-100 transition-colors">
                📚 Ver descripción de las 6 categorías RIASEC
              </summary>
              <div className="p-4 pt-0 space-y-3">
                {Object.entries(RIASEC_INFO).map(([cod, info]) => (
                  <div key={cod} className="bg-white rounded-lg p-3 border border-slate-200">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xl">{info.icono}</span>
                      <span className="font-bold text-sm" style={{ color: info.hex }}>{cod} — {info.nombre}</span>
                      <span className="text-[10px] text-slate-500 italic">"{info.lema}"</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{info.descripcion}</p>
                  </div>
                ))}
              </div>
            </details>

            <div className="bg-gradient-to-br from-purple-50 via-pink-50 to-amber-50 border border-purple-200 rounded-2xl p-4 sm:p-6">
              <div className="text-center mb-4">
                <h2 className="font-serif font-bold text-xl text-slate-800">Reflexión: el Ikigai</h2>
                <p className="text-xs text-slate-600 mt-1">Una mirada complementaria al sentido vocacional</p>
              </div>
              <IkigaiSVG />
              <div className="mt-5 space-y-3 text-sm text-slate-700 leading-relaxed">
                <p>
                  El <strong>Ikigai</strong> (生き甲斐) es un concepto japonés que significa <em>"razón de ser"</em> o "aquello por lo que vale la pena levantarse cada mañana". Surge en la intersección de cuatro dimensiones:
                </p>
                <ul className="space-y-1.5 ml-3">
                  <li>💜 <strong>Lo que amo</strong> — aquello que me apasiona y disfruto.</li>
                  <li>💙 <strong>Lo que el mundo necesita</strong> — el aporte que puedo hacer a los demás.</li>
                  <li>🧡 <strong>Para lo que soy bueno</strong> — mis habilidades, talentos y fortalezas.</li>
                  <li>💚 <strong>Lo que pueden pagarme</strong> — lo que es viable como sustento económico.</li>
                </ul>
                <p>
                  Mientras el modelo RIASEC organiza sus <strong>intereses vocacionales</strong>, el Ikigai invita a integrar también su pasión, su talento y la viabilidad económica.
                </p>
                <p className="italic text-slate-600 text-xs border-l-2 border-purple-300 pl-3">
                  Llevemos a la próxima sesión una reflexión: ¿qué actividades dentro de su código Holland se acercarían más al centro de su Ikigai?
                </p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Notas adicionales (opcional)</label>
              <textarea
                value={patientInfo.notas}
                onChange={e => setPatientInfo({ ...patientInfo, notas: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                placeholder="Comentarios, dudas o reflexiones que desee compartir con su psicóloga..."
              />
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold text-blue-900 mb-2 text-sm flex items-center gap-2">
                📨 Cómo enviar sus resultados
              </h3>
              <ol className="text-sm text-blue-900 leading-relaxed space-y-1.5 ml-1 list-decimal list-inside">
                <li>Presione <strong>"Enviar a mi psicóloga"</strong> — se abrirá su correo con el mensaje listo.</li>
                <li>Si prefiere adjuntar el archivo completo, primero descárguelo con <strong>"Descargar archivo"</strong>.</li>
                <li>Revise el destinatario (<code className="bg-white px-1 rounded text-xs">dunnerpaola@gmail.com</code>) y envíe.</li>
              </ol>
            </div>

            <div className="space-y-2">
              <button onClick={enviarPorEmail} className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-semibold py-3 px-6 rounded-lg transition-colors shadow-sm flex items-center justify-center gap-2">
                ✉️ Enviar a mi psicóloga
              </button>
              <button onClick={exportResults} className="w-full bg-blue-700 hover:bg-blue-800 text-white font-medium py-3 px-6 rounded-lg transition-colors shadow-sm flex items-center justify-center gap-2">
                <Download className="w-4 h-4" />
                Descargar archivo (.txt)
              </button>
              <button onClick={copyToClipboard} className="w-full bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-medium py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2">
                <FileText className="w-4 h-4" />
                Copiar al portapapeles
              </button>
            </div>

            {saveStatus && <p className="text-center text-sm text-emerald-700 font-medium">{saveStatus}</p>}

            <div className="flex flex-col sm:flex-row gap-2 pt-4 border-t border-slate-100">
              <button onClick={() => setStage('questionnaire')} className="flex-1 px-4 py-2 text-sm border border-slate-300 text-slate-700 hover:bg-slate-50 rounded-lg transition-colors">
                Revisar respuestas
              </button>
              <button onClick={resetAll} className="flex-1 px-4 py-2 text-sm border border-rose-300 text-rose-700 hover:bg-rose-50 rounded-lg transition-colors flex items-center justify-center gap-2">
                <RotateCcw className="w-3 h-3" />
                Comenzar nuevo cuestionario
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ============ PANTALLA DEL CUESTIONARIO ============
  const startIdx = currentPage * ITEMS_PER_PAGE;
  const endIdx = Math.min(startIdx + ITEMS_PER_PAGE, occupations.length);
  const currentItems = occupations.slice(startIdx, endIdx);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="sticky top-0 bg-white border-b border-slate-200 shadow-sm z-10">
        <div className="max-w-2xl mx-auto p-4">
          <div className="flex items-center justify-between mb-2">
            <button onClick={() => setStage('welcome')} className="text-sm text-slate-600 hover:text-slate-900 flex items-center gap-1">
              <ChevronLeft className="w-4 h-4" />
              Inicio
            </button>
            <div className="text-sm text-slate-600">
              <span className="font-medium text-slate-900">{completedCount}</span> de {occupations.length} respondidas
            </div>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 h-full transition-all duration-300" style={{ width: `${progressPercent}%` }} />
          </div>
          <div className="flex justify-between items-center mt-2">
            <span className="text-xs text-slate-500">Sección {currentPage + 1} de {TOTAL_PAGES}</span>
            {saveStatus && <span className="text-xs text-emerald-600">{saveStatus}</span>}
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto p-4 sm:p-6">
        <div className="bg-white rounded-2xl shadow-sm p-4 sm:p-6 mb-4">
          <p className="text-sm text-slate-600 mb-4 italic">
            ¿Le interesa, agrada o atrae cada una de estas actividades u ocupaciones?
          </p>
          <div className="space-y-2">
            {currentItems.map((occupation, idx) => {
              const itemIndex = startIdx + idx;
              const response = responses[itemIndex];
              return (
                <div key={itemIndex} className={`p-3 rounded-lg border transition-colors ${response ? 'bg-slate-50 border-slate-200' : 'bg-white border-slate-200'}`}>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <span className="text-xs text-slate-400 font-mono">{itemIndex + 1}.</span>
                      <span className="ml-2 text-slate-800 text-sm sm:text-base">{occupation}</span>
                    </div>
                    <div className="flex gap-1.5 shrink-0">
                      <button
                        onClick={() => handleResponse(itemIndex, 'SI')}
                        className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all flex items-center gap-1 ${response === 'SI' ? 'bg-emerald-600 text-white shadow-sm' : 'bg-white border border-slate-300 text-slate-600 hover:bg-emerald-50 hover:border-emerald-400'}`}
                      >
                        <Check className="w-3 h-3" />
                        SÍ
                      </button>
                      <button
                        onClick={() => handleResponse(itemIndex, 'NO')}
                        className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all flex items-center gap-1 ${response === 'NO' ? 'bg-rose-600 text-white shadow-sm' : 'bg-white border border-slate-300 text-slate-600 hover:bg-rose-50 hover:border-rose-400'}`}
                      >
                        <X className="w-3 h-3" />
                        NO
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 bg-white rounded-2xl shadow-sm p-3 sm:p-4">
          <button
            onClick={() => { setCurrentPage(Math.max(0, currentPage - 1)); window.scrollTo(0, 0); }}
            disabled={currentPage === 0}
            className="px-4 py-2 rounded-lg text-sm font-medium border border-slate-300 text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1"
          >
            <ChevronLeft className="w-4 h-4" />
            Anterior
          </button>

          <div className="text-xs text-slate-500 text-center hidden sm:block">
            Ítems {startIdx + 1} – {endIdx}
          </div>

          {currentPage < TOTAL_PAGES - 1 ? (
            <button
              onClick={() => { setCurrentPage(currentPage + 1); window.scrollTo(0, 0); }}
              className="px-4 py-2 rounded-lg text-sm font-medium bg-blue-700 hover:bg-blue-800 text-white flex items-center gap-1"
            >
              Siguiente
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={() => { setStage('results'); window.scrollTo(0, 0); }}
              className="px-4 py-2 rounded-lg text-sm font-medium bg-emerald-700 hover:bg-emerald-800 text-white flex items-center gap-1"
            >
              Finalizar
              <Check className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="mt-4 bg-white rounded-2xl shadow-sm p-3 sm:p-4">
          <p className="text-xs text-slate-500 mb-2">Ir a sección:</p>
          <div className="grid grid-cols-8 gap-1.5">
            {Array.from({ length: TOTAL_PAGES }, (_, i) => {
              const sectionStart = i * ITEMS_PER_PAGE;
              const sectionEnd = Math.min(sectionStart + ITEMS_PER_PAGE, occupations.length);
              const sectionAnswered = Object.keys(responses).filter(k => {
                const idx = parseInt(k);
                return idx >= sectionStart && idx < sectionEnd;
              }).length;
              const isComplete = sectionAnswered === (sectionEnd - sectionStart);
              const isCurrent = i === currentPage;
              return (
                <button
                  key={i}
                  onClick={() => { setCurrentPage(i); window.scrollTo(0, 0); }}
                  className={`aspect-square rounded text-xs font-medium transition-colors ${
                    isCurrent ? 'bg-blue-700 text-white'
                    : isComplete ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                    : sectionAnswered > 0 ? 'bg-amber-50 text-amber-700 hover:bg-amber-100'
                    : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                  }`}
                  title={`Sección ${i + 1}: ${sectionAnswered}/${sectionEnd - sectionStart} respondidas`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
