import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Sliders, ShieldAlert } from 'lucide-react';
import { FormulaTopic, Language } from '../types/physics';

interface Interactive3DSimulationProps {
  topic: FormulaTopic;
  currentLang: Language;
  params: Record<string, number>;
  onParamChange: (symbol: string, value: number) => void;
}

export const Interactive3DSimulation: React.FC<Interactive3DSimulationProps> = ({
  topic,
  currentLang,
  params,
  onParamChange,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [simTime, setSimTime] = useState<number>(0);

  const simType = topic.simulationType;

  // Animation Loop
  useEffect(() => {
    let animationFrameId: number;
    let lastTime = performance.now();

    const render = (currentTime: number) => {
      const dt = (currentTime - lastTime) / 1000;
      lastTime = currentTime;

      if (isPlaying) {
        setSimTime((prev) => prev + dt);
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const width = canvas.width;
          const height = canvas.height;
          ctx.clearRect(0, 0, width, height);

          // Render specific simulation graphics
          if (simType === 'newton_motion') {
            const F = params.F ?? 50;
            const m = params.m ?? 10;
            const a = m > 0 ? F / m : 0;
            const pos = ((simTime * a * 15) % (width - 120)) + 40;

            // Track & Ground
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(0, 0, width, height);

            ctx.fillStyle = '#334155';
            ctx.fillRect(0, height - 50, width, 50);

            // Grid lines
            ctx.strokeStyle = '#1e293b';
            ctx.lineWidth = 1;
            for (let x = 0; x < width; x += 40) {
              ctx.beginPath();
              ctx.moveTo(x, 0);
              ctx.lineTo(x, height);
              ctx.stroke();
            }

            // Sliding Box
            ctx.fillStyle = '#0284c7';
            ctx.strokeStyle = '#38bdf8';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.roundRect(pos, height - 110, 80, 60, 8);
            ctx.fill();
            ctx.stroke();

            // Wheels
            ctx.fillStyle = '#0f172a';
            ctx.beginPath();
            ctx.arc(pos + 20, height - 50, 10, 0, Math.PI * 2);
            ctx.arc(pos + 60, height - 50, 10, 0, Math.PI * 2);
            ctx.fill();

            // Label on Box
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 12px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(`${m} kg`, pos + 40, height - 75);

            // Force Arrow
            ctx.strokeStyle = '#38bdf8';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(pos + 80, height - 80);
            ctx.lineTo(pos + 130, height - 80);
            ctx.stroke();

            // Stats Overlay
            ctx.fillStyle = '#38bdf8';
            ctx.font = '13px monospace';
            ctx.textAlign = 'left';
            ctx.fillText(`Net Force F = ${F} N`, 20, 30);
            ctx.fillText(`Acceleration a = ${a.toFixed(2)} m/s²`, 20, 50);
            ctx.fillText(`Velocity v = ${(a * simTime).toFixed(1)} m/s`, 20, 70);
          } else if (simType === 'archimedes_buoyancy') {
            const rho = params.ρ ?? 1000;
            const vol = params.V ?? 0.01;
            const g = params.g ?? 9.81;
            const fb = rho * vol * g;
            const objWeight = vol * 1200 * g; // Assumed object density

            ctx.fillStyle = '#090d16';
            ctx.fillRect(0, 0, width, height);

            // Fluid tank
            const tankLeft = 120;
            const tankWidth = width - 240;
            const tankTop = 60;
            const tankHeight = height - 100;

            // Fluid animation
            ctx.fillStyle = 'rgba(2, 132, 199, 0.4)';
            ctx.fillRect(tankLeft, tankTop + 40, tankWidth, tankHeight - 40);

            // Water waves
            ctx.strokeStyle = '#38bdf8';
            ctx.lineWidth = 2;
            ctx.beginPath();
            for (let x = tankLeft; x <= tankLeft + tankWidth; x += 10) {
              const y = tankTop + 40 + Math.sin(x * 0.05 + simTime * 4) * 4;
              if (x === tankLeft) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
            ctx.stroke();

            // Submerged object depth
            const isFloating = fb >= objWeight;
            const depth = isFloating ? tankTop + 30 : tankTop + tankHeight - 70;

            ctx.fillStyle = '#334155';
            ctx.strokeStyle = '#94a3b8';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.roundRect(width / 2 - 40, depth, 80, 60, 6);
            ctx.fill();
            ctx.stroke();

            // Forces
            ctx.fillStyle = isFloating ? '#4ade80' : '#f43f5e';
            ctx.font = 'bold 14px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(isFloating ? 'Status: Floating' : 'Status: Sunk to Bottom', width / 2, depth - 10);

            ctx.fillStyle = '#38bdf8';
            ctx.font = '13px monospace';
            ctx.textAlign = 'left';
            ctx.fillText(`Buoyant Force Fb = ${fb.toFixed(1)} N`, 20, 30);
            ctx.fillText(`Fluid Density ρ = ${rho} kg/m³`, 20, 50);
          } else if (simType === 'projectile_3d') {
            const v0 = params.v_0 ?? 25;
            const theta = params.θ ?? 45;
            const g = params.g ?? 9.81;
            const rad = (theta * Math.PI) / 180;
            const vx = v0 * Math.cos(rad);
            const vy = v0 * Math.sin(rad);
            const tTotal = (2 * vy) / g;

            const t = (simTime * 1.5) % tTotal;
            const px = vx * t;
            const py = vy * t - 0.5 * g * t * t;

            ctx.fillStyle = '#0f172a';
            ctx.fillRect(0, 0, width, height);

            // Ground
            ctx.fillStyle = '#1e293b';
            ctx.fillRect(0, height - 40, width, 40);

            // Scale mapping
            const scaleX = (width - 100) / Math.max(50, (v0 * v0 * Math.sin(2 * rad)) / g);
            const scaleY = (height - 100) / Math.max(30, (v0 * v0 * Math.sin(rad) * Math.sin(rad)) / (2 * g));

            const screenX = 50 + px * scaleX;
            const screenY = height - 40 - py * Math.min(scaleY, 3);

            // Cannon
            ctx.fillStyle = '#f43f5e';
            ctx.beginPath();
            ctx.arc(50, height - 40, 12, 0, Math.PI * 2);
            ctx.fill();

            // Projectile Ball
            ctx.fillStyle = '#fbbf24';
            ctx.shadowColor = '#fbbf24';
            ctx.shadowBlur = 10;
            ctx.beginPath();
            ctx.arc(screenX, screenY, 8, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;

            // Readouts
            ctx.fillStyle = '#38bdf8';
            ctx.font = '13px monospace';
            ctx.textAlign = 'left';
            ctx.fillText(`Time t = ${t.toFixed(2)} s`, 20, 30);
            ctx.fillText(`Current Height y = ${Math.max(0, py).toFixed(1)} m`, 20, 50);
            ctx.fillText(`Distance x = ${px.toFixed(1)} m`, 20, 70);
          } else if (simType === 'ideal_gas') {
            const P = params.P ?? 101325;
            const V = params.V ?? 0.024;
            const T = params.T ?? 300;

            ctx.fillStyle = '#0f172a';
            ctx.fillRect(0, 0, width, height);

            // Container / Cylinder
            const boxWidth = Math.min(width - 200, Math.max(100, V * 8000));
            const boxHeight = 160;
            const boxLeft = (width - boxWidth) / 2;
            const boxTop = (height - boxHeight) / 2;

            ctx.strokeStyle = '#38bdf8';
            ctx.lineWidth = 3;
            ctx.strokeRect(boxLeft, boxTop, boxWidth, boxHeight);

            // Piston Head
            ctx.fillStyle = '#475569';
            ctx.fillRect(boxLeft + boxWidth - 10, boxTop, 10, boxHeight);

            // Animated Gas Molecules
            const numMolecules = 30;
            const speedScale = Math.sqrt(T) * 0.3;
            ctx.fillStyle = '#f43f5e';

            for (let i = 0; i < numMolecules; i++) {
              const mx = boxLeft + 10 + ((i * 37 + simTime * 40 * speedScale) % (boxWidth - 20));
              const my = boxTop + 10 + ((i * 23 + simTime * 30 * speedScale) % (boxHeight - 20));
              ctx.beginPath();
              ctx.arc(mx, my, 4, 0, Math.PI * 2);
              ctx.fill();
            }

            // Stat readout
            ctx.fillStyle = '#38bdf8';
            ctx.font = '13px monospace';
            ctx.textAlign = 'left';
            ctx.fillText(`Pressure P = ${(P / 1000).toFixed(1)} kPa`, 20, 30);
            ctx.fillText(`Volume V = ${V.toFixed(3)} m³`, 20, 50);
            ctx.fillText(`Temperature T = ${T} K`, 20, 70);
          } else if (simType === 'bernoulli_flow') {
            const v1 = params.v_1 ?? 2;
            const A1 = params.A_1 ?? 0.05;
            const A2 = params.A_2 ?? 0.02;
            const v2 = A2 > 0 ? (A1 * v1) / A2 : v1;

            ctx.fillStyle = '#0f172a';
            ctx.fillRect(0, 0, width, height);

            // Constricted Pipe
            ctx.fillStyle = '#1e293b';
            ctx.strokeStyle = '#38bdf8';
            ctx.lineWidth = 3;

            ctx.beginPath();
            ctx.moveTo(40, 60);
            ctx.lineTo(200, 60);
            ctx.lineTo(340, 90);
            ctx.lineTo(580, 90);
            ctx.lineTo(580, 190);
            ctx.lineTo(340, 190);
            ctx.lineTo(200, 220);
            ctx.lineTo(40, 220);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Streamlines
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.6)';
            ctx.lineWidth = 2;
            for (let k = 0; k < 12; k++) {
              const particlePos = (simTime * 150 * v1 + k * 50) % 540;
              const px = 40 + particlePos;
              let py = 140;
              if (px > 200 && px < 340) {
                const ratio = (px - 200) / 140;
                py = 140 - ratio * 15;
              } else if (px >= 340) {
                py = 125;
              }
              ctx.fillStyle = '#0284c7';
              ctx.beginPath();
              ctx.arc(px, py, 4, 0, Math.PI * 2);
              ctx.fill();
            }

            ctx.fillStyle = '#38bdf8';
            ctx.font = '13px monospace';
            ctx.textAlign = 'left';
            ctx.fillText(`Inlet Speed v1 = ${v1.toFixed(1)} m/s`, 20, 30);
            ctx.fillText(`Constricted Speed v2 = ${v2.toFixed(1)} m/s`, 20, 50);
          } else if (simType === 'young_double_slit') {
            const lambda = (params.λ ?? 650) * 1e-9;
            const d = (params.d ?? 0.25) * 1e-3;

            ctx.fillStyle = '#020617';
            ctx.fillRect(0, 0, width, height);

            // Double Slit Barrier
            ctx.fillStyle = '#475569';
            ctx.fillRect(120, 20, 10, 80);
            ctx.fillRect(120, 110, 10, 60);
            ctx.fillRect(120, 180, 10, 80);

            // Screen
            ctx.fillRect(width - 60, 20, 10, height - 40);

            // Interference Fringe Waves on Screen
            for (let y = 30; y < height - 30; y += 2) {
              const yDist = (y - height / 2) * 1e-4;
              const pathDiff = (d * yDist) / 1.0;
              const intensity = Math.pow(Math.cos((Math.PI * pathDiff) / lambda), 2);
              ctx.fillStyle = `rgba(244, 63, 94, ${intensity.toFixed(2)})`;
              ctx.fillRect(width - 50, y, 20, 2);
            }

            ctx.fillStyle = '#38bdf8';
            ctx.font = '13px monospace';
            ctx.textAlign = 'left';
            ctx.fillText(`Laser Wavelength λ = ${params.λ ?? 650} nm`, 20, 30);
            ctx.fillText(`Slit Separation d = ${params.d ?? 0.25} mm`, 20, 50);
          } else if (simType === 'coulomb_charges') {
            const q1 = params.q_1 ?? 5;
            const q2 = params.q_2 ?? -5;
            const r = params.r ?? 0.5;

            ctx.fillStyle = '#0f172a';
            ctx.fillRect(0, 0, width, height);

            const c1x = width / 2 - Math.min(180, r * 150);
            const c2x = width / 2 + Math.min(180, r * 150);
            const cy = height / 2;

            // Charge 1
            ctx.fillStyle = q1 >= 0 ? '#ef4444' : '#3b82f6';
            ctx.beginPath();
            ctx.arc(c1x, cy, 20, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 14px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(`${q1 > 0 ? '+' : ''}${q1} μC`, c1x, cy + 5);

            // Charge 2
            ctx.fillStyle = q2 >= 0 ? '#ef4444' : '#3b82f6';
            ctx.beginPath();
            ctx.arc(c2x, cy, 20, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.fillText(`${q2 > 0 ? '+' : ''}${q2} μC`, c2x, cy + 5);

            // Force Vectors
            const isAttractive = (q1 * q2) < 0;
            ctx.strokeStyle = isAttractive ? '#4ade80' : '#f43f5e';
            ctx.lineWidth = 4;

            ctx.beginPath();
            ctx.moveTo(c1x, cy);
            ctx.lineTo(c1x + (isAttractive ? 40 : -40), cy);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(c2x, cy);
            ctx.lineTo(c2x + (isAttractive ? -40 : 40), cy);
            ctx.stroke();

            ctx.fillStyle = '#38bdf8';
            ctx.font = '13px monospace';
            ctx.textAlign = 'left';
            ctx.fillText(`Distance r = ${r.toFixed(2)} m`, 20, 30);
            ctx.fillText(isAttractive ? 'Force Mode: Attractive' : 'Force Mode: Repulsive', 20, 50);
          } else if (simType === 'simple_harmonic') {
            const m = params.m ?? 2;
            const k = params.k ?? 50;
            const omega = Math.sqrt(k / m);
            const angle = 0.4 * Math.cos(omega * simTime);

            ctx.fillStyle = '#0f172a';
            ctx.fillRect(0, 0, width, height);

            // Pivot Ceiling
            ctx.fillStyle = '#334155';
            ctx.fillRect(width / 2 - 50, 20, 100, 10);

            // String
            const bobX = width / 2 + 140 * Math.sin(angle);
            const bobY = 30 + 140 * Math.cos(angle);

            ctx.strokeStyle = '#94a3b8';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(width / 2, 30);
            ctx.lineTo(bobX, bobY);
            ctx.stroke();

            // Bob
            ctx.fillStyle = '#fbbf24';
            ctx.beginPath();
            ctx.arc(bobX, bobY, 16, 0, Math.PI * 2);
            ctx.fill();

            const T = (2 * Math.PI) / omega;
            ctx.fillStyle = '#38bdf8';
            ctx.font = '13px monospace';
            ctx.textAlign = 'left';
            ctx.fillText(`Period T = ${T.toFixed(2)} s`, 20, 30);
            ctx.fillText(`Angular Freq ω = ${omega.toFixed(2)} rad/s`, 20, 50);
          } else if (simType === 'ohms_circuit') {
            const V = params.V ?? 12;
            const R = params.R ?? 4;
            const I = R > 0 ? V / R : 0;
            const power = V * I;

            ctx.fillStyle = '#020617';
            ctx.fillRect(0, 0, width, height);

            // Circuit Wire
            ctx.strokeStyle = '#334155';
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.roundRect(80, 50, width - 160, height - 100, 20);
            ctx.stroke();

            // Resistor Glow
            const glow = Math.min(30, power / 10);
            ctx.fillStyle = '#f59e0b';
            ctx.shadowColor = '#fbbf24';
            ctx.shadowBlur = glow;
            ctx.fillRect(width / 2 - 30, 40, 60, 20);
            ctx.shadowBlur = 0;

            // Moving Electrons
            const numElectrons = 20;
            const speed = I * 50;
            ctx.fillStyle = '#38bdf8';

            for (let i = 0; i < numElectrons; i++) {
              const offset = (simTime * speed + (i * (width * 2 + height * 2)) / numElectrons) % (width * 2 + height * 2);
              let ex = 80;
              let ey = 50;

              if (offset < width - 160) {
                ex = 80 + offset;
                ey = 50;
              } else if (offset < width - 160 + height - 100) {
                ex = width - 80;
                ey = 50 + (offset - (width - 160));
              } else if (offset < (width - 160) * 2 + height - 100) {
                ex = width - 80 - (offset - (width - 160 + height - 100));
                ey = height - 50;
              } else {
                ex = 80;
                ey = height - 50 - (offset - ((width - 160) * 2 + height - 100));
              }

              ctx.beginPath();
              ctx.arc(ex, ey, 5, 0, Math.PI * 2);
              ctx.fill();
            }

            // Stats
            ctx.fillStyle = '#38bdf8';
            ctx.font = '13px monospace';
            ctx.textAlign = 'left';
            ctx.fillText(`Current I = ${I.toFixed(2)} A`, 20, 30);
            ctx.fillText(`Power Dissipated P = ${power.toFixed(1)} W`, 20, 50);
          } else {
            // Generic Animated Wave / Motion
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(0, 0, width, height);

            ctx.strokeStyle = '#38bdf8';
            ctx.lineWidth = 3;
            ctx.beginPath();
            for (let x = 0; x < width; x += 5) {
              const y = height / 2 + Math.sin(x * 0.03 + simTime * 5) * 40;
              if (x === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPlaying, simTime, simType, params]);

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 md:p-6 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white shadow-lg transition-colors">
      
      {/* Simulation Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Sliders className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
            Interactive Physics Simulation & Live Sliders
          </h3>
        </div>

        {/* Play / Pause / Reset Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-all shadow-sm shadow-blue-500/20"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>
          <button
            onClick={() => setSimTime(0)}
            className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-300 transition-all border border-slate-200 dark:border-slate-700"
            title="Reset Simulation Time"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Canvas */}
      <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950 mb-6 shadow-inner">
        <canvas ref={canvasRef} width={640} height={280} className="w-full h-64 md:h-72 object-contain" />
      </div>

      {/* Live Sliders Controls Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 bg-slate-50 dark:bg-slate-950/60 p-4 rounded-xl border border-slate-200 dark:border-slate-800/80">
        {topic.variables.map((variable) => {
          const val = params[variable.symbol] ?? variable.defaultVal;
          const min = variable.min ?? 1;
          const max = variable.max ?? 100;
          const step = variable.step ?? 1;

          return (
            <div key={variable.symbol} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  {variable.symbol} - {variable.name[currentLang] || variable.name.en}
                </span>
                <span className="font-mono text-blue-700 dark:text-cyan-400 font-bold bg-white dark:bg-slate-900 px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-800">
                  {val} {variable.unit}
                </span>
              </div>
              <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={val}
                onChange={(e) => onParamChange(variable.symbol, parseFloat(e.target.value))}
                className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <span className="text-[10px] text-slate-500">
                {variable.description[currentLang] || variable.description.en}
              </span>
            </div>
          );
        })}
      </div>

    </div>
  );
};
