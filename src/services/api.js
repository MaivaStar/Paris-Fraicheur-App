// URLs des APIs Open Data Paris
const API_URLS = {
    fontaines: "https://opendata.paris.fr/api/records/1.0/search/?dataset=fontaines-a-boire&q=&rows=100",
    espacesVerts: "https://opendata.paris.fr/api/records/1.0/search/?dataset=espaces_verts&q=&rows=100",
    equipements: "https://opendata.paris.fr/api/records/1.0/search/?dataset=ilots-de-fraicheur-equipements-activites&q=&rows=100"
  };
  
  // Durée de validité du cache (1 heure)
  const CACHE_DURATION = 60 * 60 * 1000;
  
  // Fonction pour récupérer les données avec cache
  export const fetchData = async (dataset) => {
    const cacheKey = `paris-data-${dataset}`;
    const now = Date.now();
    
    // Vérifier si des données en cache sont disponibles et encore valides
    const cachedData = localStorage.getItem(cacheKey);
    
    if (cachedData) {
      const { data, timestamp } = JSON.parse(cachedData);
      if (now - timestamp < CACHE_DURATION) {
        console.log(`Utilisation des données en cache pour ${dataset}`);
        return data;
      }
    }
    
    try {
      console.log(`Récupération des données en temps réel pour ${dataset}`);
      const response = await fetch(API_URLS[dataset]);
      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }
      const data = await response.json();
      const records = data.records;
      
      // Mettre en cache les nouvelles données
      localStorage.setItem(cacheKey, JSON.stringify({
        data: records,
        timestamp: now
      }));
      
      return records;
    } catch (error) {
      console.error(`Erreur lors de la récupération des ${dataset}:`, error);
      
      // En cas d'erreur, essayer de retourner les données en cache même si expirées
      if (cachedData) {
        const { data } = JSON.parse(cachedData);
        console.log(`Utilisation des données en cache (expirées) pour ${dataset} en raison d'une erreur`);
        return data;
      }
      
      return [];
    }
  };
  
  // Fonction pour récupérer tous les datasets
  export const fetchAllData = async () => {
    try {
      const [fontaines, espacesVerts, equipements] = await Promise.all([
        fetchData('fontaines'),
        fetchData('espacesVerts'),
        fetchData('equipements')
      ]);
      
      return { fontaines, espacesVerts, equipements };
    } catch (error) {
      console.error('Erreur lors du chargement des données:', error);
      return { fontaines: [], espacesVerts: [], equipements: [] };
    }
  };
  
  // Fonction pour forcer le rafraîchissement des données (ignorer le cache)
  export const forceRefreshData = async () => {
    // Supprimer les données en cache pour forcer un rechargement
    localStorage.removeItem('paris-data-fontaines');
    localStorage.removeItem('paris-data-espacesVerts');
    localStorage.removeItem('paris-data-equipements');
    
    return await fetchAllData();
  };