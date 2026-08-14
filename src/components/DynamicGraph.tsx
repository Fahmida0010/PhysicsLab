import React, { useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { LineChart as ChartIcon, RefreshCw, ZoomIn, Grid } from 'lucide-react';
import { FormulaTopic, Language } from '../types/physics';
import { getTranslation } from '../data/translations';

interface DynamicGraphProps {
  topic: FormulaTopic;
  currentLang: Language;
  params: Record<string, number>;
}

export const DynamicGraph: React.FC<DynamicGraphProps> = ({ topic, currentLang, params }) => {
  const [showGrid, setShowGrid] = useState<boolean>(true);
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  const graphConfig = topic.graphConfig;
  const rawPoints = graphConfig ? graphConfig.generatePoints(params) : [];

  // Apply zoom factor
  const dataPoints = rawPoints.slice(0, Math.ceil(rawPoints.length * zoomLevel));

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 md:p-6 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white shadow-lg transition-colors">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-600/20 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-500/30">
            <ChartIcon className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
              {graphConfig?.title[currentLang] || graphConfig?.title.en || getTranslation('graphSection', currentLang)}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Interactive curve updating in real time with live parameters
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowGrid(!showGrid)}
            className={`p-2 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
              showGrid
                ? 'bg-purple-50 dark:bg-purple-600/30 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-500/40'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
            }`}
            title="Toggle Grid"
          >
            <Grid className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Grid</span>
          </button>

          <button
            onClick={() => setZoomLevel((prev) => (prev >= 1 ? 0.6 : 1))}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold transition-all flex items-center gap-1.5 border border-slate-200 dark:border-slate-700"
            title="Zoom Scope"
          >
            <ZoomIn className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{zoomLevel < 1 ? 'Reset Zoom' : 'Zoom'}</span>
          </button>

          <button
            onClick={() => setZoomLevel(1)}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all border border-slate-200 dark:border-slate-700"
            title="Reset Graph"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Graph Area */}
      <div className="w-full h-72 sm:h-80 bg-slate-50 dark:bg-slate-950 rounded-xl p-4 border border-slate-200 dark:border-slate-800 relative">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={dataPoints} margin={{ top: 15, right: 30, left: 10, bottom: 25 }}>
            {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.3} />}
            <XAxis
              dataKey="x"
              stroke="#64748b"
              tick={{ fill: '#64748b', fontSize: 11 }}
              label={{
                value: `${graphConfig?.xAxisLabel[currentLang] || graphConfig?.xAxisLabel.en} (${graphConfig?.xAxisUnit})`,
                position: 'insideBottom',
                offset: -15,
                fill: '#0284c7',
                fontSize: 12,
                fontWeight: 600,
              }}
            />
            <YAxis
              stroke="#64748b"
              tick={{ fill: '#64748b', fontSize: 11 }}
              label={{
                value: `${graphConfig?.yAxisLabel[currentLang] || graphConfig?.yAxisLabel.en} (${graphConfig?.yAxisUnit})`,
                angle: -90,
                position: 'insideLeft',
                fill: '#9333ea',
                fontSize: 12,
                fontWeight: 600,
              }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                borderColor: '#334155',
                borderRadius: '8px',
                color: '#f8fafc',
                fontSize: '12px',
                fontFamily: 'monospace',
              }}
            />
            <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: '12px' }} />
            
            <Line
              type="monotone"
              dataKey="y"
              name={`${graphConfig?.yAxisLabel[currentLang] || graphConfig?.yAxisLabel.en}`}
              stroke="#0284c7"
              strokeWidth={3}
              dot={{ r: 4, fill: '#0284c7' }}
              activeDot={{ r: 7, fill: '#0284c7', stroke: '#ffffff', strokeWidth: 2 }}
            />

            {graphConfig?.secondaryYAxisLabel && (
              <Line
                type="monotone"
                dataKey="secondaryY"
                name={`${graphConfig.secondaryYAxisLabel[currentLang] || graphConfig.secondaryYAxisLabel.en}`}
                stroke="#f43f5e"
                strokeWidth={2.5}
                strokeDasharray="4 4"
                dot={{ r: 3, fill: '#f43f5e' }}
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 px-2">
        <span>X-Axis: {graphConfig?.xAxisLabel[currentLang] || graphConfig?.xAxisLabel.en}</span>
        <span>Y-Axis: {graphConfig?.yAxisLabel[currentLang] || graphConfig?.yAxisLabel.en}</span>
      </div>

    </div>
  );
};
