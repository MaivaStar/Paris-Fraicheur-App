import { useState, useEffect } from 'react';
import Header from './components/Header';
import FilterPanel from './components/FilterPanel';
import DataTable from './components/DataTable';
import { fetchAllData } from './services/api';
import './App.css';

function App() {
  const [data, setData] = useState({
    fontaines: [],
    espacesVerts: [],
    equipements: []
  });
  const [filteredData, setFilteredData] = useState([]);
  const [selectedDataset, setSelectedDataset] = useState('fontaines');
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    arrondissement: '',
    search: ''
  });

  // Chargement des données au montage du composant
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const allData = await fetchAllData();
        setData(allData);
        setFilteredData(allData.fontaines);
      } catch (error) {
        console.error('Erreur lors du chargement des données:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Application des filtres quand ils changent
  useEffect(() => {
    const currentData = data[selectedDataset] || [];
    let result = [...currentData];
    
    // Filtre par arrondissement
    if (filters.arrondissement) {
      result = result.filter(item => 
        item.fields.arrondissement && 
        item.fields.arrondissement.includes(filters.arrondissement)|| item.fields.adresse_codepostale && item.fields.adresse_codepostale.includes(filters.arrondissement)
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
  
  // Gestionnaire de changement de filtre
  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({ ...prev, [filterName]: value }));
  };

  if (loading) {
    return <div className="loading">Chargement des données...</div>;
  }

  return (
    <div className="app">
      <Header />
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