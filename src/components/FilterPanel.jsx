import { Filter, Droplets, Trees, MapPin } from 'lucide-react';

const FilterPanel = ({ 
  selectedDataset, 
  onDatasetChange, 
  filters, 
  onFilterChange 
}) => {
  return (
    <aside className="sidebar">
      <div className="dataset-selector">
        <h2>Type de lieu</h2>
        <div className="dataset-buttons">
          <button 
            className={selectedDataset === 'fontaines' ? 'active' : ''}
            onClick={() => onDatasetChange('fontaines')}
          >
            <Droplets size={16} />
            Fontaines
          </button>
          <button 
            className={selectedDataset === 'espacesVerts' ? 'active' : ''}
            onClick={() => onDatasetChange('espacesVerts')}
          >
            <Trees size={16} />
            Espaces Verts
          </button>
          <button 
            className={selectedDataset === 'equipements' ? 'active' : ''}
            onClick={() => onDatasetChange('equipements')}
          >
            <MapPin size={16} />
            Équipements
          </button>
        </div>
      </div>

      <div className="filters">
        <h2><Filter size={16} /> Filtres</h2>
        
        <div className="filter-group">
          <label>Arrondissement</label>
          <input 
            type="text" 
            placeholder="Ex: 75015" 
            value={filters.arrondissement}
            onChange={(e) => onFilterChange('arrondissement', e.target.value)}
          />
        </div>
        
        <div className="filter-group">
          <label>Recherche</label>
          <input 
            type="text" 
            placeholder="Nom, adresse..." 
            value={filters.search}
            onChange={(e) => onFilterChange('search', e.target.value)}
          />
        </div>
        {/* // Dans FilterPanel.jsx - Ajouter ces filtres conditionnels */}
        {selectedDataset === 'fontaines' && (
  <div className="specific-filters">
    <h3>Filtres spécifiques</h3>
    
    <div className="filter-group">
      <label>Disponibilité</label>
      <select 
        value={filters.dispo || ''}
        onChange={(e) => onFilterChange('dispo', e.target.value)}
      >
        <option value="">Toutes</option>
        <option value="OUI">Disponible</option>
        <option value="NON">Non disponible</option>
      </select>
    </div>
    
    <div className="filter-group">
      <label>Type de fontaine</label>
      <select 
        value={filters.type_objet || ''}
        onChange={(e) => onFilterChange('type_objet', e.target.value)}
      >
        <option value="">Tous les types</option>
        <option value="BORNE_FONTAINE">Borne fontaine</option>
        <option value="FONTAINE_2EN1">Fontaine 2en1</option>
        <option value="FONTAINE_TOTEM">Fontaine totem</option>
      </select>
    </div>
  </div>
)}

        {selectedDataset === 'equipements' && (
        <>
            <div className="filter-group">
            <label>Type d'équipement</label>
            <select 
                value={filters.type || ''}
                onChange={(e) => onFilterChange('type', e.target.value)}
            >
                <option value="">Tous les types</option>
                <option value="Lieux de culte">Lieux de culte</option>
                <option value="Ombrière pérenne">Ombrières</option>
                <option value="Musée">Musées</option>
                <option value="Bassin">Bassins</option>
                <option value="Brume">Brume</option>
            </select>
            </div>
            
            <div className="filter-group">
            <label>Gratuit/Payant</label>
            <select 
                value={filters.payant || ''}
                onChange={(e) => onFilterChange('payant', e.target.value)}
            >
                <option value="">Tous</option>
                <option value="Non">Gratuit</option>
                <option value="Oui">Payant</option>
            </select>
            </div>
        </>
        )}

        {selectedDataset === 'espacesVerts' && (
        <>
            <div className="filter-group">
            <label>Type d'espace</label>
            <select 
                value={filters.type_ev || ''}
                onChange={(e) => onFilterChange('type_ev', e.target.value)}
            >
                <option value="">Tous les types</option>
                <option value="Square">Square</option>
                <option value="Jardin">Jardin</option>
                <option value="Parc">Parc</option>
                <option value="Promenade">Promenade</option>
                <option value="Décorations sur la voie publique">Jardinières</option>
            </select>
            </div>
            
            <div className="filter-group">
            <label>Ouvert au public</label>
            <select 
                value={filters.ouvert_ferme || ''}
                onChange={(e) => onFilterChange('ouvert_ferme', e.target.value)}
            >
                <option value="">Tous</option>
                <option value="Oui">Ouvert</option>
                <option value="Non">Fermé</option>
            </select>
            </div>
        </>
        )}

        {/* Filtre de proximité (si géolocalisation activée) */}
        <div className="filter-group">
        <label>
            <input 
            type="checkbox" 
            checked={filters.nearby || false}
            onChange={(e) => onFilterChange('nearby', e.target.checked)}
            />
            Proche de ma position
        </label>
        </div>

        {/* Filtre par note (si implémenté) */}
        <div className="filter-group">
        <label>Note minimum</label>
        <select 
            value={filters.minRating || ''}
            onChange={(e) => onFilterChange('minRating', e.target.value)}
        >
            <option value="">Toutes notes</option>
            <option value="3">3 étoiles et +</option>
            <option value="4">4 étoiles et +</option>
            <option value="5">5 étoiles</option>
        </select>
        </div>

      </div>
    </aside>
  );
};

export default FilterPanel;