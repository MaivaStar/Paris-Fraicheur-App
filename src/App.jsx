import { useState, useEffect } from 'react';
import Header from './components/Header';
import FilterPanel from './components/FilterPanel';
import DataTable from './components/DataTable';
import Pagination from './components/Pagination';
import { fetchAllData, forceRefreshData } from './services/api';
import './App.css';

// Fonctions utilitaires pour normaliser les arrondissements
function normalizeArrondissementFilter(filterValue) {
  const digits = filterValue.replace(/\D/g, '');
  let twoDigits = digits.slice(-2);
  if (twoDigits.length === 1) {
    twoDigits = '0' + twoDigits;
  }
  return twoDigits;
}

function getArrondissementValue(item, datasetType) {
  if (!item.fields) return null;
  switch (datasetType) {
    case 'fontaines':
      return item.fields.commune;
    case 'equipements':
      return item.fields.arrondissement;
    case 'espacesVerts':
      return item.fields.adresse_codepostal || item.fields.arrondissement;
    default:
      return null;
  }
}

function normalizeArrondissementValue(value, datasetType) {
  if (!value) return null;
  switch (datasetType) {
    case 'fontaines':
      const match = value.match(/\b(\d+)(?:ER|EME)?\s*ARRONDISSEMENT\b/i);
      if (match) {
        const num = match[1];
        return num.padStart(2, '0');
      }
      return null;
    case 'equipements':
    case 'espacesVerts':
      const digits = value.replace(/\D/g, '');
      return digits.slice(-2).padStart(2, '0');
    default:
      return null;
  }
}

function App() {
  const [data, setData] = useState({
    fontaines: [],
    espacesVerts: [],
    equipements: []
  });
  const [filteredData, setFilteredData] = useState([]);
  const [selectedDataset, setSelectedDataset] = useState(() => {
    return localStorage.getItem('selectedDataset') || 'fontaines';
  });
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState(() => {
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
  
  // États pour la pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Sauvegarder les préférences dans le localStorage
  useEffect(() => {
    localStorage.setItem('selectedDataset', selectedDataset);
  }, [selectedDataset]);

  useEffect(() => {
    localStorage.setItem('filters', JSON.stringify(filters));
  }, [filters]);

  // Réinitialiser la pagination quand les données filtrées changent
  useEffect(() => {
    setCurrentPage(1);
  }, [filteredData]);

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
    
    // Filtre par arrondissement (pour tous les datasets)
    if (filters.arrondissement) {
      const normalizedFilter = normalizeArrondissementFilter(filters.arrondissement);
      result = result.filter(item => {
        const arrondissementValue = getArrondissementValue(item, selectedDataset);
        if (!arrondissementValue) return false;
        const normalizedValue = normalizeArrondissementValue(arrondissementValue, selectedDataset);
        return normalizedValue === normalizedFilter;
      });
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

  // Calcul des données à afficher pour la page courante
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);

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
        <div className="main-content-wrapper">
          <DataTable 
            data={currentItems}
            datasetType={selectedDataset}
            totalItems={filteredData.length}
            currentPage={currentPage}
            itemsPerPage={itemsPerPage}
          />
          <Pagination
            currentPage={currentPage}
            totalItems={filteredData.length}
            itemsPerPage={itemsPerPage}
            onPageChange={setCurrentPage}
            onItemsPerPageChange={setItemsPerPage}
          />
        </div>
      </div>
    </div>
  );
}

export default App;