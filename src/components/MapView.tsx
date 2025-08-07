import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface Detection {
  id: string;
  address: string;
  postalCode: string;
  latitude: number;
  longitude: number;
  hasSolarPanels: boolean;
  confidence: number;
  owner?: string;
  phone?: string;
}

interface MapViewProps {
  detections: Detection[];
}

const MapView: React.FC<MapViewProps> = ({ detections }) => {
  const [selectedDetection, setSelectedDetection] = useState<Detection | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {
    // Simuler le chargement de la carte
    const timer = setTimeout(() => {
      setMapLoaded(true);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative h-full rounded-lg overflow-hidden">
      {/* Loading state */}
      {!mapLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <span className="mt-3 text-gray-600">Chargement de la carte...</span>
          </div>
        </div>
      )}
      
      {/* Map container */}
      <div className={`absolute inset-0 ${mapLoaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-500`}>
        {/* Map image background - using a placeholder image from Unsplash showing satellite view of houses */}
        <div className="relative h-full">
          <img 
            src="https://images.unsplash.com/photo-1559825481-12a05cc00344?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
            alt="Carte satellite" 
            className="w-full h-full object-cover"
          />
          
          {/* Map overlay with grid lines to simulate a map */}
          <div className="absolute inset-0 bg-black bg-opacity-10">
            <svg width="100%" height="100%" className="opacity-30">
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>
          
          {/* Detection pins */}
          {detections.map((detection, index) => {
            // Générer des positions aléatoires pour la démo
            const left = 10 + (index * 5) % 80;
            const top = 15 + (index * 7) % 70;
            
            return (
              <motion.div
                key={detection.id}
                className={`absolute w-6 h-6 cursor-pointer transform -translate-x-1/2 -translate-y-1/2 z-10`}
                style={{ 
                  left: `${left}%`, 
                  top: `${top}%` 
                }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ 
                  delay: 0.5 + (index * 0.1),
                  type: 'spring',
                  stiffness: 260,
                  damping: 20
                }}
                onClick={() => setSelectedDetection(detection)}
                whileHover={{ scale: 1.2 }}
              >
                <div className={`flex items-center justify-center w-full h-full rounded-full 
                  ${detection.hasSolarPanels 
                    ? 'bg-green-500 text-white' 
                    : 'bg-gray-400 text-gray-800'}`}>
                  {detection.hasSolarPanels ? (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                    </svg>
                  )}
                </div>
                {/* Pulsing animation for emphasis */}
                <div className={`absolute inset-0 rounded-full ${detection.hasSolarPanels ? 'animate-ping bg-green-400' : ''} opacity-75`}></div>
              </motion.div>
            );
          })}
          
          {/* Zoom controls */}
          <div className="absolute top-4 right-4 flex flex-col bg-white rounded-lg shadow-lg">
            <button className="p-2 text-gray-600 hover:bg-gray-100">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
            </button>
            <div className="border-t border-gray-200"></div>
            <button className="p-2 text-gray-600 hover:bg-gray-100">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" />
              </svg>
            </button>
          </div>
          
          {/* Legend */}
          <div className="absolute bottom-4 left-4 bg-white p-3 rounded-lg shadow-lg">
            <div className="text-sm font-medium mb-2">Légende</div>
            <div className="flex items-center space-x-2 mb-1">
              <div className="w-4 h-4 bg-green-500 rounded-full"></div>
              <span className="text-sm">Panneaux détectés</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-gray-400 rounded-full"></div>
              <span className="text-sm">Pas de panneaux</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Detail panel for selected detection */}
      {selectedDetection && (
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 30 }}
          className="absolute top-4 left-4 w-64 bg-white rounded-lg shadow-lg p-4 z-20"
        >
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-medium text-gray-800">Détails de l'habitation</h3>
            <button 
              className="text-gray-400 hover:text-gray-600"
              onClick={() => setSelectedDetection(null)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-start space-x-2">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gray-500 mt-0.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
              </svg>
              <span className="text-sm text-gray-700">{selectedDetection.address}, {selectedDetection.postalCode}</span>
            </div>
            
            <div className="flex items-start space-x-2">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gray-500 mt-0.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
              </svg>
              <span className="text-sm text-gray-700">{selectedDetection.owner || "Information non disponible"}</span>
            </div>
            
            <div className="flex items-start space-x-2">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gray-500 mt-0.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
              </svg>
              <span className="text-sm text-gray-700">{selectedDetection.phone || "Information non disponible"}</span>
            </div>
            
            <div className="pt-2 border-t border-gray-100">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-gray-700">Confiance IA:</span>
                <span className="text-sm font-medium">{selectedDetection.confidence}%</span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className={`h-full ${selectedDetection.confidence > 80 ? 'bg-green-500' : selectedDetection.confidence > 60 ? 'bg-yellow-500' : 'bg-red-500'}`}
                  style={{ width: `${selectedDetection.confidence}%` }}
                ></div>
              </div>
            </div>
            
            <div className="flex space-x-2">
              <button className="flex-1 text-xs px-3 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors flex justify-center items-center">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-1">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                </svg>
                Voir photo
              </button>
              <button className="flex-1 text-xs px-3 py-1.5 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors flex justify-center items-center">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-1">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m6.75 12H9m1.5-12H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                </svg>
                Rapport
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default MapView;
