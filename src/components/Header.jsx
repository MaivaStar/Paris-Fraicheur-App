import { Trees, Droplets, MapPin, RefreshCw } from 'lucide-react';

const Header = ({ onRefresh, lastUpdate }) => {
  return (
    <header className="header">
      <div className="header-content">
        <h1>
          <span className="icon-group">
            <Trees className="icon" />
            <Droplets className="icon" />
            <MapPin className="icon" />
          </span>
          Îlots de Fraîcheur Parisiens
        </h1>
        <p>Trouvez des endroits frais à Paris pour échapper à la chaleur</p>
        
        <div className="header-actions">
          <button onClick={onRefresh} className="refresh-button">
            <RefreshCw size={16} />
            Actualiser les données
          </button>
          {lastUpdate && (
            <span className="last-update">
              Dernière mise à jour: {lastUpdate.toLocaleTimeString()}
            </span>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;