import { useState, useEffect } from 'react';
import Header from './components/Header';
import FilterPanel from './components/FilterPanel';
import DataTable from './components/DataTable';
import Pagination from './components/Pagination';
import { fetchAllData, forceRefreshData } from './services/api';
import './App.css';

// Fonction pour calculer la distance entre deux points (formule haversine)
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Rayon de la Terre en km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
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
      categorie: '',
      ouvert_ferme: '',
      nearby: false,
      minRating: ''
    };
  });
  const [lastUpdate, setLastUpdate] = useState(null);
  const [userLocation, setUserLocation] = useState(null);
  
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

  // Demander la géolocalisation de l'utilisateur
  useEffect(() => {
    if (filters.nearby) {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            setUserLocation({
              latitude: position.coords.latitude,
              longitude: position.coords.longitude
            });
          },
          (error) => {
            console.error('Erreur de géolocalisation:', error);
            alert('Impossible d\'accéder à votre position. Veuillez vérifier les paramètres de géolocalisation.');
            setFilters(prev => ({ ...prev, nearby: false }));
          }
        );
      } else {
        alert('La géolocalisation n\'est pas supportée par votre navigateur.');
        setFilters(prev => ({ ...prev, nearby: false }));
      }
    }
  }, [filters.nearby]);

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
      result = result.filter(item => {
        if (selectedDataset === 'fontaines') {
          return item.fields.commune && item.fields.commune.includes(filters.arrondissement);
        } else if (selectedDataset === 'equipements') {
          return item.fields.arrondissement && item.fields.arrondissement.includes(filters.arrondissement);
        } else if (selectedDataset === 'espacesVerts') {
          return item.fields.adresse_codepostal && item.fields.adresse_codepostal.includes(filters.arrondissement);
        }
        return true;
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
    
    // Filtre de proximité géographique
    if (filters.nearby && userLocation) {
      result = result.filter(item => {
        let coords = null;
        
        if (selectedDataset === 'fontaines' && item.fields.geo_point_2d) {
          coords = item.fields.geo_point_2d;
        } else if (selectedDataset === 'equipements' && item.fields.geo_point_2d) {
          coords = item.fields.geo_point_2d;
        } else if (selectedDataset === 'espacesVerts' && item.fields.geom_x_y) {
          coords = item.fields.geom_x_y;
        }
        
        if (coords) {
          const distance = calculateDistance(
            userLocation.latitude,
            userLocation.longitude,
            coords[0],
            coords[1]
          );
          return distance <= 2; // Dans un rayon de 2 km
        }
        
        return false;
      });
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
      result = result.filter(item => {
        // Vérifier à la fois type_ev et categorie
        return item.fields.type_ev === filters.type_ev || 
               item.fields.categorie === filters.type_ev;
      });
    }
    
    if (filters.ouvert_ferme && selectedDataset === 'espacesVerts') {
      result = result.filter(item => item.fields.ouvert_ferme === filters.ouvert_ferme);
    }
    
    setFilteredData(result);
  }, [filters, selectedDataset, data, userLocation]);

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
          userLocation={userLocation}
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