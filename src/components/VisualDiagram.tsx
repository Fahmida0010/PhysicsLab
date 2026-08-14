import React from 'react';
import { FormulaTopic, Language } from '../types/physics';

interface VisualDiagramProps {
  topic: FormulaTopic;
  currentLang: Language;
  params: Record<string, number>;
}

export const VisualDiagram: React.FC<VisualDiagramProps> = ({ topic, currentLang, params }) => {
  const simType = topic.simulationType;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 md:p-6 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white shadow-lg relative overflow-hidden transition-colors">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-blue-600 dark:text-cyan-400 uppercase tracking-wider flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-blue-500 dark:bg-cyan-400 animate-ping"></span>
          Vector Diagram (Real-time Physics Values)
        </h3>
        <span className="text-xs bg-blue-50 dark:bg-cyan-950 text-blue-700 dark:text-cyan-300 px-2.5 py-1 rounded-full border border-blue-200 dark:border-cyan-800/50">
          SVG Physics Engine
        </span>
      </div>

      <div className="w-full h-64 md:h-72 bg-slate-950/80 rounded-xl border border-slate-800/80 flex items-center justify-center p-2 relative">
        
        {/* NEWTON'S SECOND LAW DIAGRAM */}
        {simType === 'newton_motion' && (() => {
          const force = params.F ?? 50;
          const mass = params.m ?? 10;
          const accel = params.a ?? (mass > 0 ? force / mass : 0);
          const arrowLen = Math.min(120, Math.max(30, force * 1.5));

          return (
            <svg viewBox="0 0 500 250" className="w-full h-full">
              {/* Ground line */}
              <line x1="50" y1="200" x2="450" y2="200" stroke="#475569" strokeWidth="4" />
              {/* Ground hatches */}
              {Array.from({ length: 15 }).map((_, i) => (
                <line key={i} x1={60 + i * 25} y1="200" x2={50 + i * 25} y2="212" stroke="#334155" strokeWidth="2" />
              ))}

              {/* Mass Block */}
              <rect x="200" y="120" width="100" height="80" rx="8" fill="#1e293b" stroke="#38bdf8" strokeWidth="3" />
              <text x="250" y="165" textAnchor="middle" fill="#f8fafc" className="font-bold text-sm">
                m = {mass} kg
              </text>

              {/* Applied Force Vector (Right) */}
              <defs>
                <marker id="arrow-blue" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#38bdf8" />
                </marker>
                <marker id="arrow-green" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#4ade80" />
                </marker>
                <marker id="arrow-amber" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#fbbf24" />
                </marker>
              </defs>

              <line x1="300" y1="160" x2={300 + arrowLen} y2="160" stroke="#38bdf8" strokeWidth="4" markerEnd="url(#arrow-blue)" />
              <text x={310 + arrowLen / 2} y="150" textAnchor="middle" fill="#38bdf8" className="text-xs font-bold">
                F = {force} N
              </text>

              {/* Normal Force Up */}
              <line x1="250" y1="120" x2="250" y2="60" stroke="#4ade80" strokeWidth="3" markerEnd="url(#arrow-green)" />
              <text x="260" y="80" fill="#4ade80" className="text-xs font-semibold">
                Normal Force N
              </text>

              {/* Weight Down */}
              <line x1="250" y1="200" x2="250" y2="240" stroke="#fbbf24" strokeWidth="3" markerEnd="url(#arrow-amber)" />
              <text x="260" y="235" fill="#fbbf24" className="text-xs font-semibold">
                Weight W = mg
              </text>

              {/* Result Acceleration Badge */}
              <g transform="translate(50, 40)">
                <rect x="0" y="0" width="140" height="36" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="1" />
                <text x="12" y="22" fill="#38bdf8" className="text-xs font-bold">
                  Acceleration a = {accel.toFixed(2)} m/s²
                </text>
              </g>
            </svg>
          );
        })()}

        {/* ARCHIMEDES BUOYANCY DIAGRAM */}
        {simType === 'archimedes_buoyancy' && (() => {
          const rho = params.ρ ?? 1000;
          const vol = params.V ?? 0.01;
          const g = params.g ?? 9.81;
          const fb = rho * vol * g;

          return (
            <svg viewBox="0 0 500 250" className="w-full h-full">
              {/* Beaker Container */}
              <rect x="150" y="40" width="200" height="180" fill="none" stroke="#64748b" strokeWidth="4" rx="4" />
              
              {/* Water Volume */}
              <rect x="154" y="90" width="192" height="126" fill="#0284c7" fillOpacity="0.3" />
              <line x1="154" y1="90" x2="346" y2="90" stroke="#38bdf8" strokeWidth="3" strokeDasharray="6 3" />
              <text x="355" y="95" fill="#38bdf8" className="text-xs font-semibold">
                Water Line (ρ = {rho} kg/m³)
              </text>

              {/* Submerged Block */}
              <rect x="210" y="110" width="80" height="70" fill="#334155" stroke="#cbd5e1" strokeWidth="2" rx="4" />
              <text x="250" y="150" textAnchor="middle" fill="#f8fafc" className="text-xs font-bold">
                V = {vol} m³
              </text>

              {/* Upward Buoyant Force Arrow */}
              <line x1="250" y1="110" x2="250" y2="45" stroke="#38bdf8" strokeWidth="4" markerEnd="url(#arrow-blue)" />
              <text x="260" y="60" fill="#38bdf8" className="text-xs font-bold">
                F_b = {fb.toFixed(1)} N (Up)
              </text>

              {/* Downward Gravity Arrow */}
              <line x1="250" y1="180" x2="250" y2="230" stroke="#f43f5e" strokeWidth="3" />
              <text x="260" y="225" fill="#f43f5e" className="text-xs font-semibold">
                Gravity Pull W
              </text>
            </svg>
          );
        })()}

        {/* PROJECTILE MOTION DIAGRAM */}
        {simType === 'projectile_3d' && (() => {
          const v0 = params.v_0 ?? 25;
          const theta = params.θ ?? 45;
          const g = params.g ?? 9.81;
          const rad = (theta * Math.PI) / 180;
          const range = (v0 * v0 * Math.sin(2 * rad)) / g;
          const hmax = (v0 * v0 * Math.sin(rad) * Math.sin(rad)) / (2 * g);

          return (
            <svg viewBox="0 0 500 250" className="w-full h-full">
              {/* Ground */}
              <line x1="50" y1="210" x2="450" y2="210" stroke="#475569" strokeWidth="3" />
              
              {/* Parabolic Arc */}
              <path
                d={`M 70 210 Q 250 ${Math.max(30, 210 - hmax * 2)} 430 210`}
                fill="none"
                stroke="#38bdf8"
                strokeWidth="3"
                strokeDasharray="6 3"
              />

              {/* Cannon Origin */}
              <circle cx="70" cy="210" r="10" fill="#f43f5e" />

              {/* Velocity Vectors at Origin */}
              <line x1="70" y1="210" x2="130" y2={210 - Math.sin(rad) * 60} stroke="#4ade80" strokeWidth="3" markerEnd="url(#arrow-green)" />
              <text x="135" y={200 - Math.sin(rad) * 60} fill="#4ade80" className="text-xs font-bold">
                v₀ = {v0} m/s ({theta}°)
              </text>

              {/* Range & Max Height Indicator */}
              <line x1="70" y1="225" x2="430" y2="225" stroke="#a855f7" strokeWidth="2" />
              <text x="250" y="240" textAnchor="middle" fill="#c084fc" className="text-xs font-semibold">
                Range R = {range.toFixed(1)} m
              </text>

              <line x1="250" y1="210" x2="250" y2={Math.max(30, 210 - hmax * 2)} stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3 3" />
              <text x="260" y="110" fill="#fbbf24" className="text-xs font-bold">
                H_max = {hmax.toFixed(1)} m
              </text>
            </svg>
          );
        })()}

        {/* OHM'S CIRCUIT DIAGRAM */}
        {simType === 'ohms_circuit' && (() => {
          const v = params.V ?? 12;
          const r = params.R ?? 4;
          const i = r > 0 ? v / r : 0;

          return (
            <svg viewBox="0 0 500 250" className="w-full h-full">
              {/* Circuit Wires */}
              <path d="M 100 125 L 100 50 L 400 50 L 400 200 L 100 200 Z" fill="none" stroke="#38bdf8" strokeWidth="4" />

              {/* Battery Source (Left) */}
              <g transform="translate(80, 100)">
                <line x1="20" y1="0" x2="20" y2="50" stroke="#f8fafc" strokeWidth="3" />
                <line x1="10" y1="15" x2="30" y2="15" stroke="#f43f5e" strokeWidth="4" />
                <line x1="15" y1="35" x2="25" y2="35" stroke="#38bdf8" strokeWidth="4" />
                <text x="-35" y="30" fill="#f43f5e" className="text-xs font-bold">
                  + V = {v} V -
                </text>
              </g>

              {/* Resistor Zig-Zag (Top Wire) */}
              <path d="M 220 50 L 230 35 L 240 65 L 250 35 L 260 65 L 270 35 L 280 50" fill="none" stroke="#fbbf24" strokeWidth="4" />
              <text x="250" y="25" textAnchor="middle" fill="#fbbf24" className="text-xs font-bold">
                Resistor R = {r} Ω
              </text>

              {/* Current Flow Indicators */}
              <circle cx="160" cy="50" r="5" fill="#4ade80" />
              <circle cx="340" cy="50" r="5" fill="#4ade80" />
              <circle cx="400" cy="125" r="5" fill="#4ade80" />
              <circle cx="250" cy="200" r="5" fill="#4ade80" />

              <text x="250" y="225" textAnchor="middle" fill="#4ade80" className="text-xs font-bold">
                Current Flow I = {i.toFixed(2)} A (P = {(v * i).toFixed(1)} W)
              </text>
            </svg>
          );
        })()}

        {/* DEFAULT FALLBACK DIAGRAM FOR OTHER SIMULATIONS */}
        {!['newton_motion', 'archimedes_buoyancy', 'projectile_3d', 'ohms_circuit'].includes(simType) && (
          <div className="text-center p-6">
            <p className="text-cyan-400 font-bold text-lg mb-1">{topic.title[currentLang] || topic.title.en}</p>
            <p className="text-slate-400 text-xs">{topic.formulaTex}</p>
            <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-xs">
              <span>Interactive Parameters Active</span>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
