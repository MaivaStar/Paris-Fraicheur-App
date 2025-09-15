import { useState, useEffect } from 'react';
import Header from './components/Header';
import FilterPanel from './components/FilterPanel';
import DataTable from './components/DataTable';
import { fetchAllData, forceRefreshData } from './services/api';
import './App.css';

function App() {
  const [data, setData] = useState({
    fontaines: [],
    espacesVerts: [],
    equipements: []
  });
  const [filteredData, setFilteredData] = useState([]);
  const [selectedDataset, setSelectedDataset] = useState(() => {
    // Récupérer le dataset sélectionné depuis le localStorage ou utiliser 'fontaines' par défaut
    return localStorage.getItem('selectedDataset') || 'fontaines';
  });
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState(() => {
    // Récupérer les filtres depuis le localStorage ou utiliser les valeurs par défaut
    const savedFilters = localStorage.getItem('filters');
    return savedFilters ? JSON.parse(savedFilters) : {
      arrondissement: '',
      search: '',
      dispo: '',
      type_objet: '',
      type: '',
      payant: '',
      type_ev: '',
      ouvert_ferme: ''
    };
  });
  const [lastUpdate, setLastUpdate] = useState(null);

  // Sauvegarder les préférences dans le localStorage à chaque changement
  useEffect(() => {
    localStorage.setItem('selectedDataset', selectedDataset);
  }, [selectedDataset]);

  useEffect(() => {
    localStorage.setItem('filters', JSON.stringify(filters));
  }, [filters]);

  // Chargement des données au montage du composant
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const allData = await fetchAllData();
        setData(allData);
        setFilteredData(allData[selectedDataset]);
        setLastUpdate(new Date());
      } catch (error) {
        console.error('Erreur lors du chargement des données:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [selectedDataset]);

  // Application des filtres quand ils changent
  useEffect(() => {
    const currentData = data[selectedDataset] || [];
    let result = [...currentData];
    
    // Filtre par arrondissement
    if (filters.arrondissement) {
      result = result.filter(item => 
        item.fields.arrondissement && 
        item.fields.arrondissement.includes(filters.arrondissement)
      );
    }
    
    // Filtre par recherche textuelle
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(item => 
        Object.values(item.fields).some(value => 
          value && value.toString().toLowerCase().includes(searchLower)
        )
      );
    }
    
    // Filtres spécifiques aux fontaines
    if (filters.dispo && selectedDataset === 'fontaines') {
      result = result.filter(item => item.fields.dispo === filters.dispo);
    }
    
    if (filters.type_objet && selectedDataset === 'fontaines') {
      result = result.filter(item => item.fields.type_objet === filters.type_objet);
    }
    
    // Filtres spécifiques aux équipements
    if (filters.type && selectedDataset === 'equipements') {
      result = result.filter(item => item.fields.type === filters.type);
    }
    
    if (filters.payant && selectedDataset === 'equipements') {
      result = result.filter(item => item.fields.payant === filters.payant);
    }
    
    // Filtres spécifiques aux espaces verts
    if (filters.type_ev && selectedDataset === 'espacesVerts') {
      result = result.filter(item => item.fields.type_ev === filters.type_ev);
    }
    
    if (filters.ouvert_ferme && selectedDataset === 'espacesVerts') {
      result = result.filter(item => item.fields.ouvert_ferme === filters.ouvert_ferme);
    }
    
    setFilteredData(result);
  }, [filters, selectedDataset, data]);

  // Gestionnaire pour changer les valeurs des filtres
  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({ ...prev, [filterName]: value }));
  };

  // Fonction pour forcer le rafraîchissement des données
  const handleRefresh = async () => {
    try {
      setLoading(true);
      const allData = await forceRefreshData();
      setData(allData);
      setFilteredData(allData[selectedDataset]);
      setLastUpdate(new Date());
    } catch (error) {
      console.error('Erreur lors du rafraîchissement des données:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Chargement des données...</div>;
  }

  return (
    <div className="app">
      <Header onRefresh={handleRefresh} lastUpdate={lastUpdate} />
      <div className="container">
        <FilterPanel 
          selectedDataset={selectedDataset}
          onDatasetChange={setSelectedDataset}
          filters={filters}
          onFilterChange={handleFilterChange}
        />
        <DataTable 
          data={filteredData}
          datasetType={selectedDataset}
        />
      </div>
    </div>
  );
}

export default App;