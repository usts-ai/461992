import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import MapView from '../components/MapView';
import StatCard from '../components/StatCard';
import DetectionForm from '../components/DetectionForm';
import ResultTable from '../components/ResultTable';
import HistoryChart from '../components/HistoryChart';
import { detectionsMockData, recentDetectionsMockData } from '../data/mockData';

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'map' | 'results'>('map');
  const [isLoading, setIsLoading] = useState(false);
  const [searchPerformed, setSearchPerformed] = useState(false);
  
  const handleSearch = (postalCode: string) => {
    setIsLoading(true);
    // Simulation d'une recherche
    setTimeout(() => {
      setIsLoading(false);
      setSearchPerformed(true);
    }, 1500);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      <Header />
      
      <main className="flex-grow px-4 md:px-8 py-6 max-w-7xl mx-auto w-full">
        {/* Hero section */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-blue-900 mb-4">
            Détection IA de Panneaux Solaires
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Identifiez automatiquement les habitations équipées de panneaux photovoltaïques grâce à notre technologie d'intelligence artificielle avancée.
          </p>
        </motion.section>
        
        {/* Stats overview */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          <StatCard 
            title="Détections"
            value={12879}
            icon="lightning"
            trend={8.5}
            color="blue"
          />
          <StatCard 
            title="Taux de précision"
            value={97.2}
            suffix="%"
            icon="chart"
            trend={1.2}
            color="teal"
          />
          <StatCard 
            title="Codes postaux"
            value={342}
            icon="map"
            trend={-3.1}
            color="indigo"
          />
          <StatCard 
            title="Rapports générés"
            value={8453}
            icon="document"
            trend={12.4}
            color="purple"
          />
        </motion.section>
        
        {/* Search form and main content */}
        <motion.section 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8"
        >
          {/* Search panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 h-full">
              <h2 className="text-xl font-semibold text-blue-900 mb-6">Lancer une détection</h2>
              <DetectionForm onSearch={handleSearch} isLoading={isLoading} />
              
              {searchPerformed && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg"
                >
                  <h3 className="font-medium text-green-700">Détection réussie !</h3>
                  <p className="text-sm text-green-600">Les résultats sont disponibles dans l'onglet Résultats.</p>
                </motion.div>
              )}
              
              {/* Recent activity */}
              <div className="mt-8">
                <h3 className="text-lg font-medium text-gray-700 mb-4">Activité récente</h3>
                <ul className="space-y-3">
                  {recentDetectionsMockData.map((item, index) => (
                    <motion.li 
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                      className="flex items-start space-x-3 text-sm"
                    >
                      <span className="mt-0.5 bg-blue-100 text-blue-800 p-1.5 rounded-full flex-shrink-0">
                        {item.icon}
                      </span>
                      <div>
                        <p className="font-medium text-gray-800">{item.action}</p>
                        <p className="text-gray-500">{item.time}</p>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          
          {/* Main content area - Map or Results */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-lg overflow-hidden">
            {/* Tabs */}
            <div className="flex border-b">
              <button
                onClick={() => setActiveTab('map')}
                className={`flex-1 py-4 font-medium text-center transition-colors ${
                  activeTab === 'map' 
                  ? 'text-blue-600 border-b-2 border-blue-600' 
                  : 'text-gray-600 hover:text-blue-500'
                }`}
              >
                Carte interactive
              </button>
              <button
                onClick={() => setActiveTab('results')}
                className={`flex-1 py-4 font-medium text-center transition-colors ${
                  activeTab === 'results' 
                  ? 'text-blue-600 border-b-2 border-blue-600' 
                  : 'text-gray-600 hover:text-blue-500'
                }`}
              >
                Résultats
              </button>
            </div>
            
            {/* Tab content */}
            <div className="p-4">
              <AnimatePresence mode="wait">
                {activeTab === 'map' && (
                  <motion.div
                    key="map"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-[500px]"
                  >
                    <MapView detections={detectionsMockData} />
                  </motion.div>
                )}
                
                {activeTab === 'results' && (
                  <motion.div
                    key="results"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <ResultTable detections={detectionsMockData} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.section>
        
        {/* Charts and analytics */}
        <motion.section 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-10"
        >
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-blue-900 mb-6">Évolution des détections</h2>
            <div className="h-80">
              <HistoryChart />
            </div>
          </div>
        </motion.section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Dashboard;
