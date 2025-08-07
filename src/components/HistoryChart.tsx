import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  BarChart,
  Bar,
} from 'recharts';

// Données mockées pour le graphique
const historicalData = [
  { mois: 'Jan', detections: 1243, nouveaux: 643, revisites: 600 },
  { mois: 'Fév', detections: 1519, nouveaux: 842, revisites: 677 },
  { mois: 'Mar', detections: 1831, nouveaux: 921, revisites: 910 },
  { mois: 'Avr', detections: 2043, nouveaux: 1102, revisites: 941 },
  { mois: 'Mai', detections: 2319, nouveaux: 1219, revisites: 1100 },
  { mois: 'Juin', detections: 2691, nouveaux: 1391, revisites: 1300 },
  { mois: 'Juil', detections: 2819, nouveaux: 1445, revisites: 1374 },
  { mois: 'Août', detections: 3102, nouveaux: 1602, revisites: 1500 },
  { mois: 'Sep', detections: 3321, nouveaux: 1721, revisites: 1600 },
  { mois: 'Oct', detections: 3587, nouveaux: 1830, revisites: 1757 },
  { mois: 'Nov', detections: 3912, nouveaux: 2002, revisites: 1910 },
  { mois: 'Déc', detections: 4231, nouveaux: 2166, revisites: 2065 },
];

// Données pour le graphique par région
const regionData = [
  { region: 'Île-de-France', installations: 1826, potentiel: 3200 },
  { region: 'Auvergne-Rhône-Alpes', installations: 2431, potentiel: 3800 },
  { region: 'Nouvelle-Aquitaine', installations: 2157, potentiel: 3500 },
  { region: 'Occitanie', installations: 2598, potentiel: 4100 },
  { region: 'Hauts-de-France', installations: 1324, potentiel: 2400 },
  { region: 'Grand Est', installations: 1587, potentiel: 2900 },
  { region: 'Provence-Alpes-Côte d\'Azur', installations: 2743, potentiel: 3900 },
];

