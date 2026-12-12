import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types/helpdesk';
import { NetAulaLogo } from './NetAulaLogo';
import {
  ArrowRight,
  Eye,
  EyeOff,
  Info,
  Loader2,
} from 'lucide-react';

export const LoginPortal: React.FC = () => {
  const { login, registerUser, claimInitialAdmin, needsSetup, isAuthLoading } = useAuth();
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [selectedRole, setSelectedRole] = useState<UserRole>('TECNICO');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotHelp, setShowForgotHelp] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setIsSubmitting(true);

    try {
      const result =
        authMode === 'register'
          ? selectedRole === 'ADMIN' && needsSetup
            ? await claimInitialAdmin({
                username: identifier,
                password,
              })
            : await registerUser({
                username: identifier,
                rol: selectedRole,
                password,
              })
          : await login(identifier, password);

      if (!result.success) {
        setLoginError(result.error || 'Credenciales inválidas.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 grid grid-cols-1 lg:grid-cols-12 font-sans selection:bg-[#CEFF00] selection:text-slate-950">
      {/* Left Hero Panel: Electric Royal Blue (#0038FF) */}
      <section className="lg:col-span-7 bg-[#0038FF] text-white relative overflow-hidden flex flex-col justify-between p-7 sm:p-10 xl:px-14 xl:py-10 min-h-[420px] lg:min-h-screen">
        {/* Stylized Geometric N-Network Node Illustration (matching reference) */}
        <svg
          viewBox="0 0 300 500"
          className="hidden sm:block absolute -right-4 top-1/2 -translate-y-1/2 w-[250px] xl:w-[290px] h-[440px] pointer-events-none select-none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Wide translucent ribbon forming geometric N */}
          <path
            d="M52 385V115L232 385V115"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="36"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Dashed electric lime signal lines */}
          <path
            d="M52 385V115L232 385V115"
            stroke="#CEFF00"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="13 13"
          />
          {/* Outer ring around coral node */}
          <circle cx="232" cy="385" r="46" stroke="rgba(0,22,120,0.22)" strokeWidth="14" />
          {/* Top-left white node */}
          <circle cx="52" cy="115" r="32" fill="#F1F5F9" />
          {/* Top-right white node */}
          <circle cx="232" cy="115" r="32" fill="#F1F5F9" />
          {/* Bottom-left electric lime node */}
          <circle cx="52" cy="385" r="32" fill="#CEFF00" />
          {/* Bottom-right coral-orange alert node */}
          <circle cx="232" cy="385" r="32" fill="#FF5526" />
        </svg>

        {/* Top Bar inside Blue Panel */}
        <header className="relative z-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <NetAulaLogo size="sm" />
            <span className="text-lg font-extrabold tracking-tight text-white">
              NetAula
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-white/90">
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${
                isAuthLoading ? 'bg-amber-300' : 'bg-[#CEFF00]'
              }`}
            />
            <span>{isAuthLoading ? 'Verificando servidor' : 'Servidor en línea'}</span>
          </div>
        </header>

        {/* Center Hero Value Proposition */}
        <div className="relative z-10 my-auto py-12 lg:py-0 max-w-lg">
          <h1 className="text-4xl sm:text-5xl xl:text-[3.75rem] font-extrabold tracking-tight leading-[1.03] text-white">
            Conecta.
            <br />
            Detecta.
            <br />
            <span className="text-[#CEFF00]">Resuelve.</span>
          </h1>

          <p className="mt-5 text-sm sm:text-[15px] text-white/90 leading-relaxed max-w-md font-normal">
            La mesa de ayuda que se entera primero cuando la red del aula falla. NetAula abre el ticket y avisa al técnico, sin que nadie tenga que llamar.
          </p>
        </div>

        {/* Bottom Operational KPI Strip */}
        <div className="relative z-10 flex flex-wrap items-end gap-8 sm:gap-12 pt-4">
          <div>
            <div className="text-2xl sm:text-[26px] font-extrabold text-white font-mono tabular-nums leading-none">
              &lt;2h
            </div>
            <div className="text-[11px] text-white/80 mt-1.5 font-medium">
              falla urgente
            </div>
          </div>

          <div>
            <div className="text-2xl sm:text-[26px] font-extrabold text-white font-mono tabular-nums leading-none">
              24/7
            </div>
            <div className="text-[11px] text-white/80 mt-1.5 font-medium">
              monitoreo continuo
            </div>
          </div>

          <div>
            <div className="text-2xl sm:text-[26px] font-extrabold text-[#CEFF00] font-mono tabular-nums leading-none">
              0
            </div>
            <div className="text-[11px] text-white/80 mt-1.5 font-medium">
              llamadas para reportar
            </div>
          </div>
        </div>
      </section>

      {/* Right Authentication Panel: Clean White (#FFFFFF) */}
      <section className="lg:col-span-5 bg-white flex flex-col justify-between p-7 sm:p-10 lg:px-12 xl:px-16">
        <div className="my-auto w-full max-w-[360px] mx-auto space-y-6 py-6">
          {/* Heading */}
          <div>
            <h2 className="text-[28px] font-extrabold text-slate-900 tracking-tight leading-tight">
              {authMode === 'register' ? 'Crear cuenta' : 'Ingresar'}
            </h2>
            <p className="text-xs text-slate-500 mt-1 font-medium">
              {authMode === 'register'
                ? 'Registra tu perfil para acceder al sistema.'
                : 'Solo docentes y personal de TI.'}
            </p>
          </div>

          {isAuthLoading ? (
            <div className="py-10 flex flex-col items-center justify-center gap-3 text-slate-500 text-xs">
              <Loader2 className="w-6 h-6 animate-spin text-[#0038FF]" />
              <span>Verificando estado de autenticación...</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {loginError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2 font-medium">
                  <Info className="w-4 h-4 shrink-0 text-rose-600" />
                  <span>{loginError}</span>
                </div>
              )}

              {showForgotHelp && authMode === 'login' && (
                <div className="p-3 rounded-xl bg-[#EEF3FF] border border-[#C9D8FF] text-slate-700 text-xs leading-relaxed">
                  Si olvidaste tu clave, solicita al Administrador de Red (Renzo Fonseca) actualizar tu contraseña desde la sección <strong>Técnicos</strong>.
                </div>
              )}

              {authMode === 'register' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Perfil del usuario
                  </label>
                  <select
                    value={selectedRole}
                    onChange={(e) => setSelectedRole(e.target.value as UserRole)}
                    className="w-full bg-[#EDF2FF] border border-[#DCE5FF] focus:border-[#0038FF] focus:bg-white rounded-xl px-3.5 py-2.5 text-xs font-medium text-slate-900 focus:outline-hidden transition-colors cursor-pointer"
                  >
                    <option value="TECNICO">Técnico de Soporte TI (TECNICO)</option>
                    <option value="DOCENTE">Docente de Aula / AIP (DOCENTE)</option>
                    <option value="ALUMNO">Estudiante de Laboratorio (ALUMNO)</option>
                    {needsSetup && (
                      <option value="ADMIN">Administrador de Red (ADMIN)</option>
                    )}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Usuario o correo
                </label>
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="usuario@netaula.edu.pe"
                  className="w-full bg-[#EDF2FF] border border-[#DCE5FF] focus:border-[#0038FF] focus:bg-white rounded-xl px-3.5 py-2.5 text-xs font-medium text-slate-900 placeholder-slate-400 focus:outline-hidden transition-colors"
                  required
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold text-slate-700">
                    {authMode === 'register'
                      ? selectedRole === 'ADMIN' && needsSetup
                        ? 'Contraseña inicial (mín. 6 caracteres)'
                        : 'Contraseña nueva (mín. 4 caracteres)'
                      : 'Contraseña'}
                  </label>
                  {authMode === 'login' && (
                    <button
                      type="button"
                      onClick={() => setShowForgotHelp((v) => !v)}
                      className="text-[11px] font-semibold text-[#0038FF] hover:underline cursor-pointer"
                    >
                      ¿La olvidaste?
                    </button>
                  )}
                </div>

                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full bg-[#EDF2FF] border border-[#DCE5FF] focus:border-[#0038FF] focus:bg-white rounded-xl pl-3.5 pr-10 py-2.5 text-xs font-medium text-slate-900 placeholder-slate-400 focus:outline-hidden font-mono transition-colors"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-700 cursor-pointer"
                    aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 px-5 rounded-full bg-[#0038FF] hover:bg-[#002EDB] disabled:opacity-60 text-white font-bold text-xs shadow-md shadow-[#0038FF]/20 transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Validando...</span>
                  </>
                ) : (
                  <>
                    <span>
                      {authMode === 'register'
                        ? 'Crear cuenta e ingresar'
                        : 'Ingresar'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

          {/* Switch between Login and Registration */}
          <div className="text-center text-xs text-slate-500 pt-1">
            {authMode === 'login' ? (
              <>
                <span>¿Docente o técnico sin cuenta? </span>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('register');
                    setLoginError(null);
                    setShowForgotHelp(false);
                  }}
                  className="font-bold text-[#0038FF] hover:underline cursor-pointer"
                >
                  Créala aquí
                </button>
              </>
            ) : (
              <>
                <span>¿Ya tienes cuenta? </span>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('login');
                    setLoginError(null);
                  }}
                  className="font-bold text-[#0038FF] hover:underline cursor-pointer"
                >
                  Inicia sesión aquí
                </button>
              </>
            )}
          </div>
        </div>

        {/* Quiet Institutional Footer */}
        <footer className="text-center text-[11px] text-slate-400 leading-relaxed pt-4">
          <p>NetAula · Proyecto de titulación · IEST Privado CIBERTEC, Lima 2026</p>
          <p>Asesor: Huapaya Vasquez Juan Alberto</p>
        </footer>
      </section>
    </div>
  );
};
