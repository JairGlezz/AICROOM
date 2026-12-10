import React, { useState } from 'react';
import {
  BarChart3,
  Building2,
  MapPin,
  TrendingDown,
  AlertCircle,
  Layers,
  Eye,
  Compass,
  CheckCircle2,
  UserCheck,
  Briefcase,
  ArrowUpRight,
  Cpu,
} from 'lucide-react';
import {
  DIGITALIZATION_BY_AREA,
  RESIGNATION_REASONS,
  ICP_SEGMENTS,
  PRIORITY_HUBS,
  courseTitle,
} from '../data/aicroomData';
import { SlideReveal } from './SlideReveal';

type IcebergLayerId = 'surface' | 'motivos' | 'rasgos' | 'autoconcepto' | 'empatia';

const ICEBERG_LAYERS: Record<
  IcebergLayerId,
  {
    zone: string;
    title: string;
    description: string;
    bullets: string[];
    isSubmerged: boolean;
  }
> = {
  surface: {
    zone: 'Punta Visible · Lo observable en el día a día',
    title: 'Conocimientos técnicos y resultados operativos',
    description:
      'Es lo que se percibe a simple vista en la operación diaria: dominio técnico, cumplimiento de tareas y resultados individuales. Aunque es valioso, por sí solo no basta para dirigir equipos ni construir una cultura sólida.',
    bullets: [
      'Refleja lo que el líder domina en su especialidad operativa o técnica.',
      'Necesita complementarse con habilidades blandas para lograr resultados a través del equipo.',
    ],
    isSubmerged: false,
  },
  motivos: {
    zone: 'Base Sumergida · Desarrollo de Líderes AICROOM',
    title: 'Motivos e impulso de liderazgo',
    description:
      'Son las fuerzas internas que guían cómo decide y actúa un líder frente a los retos diarios. Trabajar esta dimensión transforma la urgencia operativa en liderazgo con propósito y visión compartida.',
    bullets: [
      'Fortalece el compromiso del líder con el crecimiento sostenible de su equipo.',
      'Ayuda a pasar del control individual al desarrollo de colaboradores autónomos.',
    ],
    isSubmerged: true,
  },
  rasgos: {
    zone: 'Base Sumergida · Desarrollo de Líderes AICROOM',
    title: 'Rasgos conductuales y pensamiento estratégico',
    description:
      'Son los patrones constantes de respuesta ante la presión, el cambio y la toma de decisiones. Desarrollarlos permite que cada líder aporte criterio, mejora continua e innovación práctica.',
    bullets: [
      'Impulsa la resolución creativa de problemas y la claridad en momentos exigentes.',
      `Se potencia con el módulo ${courseTitle('liderazgo_estrategico')}.`,
    ],
    isSubmerged: true,
  },
  autoconcepto: {
    zone: 'Base Sumergida · Desarrollo de Líderes AICROOM',
    title: 'Autoconcepto, seguridad y delegación efectiva',
    description:
      'Es la percepción que el líder tiene de su propio rol, sus valores y su forma de ejercer autoridad. Una base firme le permite comunicar con claridad y delegar con confianza sin perder visibilidad.',
    bullets: [
      'Libera tiempo clave al instalar acuerdos claros y seguimiento sin microgestión.',
      `Se fortalece con ${courseTitle('delegacion')} y ${courseTitle('comunicacion_asertiva')}.`,
    ],
    isSubmerged: true,
  },
  empatia: {
    zone: 'Base Sumergida · Desarrollo de Líderes AICROOM',
    title: 'Empatía, escucha activa y clima laboral',
    description:
      'Es la capacidad de comprender a cada integrante del equipo, escuchar con apertura y generar confianza psicológica. Es el pilar que más impacta en el bienestar y la permanencia del talento.',
    bullets: [
      'Reduce fricciones internas y previene el desgaste silencioso en las áreas.',
      `Se potencia con ${courseTitle('empatia')}, ${courseTitle('conoce_equipo')} y ${courseTitle('trabajo_equipo')}.`,
    ],
    isSubmerged: true,
  },
};

