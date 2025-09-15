import { Trees, Droplets, MapPin } from 'lucide-react';

const Header = () => {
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
      </div>
    </header>
  );
};

export default Header;