const HistoryChart: React.FC = () => {
  const [chartType, setChartType] = useState<'mensuel' | 'regional'>('mensuel');
  const [timeframe, setTimeframe] = useState<'annuel' | 'trimestre'>('annuel');

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white shadow-md rounded-lg p-3 border border-gray-200">
          <p className="font-medium text-gray-800">{`${label}`}</p>
          {chartType === 'mensuel' ? (
            <>
              <p className="text-sm text-gray-600">{`Total: ${payload[0].value.toLocaleString()} détections`}</p>
              <p className="text-sm" style={{ color: '#4f46e5' }}>{`Nouveaux: ${payload[1].value.toLocaleString()}`}</p>
              <p className="text-sm" style={{ color: '#c026d3' }}>{`Revisites: ${payload[2].value.toLocaleString()}`}</p>
            </>
          ) : (
            <>
              <p className="text-sm" style={{ color: '#10b981' }}>{`Installations: ${payload[0].value.toLocaleString()}`}</p>
              <p className="text-sm" style={{ color: '#94a3b8' }}>{`Potentiel: ${payload[1].value.toLocaleString()}`}</p>
            </>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div>
      {/* Sélecteurs */}
      <div className="flex flex-wrap justify-between items-center mb-6">
        <div className="flex space-x-2 mb-2 sm:mb-0">
          <button
            className={`px-3 py-2 text-sm font-medium rounded-md ${
              chartType === 'mensuel'
                ? 'bg-blue-100 text-blue-700'
                : 'bg-white text-gray-700 border border-gray-300'
            }`}
            onClick={() => setChartType('mensuel')}
          >
            Vue mensuelle
          </button>
          <button
            className={`px-3 py-2 text-sm font-medium rounded-md ${
              chartType === 'regional'
                ? 'bg-blue-100 text-blue-700'
                : 'bg-white text-gray-700 border border-gray-300'
            }`}
            onClick={() => setChartType('regional')}
          >
            Par région
          </button>
        </div>

        {chartType === 'mensuel' && (
          <div className="flex space-x-2">
            <button
              className={`px-3 py-2 text-sm font-medium rounded-md ${
                timeframe === 'annuel'
                  ? 'bg-blue-100 text-blue-700'
                  : 'bg-white text-gray-700 border border-gray-300'
              }`}
              onClick={() => setTimeframe('annuel')}
            >
              Année
            </button>
            <button
              className={`px-3 py-2 text-sm font-medium rounded-md ${
                timeframe === 'trimestre'
                  ? 'bg-blue-100 text-blue-700'
                  : 'bg-white text-gray-700 border border-gray-300'
              }`}
              onClick={() => setTimeframe('trimestre')}
            >
              3 mois
            </button>
          </div>
        )}
      </div>

      {/* Graphique */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="h-64"
      >
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'mensuel' ? (
            <AreaChart
              data={timeframe === 'annuel' ? historicalData : historicalData.slice(-3)}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <defs>
                <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorNew" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorRevisits" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#c026d3" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#c026d3" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="mois" />
              <YAxis />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Area
                type="monotone"
                dataKey="detections"
                name="Total détections"
                stroke="#3b82f6"
                fillOpacity={1}
                fill="url(#colorTotal)"
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="nouveaux"
                name="Nouvelles détections"
                stroke="#4f46e5"
                fillOpacity={1}
                fill="url(#colorNew)"
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="revisites"
                name="Revisites"
                stroke="#c026d3"
                fillOpacity={1}
                fill="url(#colorRevisits)"
                strokeWidth={2}
              />
            </AreaChart>
          ) : (
            <BarChart
              data={regionData}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              barGap={0}
              barCategoryGap="15%"
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="region" tickFormatter={(value) => value.split('-')[0]} />
              <YAxis />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar
                dataKey="installations"
                name="Installations détectées"
                fill="#10b981"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="potentiel"
                name="Potentiel estimé"
                fill="#94a3b8"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          )}
        </ResponsiveContainer>
      </motion.div>

      {/* Statistiques supplémentaires */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl">
          <p className="text-sm text-blue-700 mb-1">Total panneaux détectés</p>
          <p className="text-2xl font-bold text-blue-900">14,621</p>
          <div className="flex items-center mt-1">
            <span className="text-xs text-green-600 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3 mr-1">
                <path fillRule="evenodd" d="M12.577 4.878a.75.75 0 0 1 .919-.53l4.78 1.281a.75.75 0 0 1 .531.919l-1.281 4.78a.75.75 0 0 1-1.449-.387l.81-3.022a19.407 19.407 0 0 0-5.594 5.203.75.75 0 0 1-1.139.093L7 10.06l-4.72 4.72a.75.75 0 0 1-1.06-1.061l5.25-5.25a.75.75 0 0 1 1.06 0l3.074 3.073a20.923 20.923 0 0 1 5.545-4.931l-3.042-.815a.75.75 0 0 1-.53-.919Z" clipRule="evenodd" />
              </svg>
              +8.2%
            </span>
            <span className="text-xs text-gray-500 ml-1">vs dernier mois</span>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-xl">
          <p className="text-sm text-green-700 mb-1">Nouveaux ce mois</p>
          <p className="text-2xl font-bold text-green-900">2,166</p>
          <div className="flex items-center mt-1">
            <span className="text-xs text-green-600 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3 mr-1">
                <path fillRule="evenodd" d="M12.577 4.878a.75.75 0 0 1 .919-.53l4.78 1.281a.75.75 0 0 1 .531.919l-1.281 4.78a.75.75 0 0 1-1.449-.387l.81-3.022a19.407 19.407 0 0 0-5.594 5.203.75.75 0 0 1-1.139.093L7 10.06l-4.72 4.72a.75.75 0 0 1-1.06-1.061l5.25-5.25a.75.75 0 0 1 1.06 0l3.074 3.073a20.923 20.923 0 0 1 5.545-4.931l-3.042-.815a.75.75 0 0 1-.53-.919Z" clipRule="evenodd" />
              </svg>
              +7.9%
            </span>
            <span className="text-xs text-gray-500 ml-1">vs dernier mois</span>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-xl">
          <p className="text-sm text-purple-700 mb-1">Taux de couverture</p>
          <p className="text-2xl font-bold text-purple-900">68.4%</p>
          <div className="flex items-center mt-1">
            <span className="text-xs text-green-600 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3 mr-1">
                <path fillRule="evenodd" d="M12.577 4.878a.75.75 0 0 1 .919-.53l4.78 1.281a.75.75 0 0 1 .531.919l-1.281 4.78a.75.75 0 0 1-1.449-.387l.81-3.022a19.407 19.407 0 0 0-5.594 5.203.75.75 0 0 1-1.139.093L7 10.06l-4.72 4.72a.75.75 0 0 1-1.06-1.061l5.25-5.25a.75.75 0 0 1 1.06 0l3.074 3.073a20.923 20.923 0 0 1 5.545-4.931l-3.042-.815a.75.75 0 0 1-.53-.919Z" clipRule="evenodd" />
              </svg>
              +1.2%
            </span>
            <span className="text-xs text-gray-500 ml-1">vs dernier mois</span>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-4 rounded-xl">
          <p className="text-sm text-indigo-700 mb-1">Précision moyenne</p>
          <p className="text-2xl font-bold text-indigo-900">97.2%</p>
          <div className="flex items-center mt-1">
            <span className="text-xs text-green-600 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3 mr-1">
                <path fillRule="evenodd" d="M12.577 4.878a.75.75 0 0 1 .919-.53l4.78 1.281a.75.75 0 0 1 .531.919l-1.281 4.78a.75.75 0 0 1-1.449-.387l.81-3.022a19.407 19.407 0 0 0-5.594 5.203.75.75 0 0 1-1.139.093L7 10.06l-4.72 4.72a.75.75 0 0 1-1.06-1.061l5.25-5.25a.75.75 0 0 1 1.06 0l3.074 3.073a20.923 20.923 0 0 1 5.545-4.931l-3.042-.815a.75.75 0 0 1-.53-.919Z" clipRule="evenodd" />
              </svg>
              +0.3%
            </span>
            <span className="text-xs text-gray-500 ml-1">vs dernier mois</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HistoryChart;
