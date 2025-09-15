// URLs des APIs Open Data Paris
const API_URLS = {
    fontaines: "https://opendata.paris.fr/api/records/1.0/search/?dataset=fontaines-a-boire&q=&rows=100",
    espacesVerts: "https://opendata.paris.fr/api/records/1.0/search/?dataset=espaces_verts&q=&rows=100",
    equipements: "https://opendata.paris.fr/api/records/1.0/search/?dataset=ilots-de-fraicheur-equipements-activites&q=&rows=100"
  };
  
  // Fonction pour récupérer les données
  export const fetchData = async (dataset) => {
    try {
      const response = await fetch(API_URLS[dataset]);
      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }
      const data = await response.json();
      return data.records;
    } catch (error) {
      console.error(`Erreur lors de la récupération des ${dataset}:`, error);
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