export const MarketAndIcebergSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'evidencia' | 'icp'>('evidencia');
  const [selectedSegmentIdx, setSelectedSegmentIdx] = useState(0);
  const [activeIcebergLayer, setActiveIcebergLayer] = useState<IcebergLayerId>('empatia');

  const activeLayer = ICEBERG_LAYERS[activeIcebergLayer];
  const activeSegment = ICP_SEGMENTS[selectedSegmentIdx];

  return (
    <section
      id="evidencia"
      className="relative overflow-x-clip border-b border-slate-100 bg-[#F8FAFC] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <SlideReveal transition="wipe-right">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0038FF]/15 bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0038FF] shadow-xs">
              <BarChart3 className="h-3.5 w-3.5" />
              Founder Thesis & Estudio ICP · México
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-[1.08] text-[#0F172A] sm:text-4xl lg:text-[2.75rem]">
              El costo silencioso de promover sin evaluar liderazgo
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-slate-600">
              Evidencia documentada (ASEM, PageGroup, ManpowerGroup, INEGI y consultoría de campo)
              sobre por qué las MiPyMEs pierden talento clave y dónde existe la mayor brecha
              tecnológica en Recursos Humanos.
            </p>
          </div>

          {/* Interactive Tab Switcher */}
          <div
            role="tablist"
            aria-label="Cambiar vista de investigación de mercado"
            className="inline-flex self-start rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'evidencia'}
              onClick={() => setActiveTab('evidencia')}
              className={`cursor-pointer rounded-xl px-4 py-2.5 text-xs font-bold transition-all sm:text-sm ${
                activeTab === 'evidencia'
                  ? 'bg-[#0038FF] text-white shadow-sm shadow-[#0038FF]/25'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              Evidencia y Dolores MiPyME
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'icp'}
              onClick={() => setActiveTab('icp')}
              className={`cursor-pointer rounded-xl px-4 py-2.5 text-xs font-bold transition-all sm:text-sm ${
                activeTab === 'icp'
                  ? 'bg-[#0038FF] text-white shadow-sm shadow-[#0038FF]/25'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              Perfil de Cliente Ideal (ICP)
            </button>
          </div>
        </div>
        </SlideReveal>

        {/* TAB 1: Asymmetric Executive Bento Architecture */}
        {activeTab === 'evidencia' ? (
          <SlideReveal transition="wipe-right" delayMs={100}>
          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            {/* BENTO 1 (Hero Cobalt Anchor): 43% Bad Leadership Resignation Driver */}
            <div className="sda-reveal-up flex flex-col justify-between rounded-3xl bg-[#0038FF] p-7 text-white shadow-xl shadow-[#0038FF]/15 sm:p-8 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-50">
                    Causa #1 de Renuncia · PageGroup
                  </span>
                  <TrendingDown className="h-5 w-5 text-blue-200" />
                </div>

                <div className="mt-6 flex items-baseline gap-3">
                  <span className="text-6xl font-extrabold tracking-tight sm:text-7xl">43%</span>
                  <span className="text-sm font-semibold leading-snug text-blue-100">
                    renuncia por mal liderazgo antes que por salario
                  </span>
                </div>

                <div className="mt-7 space-y-4">
                  {RESIGNATION_REASONS.map((item) => (
                    <div key={item.reason} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className={item.highlight ? 'font-bold text-white' : 'text-blue-100'}>
                          {item.reason}
                        </span>
                        <span className="font-extrabold">{item.percentage}%</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-white/15">
                        <div
                          className={`sda-bar-grow h-full rounded-full ${
                            item.highlight ? 'bg-white' : 'bg-blue-200/65'
                          }`}
                          style={{ width: `${(item.percentage / 50) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 border-t border-white/15 pt-6">
                <div className="rounded-2xl bg-white/10 p-3.5">
                  <p className="text-2xl font-extrabold">60%</p>
                  <p className="mt-1 text-[11px] leading-snug text-blue-100">
                    Gen X y Millennials consideraría renunciar por un mal líder.
                  </p>
                </div>
                <div className="rounded-2xl bg-white p-3.5 text-[#0F172A]">
                  <p className="text-2xl font-extrabold text-[#0038FF]">82%</p>
                  <p className="mt-1 text-[11px] leading-snug text-slate-600">
                    Desea hacer carrera en la misma empresa si ve desarrollo.
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT STACK (Col-span-7): Talent Shortage + Digitalization */}
            <div className="grid gap-6 lg:col-span-7">
              {/* BENTO 2 (Crisp White Full Width): 68% Talent Shortage */}
              <div className="sda-reveal-up flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-xs">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#0038FF]">
                      Escasez de Talento · PyMEs
                    </span>
                    <AlertCircle className="h-5 w-5 text-[#0038FF]" />
                  </div>
                  <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-5">
                    <p className="text-5xl font-extrabold tracking-tight text-[#0F172A]">
                      68%
                    </p>
                    <p className="text-sm leading-relaxed text-slate-600">
                      De las empresas de 10 a 249 empleados enfrenta dificultades para cubrir
                      vacantes con habilidades conductuales y liderazgo.
                    </p>
                  </div>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-[11px] font-semibold text-slate-500">
                  <span>ManpowerGroup México (67% nac.)</span>
                  <span className="text-[#0038FF]">TNE 41%</span>
                </div>
              </div>

              {/* BENTO 4: Digitalization Gap Animated Bar Panel */}
              <div className="sda-reveal-scale rounded-3xl border border-slate-200 bg-white p-7 shadow-xs">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0038FF]">
                      <Cpu className="h-3.5 w-3.5" />
                      Brecha de Digitalización en RRHH · ASEM & ASPEL (2026)
                    </span>
                    <h3 className="mt-1 text-xl font-extrabold text-[#0F172A]">
                      RRHH es el área menos digitalizada de la empresa mexicana
                    </h3>
                  </div>
                  <span className="rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#0038FF]">
                    67.7% busca digitalizarse
                  </span>
                </div>

                <div className="mt-6 space-y-3.5">
                  {DIGITALIZATION_BY_AREA.map((item) => (
                    <div key={item.area} className="grid grid-cols-12 items-center gap-3">
                      <span
                        className={`col-span-5 text-xs sm:col-span-4 ${
                          item.isHr
                            ? 'font-extrabold text-[#0038FF]'
                            : 'font-medium text-slate-600'
                        }`}
                      >
                        {item.area}
                      </span>
                      <div className="col-span-5 h-2.5 overflow-hidden rounded-full bg-[#F1F5F9] sm:col-span-6">
                        <div
                          className={`sda-bar-grow h-full rounded-full ${
                            item.isHr ? 'bg-[#0038FF]' : 'bg-slate-400/65'
                          }`}
                          style={{ width: `${item.percentage}%` }}
                        />
                      </div>
                      <span
                        className={`col-span-2 text-right text-xs ${
                          item.isHr
                            ? 'font-extrabold text-[#0038FF]'
                            : 'font-semibold text-slate-500'
                        }`}
                      >
                        {item.percentage}%
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#0038FF]/15 bg-[#EFF6FF]/60 px-4 py-3 text-xs text-slate-700">
                  <span>
                    <strong className="text-[#0F172A]">64.1%</strong> no usa ninguna herramienta de
                    talento; solo <strong className="text-[#0038FF]">2.5%</strong> usa perfilamiento
                    psicométrico y <strong className="text-[#0038FF]">2.2%</strong> evaluación de
                    desempeño.
                  </span>
                </div>
              </div>
            </div>
          </div>
          </SlideReveal>
        ) : (
          /* TAB 2: Interactive ICP Explorer & Market Telemetry */
          <div className="mt-12 space-y-6">
            {/* Interactive Segment Selector + Telemetry */}
            <div className="grid gap-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#0038FF]">
                  <UserCheck className="h-3.5 w-3.5" />
                  Tomadores de Decisión B2B
                </span>
                <h3 className="mt-3 text-2xl font-extrabold text-[#0F172A]">
                  Universo de 5.45 millones de MiPyMEs en México
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Enfoque comercial directo hacia dueños, fundadores y directores generales,
                  acompañados internamente por responsables de Recursos Humanos.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {[
                    'Dueño / Fundador',
                    'Director General',
                    'Presidente / Socio',
                    'Director de RRHH',
                  ].map((role) => (
                    <span
                      key={role}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-xs font-bold text-[#0F172A]"
                    >
                      <Briefcase className="h-3.5 w-3.5 text-[#0038FF]" />
                      {role}
                    </span>
                  ))}
                </div>

                {/* Clickable Segment Switcher */}
                <div className="mt-6 space-y-2.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Explora por segmento INEGI / SE
                  </p>
                  {ICP_SEGMENTS.map((seg, idx) => {
                    const selected = idx === selectedSegmentIdx;
                    return (
                      <button
                        key={seg.tier}
                        type="button"
                        onClick={() => setSelectedSegmentIdx(idx)}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-2xl border p-4 text-left transition-all ${
                          selected
                            ? 'border-[#0038FF] bg-[#EFF6FF]/75 shadow-xs'
                            : 'border-slate-200 bg-white hover:bg-[#F8FAFC]'
                        }`}
                      >
                        <div>
                          <p className="text-sm font-extrabold text-[#0F172A]">{seg.tier}</p>
                          <p className="text-xs text-slate-500">{seg.employees}</p>
                        </div>
                        <span
                          className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                            selected ? 'bg-[#0038FF] text-white' : 'bg-[#F1F5F9] text-slate-600'
                          }`}
                        >
                          {seg.priority}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dynamic Segment Detail Canvas */}
              <div className="flex flex-col justify-between rounded-2xl bg-[#0F172A] p-6 text-white sm:p-8 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#0038FF] px-3 py-1 text-xs font-bold">
                      {activeSegment.priority}
                    </span>
                    <span className="text-xs font-semibold text-blue-300">
                      Censos Económicos 2024 · Secretaría de Economía
                    </span>
                  </div>
                  <h4 className="mt-4 text-3xl font-extrabold">{activeSegment.tier}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {activeSegment.fitNote}
                  </p>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-blue-300">
                        Rango de Ventas Anuales
                      </p>
                      <p className="mt-1.5 text-lg font-extrabold text-white">
                        {activeSegment.annualRevenue}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-blue-300">
                        Unidades en México
                      </p>
                      <p className="mt-1.5 text-lg font-extrabold text-white">
                        {activeSegment.units}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 sm:col-span-2">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-blue-300">
                        Madurez de Adopción Digital
                      </p>
                      <p className="mt-1.5 text-base font-bold text-white">
                        {activeSegment.digitalAdoption}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5 text-xs text-slate-300">
                  <span>Sectores clave: Manufactura (31–33), Servicios Prof. (54), Comercio (43)</span>
                  <ArrowUpRight className="h-4 w-4 text-blue-300" />
                </div>
              </div>
            </div>

            {/* Priority Geographic Hubs + SCIAN Sectors */}
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 lg:col-span-7">
                <h3 className="flex items-center gap-2 text-lg font-extrabold text-[#0F172A]">
                  <MapPin className="h-5 w-5 text-[#0038FF]" />
                  Hubs geográficos prioritarios (DENUE / SCIAN 551)
                </h3>
                <div className="mt-4 divide-y divide-slate-100">
                  {PRIORITY_HUBS.map((hub) => (
                    <div
                      key={hub.state}
                      className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-center"
                    >
                      <div>
                        <p className="text-sm font-bold text-[#0F172A]">{hub.state}</p>
                        <p className="text-xs text-slate-600">{hub.metric}</p>
                      </div>
                      <span className="inline-flex self-start rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#0038FF] sm:self-center">
                        {hub.share}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-6 lg:col-span-5">
                <h3 className="flex items-center gap-2 text-lg font-extrabold text-[#0F172A]">
                  <Building2 className="h-5 w-5 text-[#0038FF]" />
                  Sectores SCIAN prioritarios
                </h3>
                <div className="mt-4 space-y-3">
                  {[
                    { code: '31–33', name: 'Industrias Manufactureras', note: 'Mandos medios en planta y estructura formal.' },
                    { code: '54', name: 'Servicios Profesionales y Técnicos', note: 'Alta afinidad SaaS/IA y capital humano intensivo.' },
                    { code: '43 / 48–49', name: 'Comercio al por Mayor y Logística', note: 'Alta coordinación operativa y supervisión diaria.' },
                    { code: '62 / 72', name: 'Salud y Hospitalidad', note: 'Alta sensibilidad de servicio y control de rotación.' },
                  ].map((s) => (
                    <div key={s.code} className="rounded-2xl border border-slate-100 bg-[#F8FAFC] p-3.5">
                      <div className="flex items-center gap-2">
                        <span className="rounded-md bg-[#0038FF] px-2 py-0.5 text-[10px] font-bold text-white">
                          SCIAN {s.code}
                        </span>
                        <span className="text-sm font-bold text-[#0F172A]">{s.name}</span>
                      </div>
                      <p className="mt-1 text-xs text-slate-600">{s.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SCROLL-INTERACTIVE PARALLAX ICEBERG MODEL */}
        <SlideReveal transition="split-vertical">
        <div className="parallax-scene mt-16 overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-xl shadow-slate-900/[0.04]">
          <div className="grid items-stretch lg:grid-cols-12">
            {/* Left Canvas: Multi-Layer Parallax Architectural Iceberg */}
            <div className="relative overflow-hidden bg-gradient-to-b from-white via-[#F8FAFC] to-[#EFF6FF] p-6 sm:p-8 lg:col-span-6 lg:border-r lg:border-slate-200/80">
              <div className="relative z-10 flex items-center justify-between">
                <span className="rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0038FF] ring-1 ring-[#0038FF]/15">
                  McClelland · Spencer & Spencer (1993)
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  Selecciona un nodo del iceberg
                </span>
              </div>

              <div className="relative mt-5">
                <svg
                  viewBox="0 0 520 420"
                  className="h-auto w-full"
                  role="img"
                  aria-label="Modelo interactivo del Iceberg de Competencias con capa superficial y base sumergida"
                >
                  {/* Surface sky */}
                  <rect x="0" y="0" width="520" height="145" fill="#FFFFFF" rx="16" />
                  {/* Deep water gradient */}
                  <defs>
                    <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#EFF6FF" />
                      <stop offset="100%" stopColor="#DBEAFE" />
                    </linearGradient>
                    <linearGradient id="iceDeep" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#0038FF" />
                      <stop offset="100%" stopColor="#1D4ED8" />
                    </linearGradient>
                  </defs>
                  <rect x="0" y="145" width="520" height="275" fill="url(#waterGrad)" rx="16" />

                  {/* Waterline animated dashed wave */}
                  <line
                    x1="12"
                    y1="145"
                    x2="508"
                    y2="145"
                    stroke="#0038FF"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                  />

                  {/* Visible Tip (Clickable) */}
                  <g
                    onClick={() => setActiveIcebergLayer('surface')}
                    className="cursor-pointer transition-all"
                  >
                    <polygon
                      points="260,24 334,145 186,145"
                      fill={activeIcebergLayer === 'surface' ? '#DBEAFE' : '#E2E8F0'}
                      stroke={activeIcebergLayer === 'surface' ? '#0038FF' : '#94A3B8'}
                      strokeWidth="2.5"
                    />
                    <polygon points="260,24 282,145 186,145" fill="rgba(255,255,255,0.52)" />
                    <text
                      x="260"
                      y="98"
                      textAnchor="middle"
                      fill="#0F172A"
                      fontSize="12"
                      fontWeight="800"
                    >
                      PUNTA VISIBLE
                    </text>
                    <text
                      x="260"
                      y="118"
                      textAnchor="middle"
                      fill="#475569"
                      fontSize="10.5"
                      fontWeight="600"
                    >
                      Desempeño técnico
                    </text>
                  </g>

                  {/* Submerged Massive Base */}
                  <g>
                    <polygon
                      points="186,145 334,145 432,262 362,388 158,388 88,262"
                      fill="url(#iceDeep)"
                      opacity={activeIcebergLayer === 'surface' ? 0.8 : 1}
                    />
                    <polygon
                      points="186,145 262,145 236,388 158,388 88,262"
                      fill="rgba(255,255,255,0.09)"
                    />
                    <text
                      x="260"
                      y="184"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="10.5"
                      fontWeight="800"
                      letterSpacing="0.06em"
                    >
                      BASE SUMERGIDA · AICROOM
                    </text>

                    {/* 4 Interactive Clickable Depth Nodes */}
                    {[
                      { id: 'motivos' as const, x: 192, y: 238, label: 'Motivos' },
                      { id: 'rasgos' as const, x: 328, y: 238, label: 'Rasgos' },
                      { id: 'autoconcepto' as const, x: 202, y: 310, label: 'Autoconcepto' },
                      { id: 'empatia' as const, x: 320, y: 310, label: 'Empatía' },
                    ].map((node) => {
                      const isSel = activeIcebergLayer === node.id;
                      return (
                        <g
                          key={node.id}
                          onClick={() => setActiveIcebergLayer(node.id)}
                          className="cursor-pointer"
                        >
                          <rect
                            x={node.x - 54}
                            y={node.y - 18}
                            width="108"
                            height="36"
                            rx="18"
                            fill={isSel ? '#FFFFFF' : 'rgba(255,255,255,0.16)'}
                            stroke={isSel ? '#FFFFFF' : 'rgba(255,255,255,0.45)'}
                            strokeWidth="1.5"
                          />
                          <text
                            x={node.x}
                            y={node.y + 4}
                            textAnchor="middle"
                            fill={isSel ? '#0038FF' : '#FFFFFF'}
                            fontSize="11"
                            fontWeight="800"
                          >
                            {node.label}
                          </text>
                        </g>
                      );
                    })}

                    <text
                      x="260"
                      y="364"
                      textAnchor="middle"
                      fill="#DBEAFE"
                      fontSize="10"
                      fontWeight="600"
                    >
                      Base psicológica que sostiene la retención
                    </text>
                  </g>

                  <text x="16" y="135" fill="#64748B" fontSize="9.5" fontWeight="800">
                    LO OBSERVABLE (20%)
                  </text>
                  <text x="16" y="164" fill="#0038FF" fontSize="9.5" fontWeight="800">
                    HABILIDADES BLANDAS (80%)
                  </text>
                </svg>
              </div>
            </div>

            {/* Right Inspector Panel */}
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-6 lg:p-10">
              <div>
                <h3 className="text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                  Modelo del Iceberg de Competencias
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  Lo que ves en el desempeño diario es solo la punta visible. La base sumergida
                  determina si un líder retiene talento o provoca renuncias silenciosas.
                </p>

                {/* Quick Layer Pills */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {(
                    [
                      { id: 'surface', label: 'Punta Visible', icon: Eye },
                      { id: 'motivos', label: 'Motivos', icon: Layers },
                      { id: 'rasgos', label: 'Rasgos', icon: Compass },
                      { id: 'autoconcepto', label: 'Autoconcepto', icon: UserCheck },
                      { id: 'empatia', label: 'Empatía', icon: CheckCircle2 },
                    ] as const
                  ).map((item) => {
                    const Icon = item.icon;
                    const active = activeIcebergLayer === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveIcebergLayer(item.id)}
                        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition-all ${
                          active
                            ? 'border-[#0038FF] bg-[#0038FF] text-white shadow-sm shadow-[#0038FF]/20'
                            : 'border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-[#0038FF]/30 hover:bg-[#EFF6FF] hover:text-[#0038FF]'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {item.label}
                      </button>
                    );
                  })}
                </div>
                {/* Selected Iceberg Layer Copy (Focused on Leader Training & Development) */}
                <div
                  className={`mt-6 rounded-2xl border p-5 transition-all sm:p-6 ${
                    activeLayer.isSubmerged
                      ? 'border-[#0038FF]/20 bg-[#EFF6FF]/65'
                      : 'border-slate-200 bg-[#F8FAFC]'
                  }`}
                >
                  <p
                    className={`text-[11px] font-extrabold uppercase tracking-wider ${
                      activeLayer.isSubmerged ? 'text-[#0038FF]' : 'text-slate-500'
                    }`}
                  >
                    {activeLayer.zone}
                  </p>
                  <h4 className="mt-1.5 text-lg font-extrabold text-[#0F172A] sm:text-xl">
                    {activeLayer.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                    {activeLayer.description}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-slate-200/70 pt-3.5">
                    {activeLayer.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2 text-xs font-semibold text-[#0F172A]"
                      >
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            activeLayer.isSubmerged ? 'text-[#0038FF]' : 'text-slate-400'
                          }`}
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5 text-xs text-slate-500">
                <span>Pon a prueba este modelo con el diagnóstico interactivo debajo</span>
                <a
                  href="#diagnostico"
                  className="inline-flex items-center gap-1 font-bold text-[#0038FF] hover:text-[#1D4ED8]"
                >
                  Ir al simulador IA
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
        </SlideReveal>
      </div>
    </section>
  );
};
