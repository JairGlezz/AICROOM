import React, { useId, useRef, useState } from 'react';
import {
  Award,
  ShieldCheck,
  Lock,
  Scale,
  HeartHandshake,
  Globe,
  Mail,
  Share2,
  CheckCircle2,
  AlertCircle,
  Send,
  Loader2,
  Info,
} from 'lucide-react';
import { INSTITUTIONAL_ALLIES } from '../data/aicroomData';
import { SlideReveal } from './SlideReveal';
import { AicroomBot } from './AicroomBot';
import cetiemLogo from '../assets/logos/cetiem.png';
import santanderLogo from '../assets/logos/santander.png';
import posibleLogo from '../assets/logos/posible.png';
import bertnegociosLogo from '../assets/logos/bertnegocios.png';

const ALLY_LOGOS: Record<
  (typeof INSTITUTIONAL_ALLIES)[number]['id'],
  { src: string; alt: string; imgClass: string }
> = {
  cetiem: {
    src: cetiemLogo,
    alt: 'Logotipo de CETIEM S.C.',
    imgClass: 'max-h-11 max-w-[165px]',
  },
  santander: {
    src: santanderLogo,
    alt: 'Logotipo de Santander X',
    imgClass: 'max-h-11 max-w-[175px]',
  },
  posible: {
    src: posibleLogo,
    alt: 'Logotipo de POSIBLE Fundación Televisa',
    imgClass: 'max-h-10 max-w-[210px]',
  },
  bertnegocios: {
    src: bertnegociosLogo,
    alt: 'Logotipo de BertNegocios',
    imgClass: 'h-12 w-12',
  },
};

const PILOT_EMAIL_RECIPIENT = 'geovaniromero2025@gmail.com';
const PILOT_FORM_ENDPOINT =
  import.meta.env.VITE_PILOT_FORM_ENDPOINT ||
  `https://formsubmit.co/ajax/${PILOT_EMAIL_RECIPIENT}`;

