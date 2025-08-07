import React, { useState } from 'react';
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

interface ResultTableProps {
  detections: Detection[];
}

const ResultTable: React.FC<ResultTableProps> = ({ detections }) => {
  const [sortField, setSortField] = useState<keyof Detection>('address');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [selectedDetection, setSelectedDetection] = useState<string | null>(null);

  // Tri des détections
  const sortedDetections = [...detections].sort((a, b) => {
    const fieldA = a[sortField];
    const fieldB = b[sortField];
    
    if (fieldA === fieldB) return 0;
    
    if (sortField === 'hasSolarPanels') {
      return sortDirection === 'asc' 
        ? (a.hasSolarPanels === b.hasSolarPanels ? 0 : a.hasSolarPanels ? -1 : 1)
        : (a.hasSolarPanels === b.hasSolarPanels ? 0 : a.hasSolarPanels ? 1 : -1);
    }
    
    if (typeof fieldA === 'number' && typeof fieldB === 'number') {
      return sortDirection === 'asc' ? fieldA - fieldB : fieldB - fieldA;
    }
    
    // Pour les chaînes de caractères
    const strA = String(fieldA).toLowerCase();
    const strB = String(fieldB).toLowerCase();
    
    return sortDirection === 'asc'
      ? strA.localeCompare(strB)
      : strB.localeCompare(strA);
  });

  const handleSort = (field: keyof Detection) => {
    if (field === sortField) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const SortIcon = ({ field }: { field: keyof Detection }) => {
    if (sortField !== field) return <span className="text-gray-300">⇅</span>;
    return sortDirection === 'asc' ? <span className="text-blue-600">↑</span> : <span className="text-blue-600">↓</span>;
  };

  return (
    <div className="overflow-hidden">
      {/* Options et filtres */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-3">
        <div className="flex items-center">
          <div className="relative">
            <input
              type="text"
              className="pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-blue-500 focus:border-blue-500"
              placeholder="Recherche..."
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-gray-500">
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
              </svg>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button className="bg-white border border-gray-300 rounded-lg px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
            <div className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-1">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 0 1-.659 1.591l-5.432 5.432a2.25 2.25 0 0 0-.659 1.591v2.927a2.25 2.25 0 0 1-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 0 0-.659-1.591L3.659 7.409A2.25 2.25 0 0 1 3 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0 1 12 3Z" />
              </svg>
              Filtres
            </div>
          </button>
          
          <button className="bg-white border border-gray-300 rounded-lg px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
            <div className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-1">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
              </svg>
              Exporter
            </div>
          </button>
        </div>
      </div>
      
      {/* Tableau */}
      <div className="overflow-x-auto -mx-4 sm:-mx-0">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th
                scope="col"
                className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                onClick={() => handleSort('address')}
              >
                <div className="flex items-center space-x-1">
                  <span>Adresse</span>
                  <SortIcon field="address" />
                </div>
              </th>
              <th
                scope="col"
                className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                onClick={() => handleSort('postalCode')}
              >
                <div className="flex items-center space-x-1">
                  <span>Code postal</span>
                  <SortIcon field="postalCode" />
                </div>
              </th>
              <th
                scope="col"
                className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                onClick={() => handleSort('owner')}
              >
                <div className="flex items-center space-x-1">
                  <span>Propriétaire</span>
                  <SortIcon field="owner" />
                </div>
              </th>
              <th
                scope="col"
                className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                onClick={() => handleSort('hasSolarPanels')}
              >
                <div className="flex items-center space-x-1">
                  <span>Panneaux</span>
                  <SortIcon field="hasSolarPanels" />
                </div>
              </th>
              <th
                scope="col"
                className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                onClick={() => handleSort('confidence')}
              >
                <div className="flex items-center space-x-1">
                  <span>Confiance</span>
                  <SortIcon field="confidence" />
                </div>
              </th>
              <th scope="col" className="px-3 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {sortedDetections.map((detection) => (
              <React.Fragment key={detection.id}>
                <motion.tr 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  whileHover={{ backgroundColor: 'rgba(243, 244, 246, 0.5)' }}
                  className={`${selectedDetection === detection.id ? 'bg-blue-50' : ''} cursor-pointer`}
                  onClick={() => setSelectedDetection(selectedDetection === detection.id ? null : detection.id)}
                >
                  <td className="px-3 py-4 text-sm text-gray-900 truncate max-w-[150px]">
                    {detection.address}
                  </td>
                  <td className="px-3 py-4 text-sm text-gray-500">
                    {detection.postalCode}
                  </td>
                  <td className="px-3 py-4 text-sm text-gray-500">
                    {detection.owner || '—'}
                  </td>
                  <td className="px-3 py-4 text-sm">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      detection.hasSolarPanels ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {detection.hasSolarPanels ? 'Oui' : 'Non'}
                    </span>
                  </td>
                  <td className="px-3 py-4 text-sm text-gray-500">
                    <div className="flex items-center">
                      <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                        <div 
                          className={`h-2 rounded-full ${
                            detection.confidence > 80 ? 'bg-green-500' : 
                            detection.confidence > 60 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${detection.confidence}%` }}
                        ></div>
                      </div>
                      <span>{detection.confidence}%</span>
                    </div>
                  </td>
                  <td className="px-3 py-4 text-sm text-right space-x-2">
                    <button className="text-blue-600 hover:text-blue-900">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                      </svg>
                    </button>
                    <button className="text-gray-600 hover:text-gray-900">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
                      </svg>
                    </button>
                  </td>
                </motion.tr>
                
                {/* Panneau détaillé */}
                {selectedDetection === detection.id && (
                  <motion.tr
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                  >
                    <td colSpan={6} className="px-3 py-4">
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          <div>
                            <p className="text-xs text-gray-500">Latitude</p>
                            <p className="text-sm font-medium">{detection.latitude}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Longitude</p>
                            <p className="text-sm font-medium">{detection.longitude}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Téléphone</p>
                            <p className="text-sm font-medium">{detection.phone || 'Non disponible'}</p>
                          </div>
                          
                          <div className="md:col-span-2 lg:col-span-3 mt-2 flex space-x-3">
                            <button className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-1">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                              </svg>
                              Voir sur la carte
                            </button>
                            <button className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-1">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m6.75 12H9m1.5-12H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                              </svg>
                              Générer un rapport
                            </button>
                          </div>
                        </div>
                      </div>
                    </td>
                  </motion.tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Pagination */}
      <div className="flex items-center justify-between mt-4 text-sm">
        <div className="text-gray-500">
          Affichage de 1 à {detections.length} sur {detections.length} résultats
        </div>
        <div className="flex space-x-1">
          <button className="px-2 py-1 border border-gray-300 rounded-md bg-white text-gray-500 hover:bg-gray-50">Précédent</button>
          <button className="px-2 py-1 border border-blue-500 rounded-md bg-blue-50 text-blue-600">1</button>
          <button className="px-2 py-1 border border-gray-300 rounded-md bg-white text-gray-500 hover:bg-gray-50">Suivant</button>
        </div>
      </div>
    </div>
  );
};

export default ResultTable;
