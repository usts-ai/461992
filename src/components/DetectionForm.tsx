import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface DetectionFormProps {
  onSearch: (postalCode: string) => void;
  isLoading: boolean;
}

const DetectionForm: React.FC<DetectionFormProps> = ({ onSearch, isLoading }) => {
  const [postalCode, setPostalCode] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Vérification simple du code postal français
    if (!/^\d{5}$/.test(postalCode)) {
      setError('Veuillez entrer un code postal valide à 5 chiffres');
      return;
    }
    
    setError(null);
    onSearch(postalCode);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="postalCode" className="block text-sm font-medium text-gray-700 mb-1">
            Code postal
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
              </svg>
            </div>
            <input
              type="text"
              id="postalCode"
              name="postalCode"
              className={`block w-full pl-10 pr-10 py-3 border ${error ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'} rounded-lg shadow-sm focus:outline-none focus:ring-2 transition-colors`}
              placeholder="Entrez un code postal (ex: 75001)"
              value={postalCode}
              onChange={(e) => setPostalCode(e.target.value)}
              disabled={isLoading}
            />
            {postalCode && (
              <button
                type="button"
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                onClick={() => setPostalCode('')}
                disabled={isLoading}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
          {error && (
            <motion.p 
              initial={{ opacity: 0, y: -10 }} 
              animate={{ opacity: 1, y: 0 }} 
              className="mt-2 text-sm text-red-600"
            >
              {error}
            </motion.p>
          )}
        </div>
        
        <div className="mt-6">
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full flex justify-center items-center px-4 py-3 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white ${
              isLoading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'
            } transition-colors duration-150`}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Détection en cours...
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                </svg>
                Lancer la détection
              </>
            )}
          </button>
        </div>
      </form>
      
      <div className="mt-8">
        <div className="text-gray-500 text-sm">
          <p className="font-medium mb-2">Comment ça fonctionne :</p>
          <ol className="list-decimal list-inside space-y-1 pl-1">
            <li>Entrez un code postal français valide</li>
            <li>Notre IA analyse les images satellite de la zone</li>
            <li>Les panneaux solaires sont automatiquement détectés</li>
            <li>Les données des habitants sont récupérées</li>
            <li>Un rapport Excel est généré avec toutes les informations</li>
          </ol>
        </div>
      </div>
    </div>
  );
};

export default DetectionForm;