export const TrustPrivacyContactSection: React.FC = () => {
  const formId = useId();
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'submitting' | 'sent' | 'needs_activation' | 'error'
  >('idle');
  const [submitError, setSubmitError] = useState('');
  const [invalidFields, setInvalidFields] = useState<Record<string, boolean>>({});
  const [liveAnnouncement, setLiveAnnouncement] = useState('');
  const formRef = useRef<HTMLFormElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    role: 'Dueño / Director General',
    companySize: '11 a 50 colaboradores (Pequeña)',
    email: '',
    goal: '',
  });

  const syncFieldAria = (
    el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement,
    announce: boolean,
  ) => {
    const fieldName = el.name;
    const isInvalid = !el.validity.valid;

    setInvalidFields((prev) => ({ ...prev, [fieldName]: isInvalid }));

    if (isInvalid) {
      el.classList.add('user-invalid-fallback');
      el.classList.remove('user-valid-fallback');
      if (announce) {
        const msg = el.dataset.errorText || 'Revisa este campo antes de continuar.';
        window.setTimeout(() => setLiveAnnouncement(msg), 300);
      }
    } else {
      el.classList.remove('user-invalid-fallback');
      el.classList.add('user-valid-fallback');
      setLiveAnnouncement('');
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = formRef.current;
    if (!form) return;

    const controls = Array.from(
      form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
        'input[required], select[required], textarea[required]',
      ),
    );

    let firstInvalid: HTMLElement | null = null;
    controls.forEach((control) => {
      syncFieldAria(control, false);
      if (!control.validity.valid && !firstInvalid) {
        firstInvalid = control;
      }
    });

    if (firstInvalid) {
      (firstInvalid as HTMLElement).focus();
      setLiveAnnouncement('Hay campos requeridos pendientes o con formato inválido.');
      return;
    }

    setSubmitStatus('submitting');
    setSubmitError('');
    setLiveAnnouncement('Enviando solicitud de piloto...');

    try {
      const response = await fetch(PILOT_FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          Nombre: formData.name.trim(),
          Empresa: formData.company.trim(),
          Cargo: formData.role,
          'Tamaño de empresa': formData.companySize,
          'Correo de contacto': formData.email.trim(),
          'Reto u objetivo': formData.goal.trim() || 'Evaluación y capacitación de líderes con IA',
          Origen: 'Plataforma Web AICROOM',
          _subject: `Nueva solicitud de Piloto AICROOM — ${formData.company.trim()}`,
          _replyto: formData.email.trim(),
          _template: 'table',
          _captcha: 'false',
          _honey: '',
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        success?: boolean | string;
        message?: string;
      };

      const isSuccess =
        response.ok && (data.success === true || data.success === 'true');
      const needsActivation =
        typeof data.message === 'string' &&
        /activat/i.test(data.message);

      if (isSuccess) {
        setSubmitStatus('sent');
        setLiveAnnouncement(
          `Solicitud enviada correctamente al correo ${PILOT_EMAIL_RECIPIENT}.`,
        );
      } else if (needsActivation) {
        setSubmitStatus('needs_activation');
        setLiveAnnouncement(
          `Se envió un correo de activación única a ${PILOT_EMAIL_RECIPIENT}.`,
        );
      } else {
        throw new Error(
          data.message || 'No fue posible completar el envío en este momento.',
        );
      }
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Error de conexión al intentar enviar el correo.';
      setSubmitStatus('error');
      setSubmitError(message);
      setLiveAnnouncement(`Error al enviar la solicitud: ${message}`);
    }
  };

  const handleResetForm = () => {
    setSubmitStatus('idle');
    setSubmitError('');
    setInvalidFields({});
    setFormData({
      name: '',
      company: '',
      role: 'Dueño / Director General',
      companySize: '11 a 50 colaboradores (Pequeña)',
      email: '',
      goal: '',
    });
  };

  return (
    <section
      id="respaldo-contacto"
      className="overflow-x-clip bg-[#F8FAFC] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Institutional Backing & Trajectory */}
        <SlideReveal transition="diagonal-glide">
        <div>
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0038FF]/15 bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0038FF] shadow-xs">
              <Award className="h-3.5 w-3.5" />
              Respaldo Institucional y Trayectoria
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-[1.08] text-[#0F172A] sm:text-4xl lg:text-[2.75rem]">
              Rigor metodológico respaldado por el ecosistema emprendedor
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-slate-600">
              AICROOM ha sido seleccionado y acompañado por programas nacionales e internacionales
              de innovación, impacto sostenible y aceleración tecnológica.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {INSTITUTIONAL_ALLIES.map((ally) => {
              const logo = ALLY_LOGOS[ally.id];
              return (
                <div
                  key={ally.id}
                  className="group flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:-translate-y-1 hover:border-[#0038FF]/35 hover:shadow-lg hover:shadow-slate-900/[0.05]"
                >
                  <div>
                    {/* Adapted Partner Logo Stage */}
                    <div className="flex h-20 items-center justify-center rounded-2xl border border-slate-100 bg-[#F8FAFC] px-4 transition-colors group-hover:border-[#0038FF]/15 group-hover:bg-[#EFF6FF]/45">
                      <img
                        src={logo.src}
                        alt={logo.alt}
                        loading="lazy"
                        className={`object-contain transition-transform duration-300 group-hover:scale-[1.04] ${logo.imgClass}`}
                      />
                    </div>

                    <span className="mt-4 inline-block rounded-lg bg-[#EFF6FF] px-2.5 py-1 text-[11px] font-bold text-[#0038FF]">
                      {ally.year}
                    </span>
                    <h3 className="mt-3 text-lg font-extrabold text-[#0F172A] transition-colors group-hover:text-[#0038FF]">
                      {ally.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">{ally.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        </SlideReveal>

        {/* Privacy & Ethical AI Block (LFPDPPP) */}
        <SlideReveal transition="split-vertical">
        <div className="mt-14 rounded-[32px] border border-slate-200 bg-white p-7 shadow-sm sm:p-9 lg:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#EFF6FF] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0038FF]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Privacidad, Ética y Cumplimiento LFPDPPP
              </span>
              <h3 className="mt-4 text-2xl font-extrabold leading-tight text-[#0F172A] sm:text-3xl">
                IA creada para desarrollar personas, nunca para excluir talento
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Operamos bajo cultura estricta de protección de datos desde el primer contacto
                comercial conforme a la{' '}
                <strong className="text-[#0F172A]">
                  Ley Federal de Protección de Datos Personales en Posesión de los Particulares
                  (LFPDPPP)
                </strong>
                .
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
              <div className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-5 transition-colors hover:border-[#0038FF]/30 hover:bg-[#EFF6FF]/40">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0038FF] shadow-xs">
                  <Scale className="h-5 w-5" />
                </div>
                <h4 className="mt-4 text-sm font-extrabold text-[#0F172A]">Marco Legal LFPDPPP</h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Aviso de privacidad activo, consentimiento informado y ejercicio garantizado de
                  derechos ARCO.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-5 transition-colors hover:border-[#0038FF]/30 hover:bg-[#EFF6FF]/40">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0038FF] shadow-xs">
                  <Lock className="h-5 w-5" />
                </div>
                <h4 className="mt-4 text-sm font-extrabold text-[#0F172A]">Confidencialidad</h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Acceso segmentado por rol. Los resultados pertenecen exclusivamente a tu empresa y
                  no se comercializan.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-5 transition-colors hover:border-[#0038FF]/30 hover:bg-[#EFF6FF]/40">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0038FF] shadow-xs">
                  <HeartHandshake className="h-5 w-5" />
                </div>
                <h4 className="mt-4 text-sm font-extrabold text-[#0F172A]">IA Formativa Ética</h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Nunca un filtro punitivo: diagnostica brechas únicamente para activar capacitación
                  y crecimiento humano.
                </p>
              </div>
            </div>
          </div>
        </div>
        </SlideReveal>

        {/* Pilot Scheduling & Direct Contact */}
        <SlideReveal transition="zoom-uncover">
        <div id="contacto" className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Contact & Pilot Info Card */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[32px] bg-[#0038FF] p-7 text-white shadow-xl shadow-[#0038FF]/20 sm:p-9 lg:col-span-5">
            <div>
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex items-center rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                  Programa Piloto B2B · MiPyMEs
                </span>
                <AicroomBot
                  size={66}
                  variant="on-blue"
                  mood="happy"
                  label="Asistente IA AICROOM"
                />
              </div>
              <h3 className="mt-3 text-2xl font-extrabold leading-tight sm:text-3xl">
                Lleva la FÁBRICA DE TALENTO a tu organización
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-blue-100">
                Agenda una sesión ejecutiva con nuestro equipo para diagnosticar a tus líderes clave
                y medir el impacto real en desempeño y retención.
              </p>

              <div className="mt-7 space-y-3.5 border-t border-white/15 pt-6">
                <a
                  href="https://www.aicroom.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl bg-white/10 p-3.5 transition-colors hover:bg-white/20"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0038FF]">
                    <Globe className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-blue-200">
                      Sitio Web Oficial
                    </p>
                    <p className="text-sm font-extrabold text-white">www.aicroom.com</p>
                  </div>
                </a>

                <a
                  href="mailto:geovaniromero2025@gmail.com"
                  className="flex items-center gap-3.5 rounded-2xl bg-white/10 p-3.5 transition-colors hover:bg-white/20"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0038FF]">
                    <Mail className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-blue-200">
                      Correo Directo
                    </p>
                    <p className="break-all text-sm font-extrabold text-white">
                      geovaniromero2025@gmail.com
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 rounded-2xl bg-white/10 p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0038FF]">
                    <Share2 className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-blue-200">
                      Redes Sociales
                    </p>
                    <p className="text-sm font-extrabold text-white">IA RRHH · AICROOM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl bg-white/10 p-4 text-xs leading-relaxed text-blue-50">
              <strong>Modalidad de escalamiento:</strong> Inicia con el piloto híbrido ($4,500 MXN)
              y escala a planes mensuales adaptados al tamaño de tu empresa con 3 meses de prueba a
              bajo costo y facturación empresarial.
            </div>
          </div>

          {/* Interactive Pilot Form */}
          <div className="rounded-[32px] border border-slate-200 bg-white p-7 shadow-sm sm:p-9 lg:col-span-7">
            <div aria-live="polite" className="visually-hidden">
              {liveAnnouncement}
            </div>

            {submitStatus === 'sent' ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#0038FF]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="mt-5 text-2xl font-extrabold text-[#0F172A]">
                  Solicitud enviada por correo
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                  Gracias, <strong>{formData.name}</strong>. Los datos de{' '}
                  <strong>{formData.company}</strong> fueron enviados a{' '}
                  <strong>{PILOT_EMAIL_RECIPIENT}</strong> y nuestro equipo te responderá en{' '}
                  <strong>{formData.email}</strong>.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="cursor-pointer rounded-xl bg-[#0038FF] px-5 py-3 text-sm font-bold text-white hover:bg-[#1D4ED8]"
                  >
                    Registrar otra empresa
                  </button>
                </div>
              </div>
            ) : submitStatus === 'needs_activation' ? (
              <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#0038FF]">
                  <Info className="h-8 w-8" />
                </div>
                <h3 className="mt-5 text-2xl font-extrabold text-[#0F172A]">
                  Activación única requerida en el correo
                </h3>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-600">
                  Como es el primer envío desde esta dirección, el servicio envió un correo de
                  confirmación a <strong>{PILOT_EMAIL_RECIPIENT}</strong>. Solo pide al dueño del
                  correo que abra ese mensaje (revisar también Spam) y haga clic en{' '}
                  <strong>“Activate Form”</strong> una sola vez. A partir de ese momento, todas las
                  solicitudes llegarán automáticamente.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSubmitStatus('idle')}
                    className="cursor-pointer rounded-xl bg-[#0038FF] px-5 py-3 text-sm font-bold text-white hover:bg-[#1D4ED8]"
                  >
                    Reenviar solicitud tras activar
                  </button>
                  <a
                    href={`mailto:${PILOT_EMAIL_RECIPIENT}?subject=${encodeURIComponent(
                      `Solicitud Piloto AICROOM - ${formData.company}`,
                    )}&body=${encodeURIComponent(
                      `Hola equipo AICROOM,\n\nSoy ${formData.name} (${formData.role}) en ${formData.company} (${formData.companySize}).\nCorreo de contacto: ${formData.email}\nObjetivo principal: ${formData.goal || 'Evaluación y capacitación de líderes con IA'}.`,
                    )}`}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
                  >
                    <Mail className="h-4 w-4" />
                    Abrir en app de correo
                  </a>
                </div>
              </div>
            ) : (
              <div>
                <h3 className="text-2xl font-extrabold text-[#0F172A]">
                  Agenda tu piloto empresarial AICROOM
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Completa tus datos para recibir la propuesta de intervención piloto y demostración
                  guiada para dirección.
                </p>

                <form ref={formRef} onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor={`${formId}-name`}
                        className="block text-xs font-bold text-[#0F172A]"
                      >
                        Nombre completo *
                      </label>
                      <span
                        id={`${formId}-name-hint`}
                        className="mt-0.5 block text-[11px] text-slate-500"
                      >
                        Persona de contacto o tomador de decisión
                      </span>
                      <input
                        id={`${formId}-name`}
                        name="name"
                        type="text"
                        required
                        minLength={3}
                        autoComplete="name"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (invalidFields.name) syncFieldAria(e.target, false);
                        }}
                        onBlur={(e) => syncFieldAria(e.target, true)}
                        aria-invalid={invalidFields.name ? 'true' : 'false'}
                        aria-describedby={
                          invalidFields.name
                            ? `${formId}-name-hint ${formId}-name-error`
                            : `${formId}-name-hint`
                        }
                        data-error-text="Error: Ingresa tu nombre completo (mínimo 3 caracteres)."
                        placeholder="Ej. Alejandra Morales"
                        className="mwg-input mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-3 text-sm text-[#0F172A] transition-colors focus:border-[#0038FF] focus:bg-white focus:outline-none"
                      />
                      <div
                        id={`${formId}-name-error`}
                        className="mwg-error-msg mt-1.5 items-center gap-1.5 text-xs font-medium text-red-600"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Error: Ingresa tu nombre completo (mínimo 3 caracteres).</span>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor={`${formId}-company`}
                        className="block text-xs font-bold text-[#0F172A]"
                      >
                        Empresa *
                      </label>
                      <span
                        id={`${formId}-company-hint`}
                        className="mt-0.5 block text-[11px] text-slate-500"
                      >
                        Razón social o nombre comercial
                      </span>
                      <input
                        id={`${formId}-company`}
                        name="company"
                        type="text"
                        required
                        minLength={2}
                        autoComplete="organization"
                        value={formData.company}
                        onChange={(e) => {
                          setFormData({ ...formData, company: e.target.value });
                          if (invalidFields.company) syncFieldAria(e.target, false);
                        }}
                        onBlur={(e) => syncFieldAria(e.target, true)}
                        aria-invalid={invalidFields.company ? 'true' : 'false'}
                        aria-describedby={
                          invalidFields.company
                            ? `${formId}-company-hint ${formId}-company-error`
                            : `${formId}-company-hint`
                        }
                        data-error-text="Error: Indica el nombre de tu empresa."
                        placeholder="Ej. Grupo Industrial del Centro"
                        className="mwg-input mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-3 text-sm text-[#0F172A] transition-colors focus:border-[#0038FF] focus:bg-white focus:outline-none"
                      />
                      <div
                        id={`${formId}-company-error`}
                        className="mwg-error-msg mt-1.5 items-center gap-1.5 text-xs font-medium text-red-600"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Error: Indica el nombre de tu empresa.</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor={`${formId}-role`}
                        className="block text-xs font-bold text-[#0F172A]"
                      >
                        Tu cargo
                      </label>
                      <select
                        id={`${formId}-role`}
                        name="role"
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-3 text-sm text-[#0F172A] focus:border-[#0038FF] focus:bg-white focus:outline-none"
                      >
                        <option>Dueño / Director General</option>
                        <option>Director / Responsable de RRHH</option>
                        <option>Gerente Operativo / Administrativo</option>
                        <option>Otro líder de área</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor={`${formId}-size`}
                        className="block text-xs font-bold text-[#0F172A]"
                      >
                        Tamaño de la empresa
                      </label>
                      <select
                        id={`${formId}-size`}
                        name="companySize"
                        value={formData.companySize}
                        onChange={(e) => setFormData({ ...formData, companySize: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-3 text-sm text-[#0F172A] focus:border-[#0038FF] focus:bg-white focus:outline-none"
                      >
                        <option>1 a 10 colaboradores (Micro)</option>
                        <option>11 a 50 colaboradores (Pequeña)</option>
                        <option>51 a 250 colaboradores (Mediana)</option>
                        <option>Más de 250 colaboradores</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor={`${formId}-email`}
                      className="block text-xs font-bold text-[#0F172A]"
                    >
                      Correo electrónico corporativo o de contacto *
                    </label>
                    <span
                      id={`${formId}-email-hint`}
                      className="mt-0.5 block text-[11px] text-slate-500"
                    >
                      Formato: nombre@empresa.com
                    </span>
                    <input
                      id={`${formId}-email`}
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (invalidFields.email) syncFieldAria(e.target, false);
                      }}
                      onBlur={(e) => syncFieldAria(e.target, true)}
                      aria-invalid={invalidFields.email ? 'true' : 'false'}
                      aria-describedby={
                        invalidFields.email
                          ? `${formId}-email-hint ${formId}-email-error`
                          : `${formId}-email-hint`
                      }
                      data-error-text="Error: Ingresa un correo válido en el formato nombre@empresa.com."
                      placeholder="direccion@tuempresa.com"
                      className="mwg-input mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-3 text-sm text-[#0F172A] transition-colors focus:border-[#0038FF] focus:bg-white focus:outline-none"
                    />
                    <div
                      id={`${formId}-email-error`}
                      className="mwg-error-msg mt-1.5 items-center gap-1.5 text-xs font-medium text-red-600"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Error: Ingresa un correo válido en el formato nombre@empresa.com.</span>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor={`${formId}-goal`}
                      className="block text-xs font-bold text-[#0F172A]"
                    >
                      ¿Qué reto de liderazgo o rotación deseas atender? (Opcional)
                    </label>
                    <textarea
                      id={`${formId}-goal`}
                      name="goal"
                      rows={3}
                      value={formData.goal}
                      onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                      placeholder="Ej. Fortalecer a 4 supervisores promovidos internamente y reducir rotación operativa..."
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-3 text-sm text-[#0F172A] focus:border-[#0038FF] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {submitStatus === 'error' && (
                    <div
                      role="alert"
                      className="flex flex-col gap-2 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-700 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-start gap-2">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>
                          <strong>No se pudo enviar automáticamente:</strong> {submitError}
                        </span>
                      </div>
                      <a
                        href={`mailto:${PILOT_EMAIL_RECIPIENT}?subject=${encodeURIComponent(
                          `Solicitud Piloto AICROOM - ${formData.company}`,
                        )}&body=${encodeURIComponent(
                          `Nombre: ${formData.name}\nEmpresa: ${formData.company}\nCargo: ${formData.role}\nTamaño: ${formData.companySize}\nCorreo: ${formData.email}\nObjetivo: ${formData.goal || 'Evaluación y capacitación de líderes con IA'}`,
                        )}`}
                        className="shrink-0 font-bold underline hover:text-red-900"
                      >
                        Enviar por app de correo
                      </a>
                    </div>
                  )}

                  <div className="flex flex-col justify-between gap-3 pt-2 sm:flex-row sm:items-center">
                    <p className="text-[11px] leading-snug text-slate-500">
                      Tus datos serán enviados de forma confidencial a {PILOT_EMAIL_RECIPIENT} bajo
                      la LFPDPPP.
                    </p>
                    <button
                      type="submit"
                      disabled={submitStatus === 'submitting'}
                      className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0038FF] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-[#0038FF]/20 transition-all hover:-translate-y-0.5 hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {submitStatus === 'submitting' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Enviando solicitud...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          Solicitar Piloto
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
        </SlideReveal>
      </div>
    </section>
  );
};
