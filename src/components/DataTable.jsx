import React from 'react';

const DataTable = ({ data, datasetType }) => {
  // Fonction utilitaire améliorée pour gérer les données manquantes
  const getDisplayValue = (item, field) => {
    if (!item.fields || !item.fields[field]) {
      return 'Non renseigné';
    }
    return item.fields[field];
  };

  // Fonction spécifique pour afficher les fontaines
  const renderFontaine = (item) => {
    return (
      <div key={item.recordid} className="result-card">
        <h3>{getDisplayValue(item, 'commune')}</h3>
        <p>
          {getDisplayValue(item, 'no_voirie_impair') && getDisplayValue(item, 'no_voirie_impair') !== 'Non renseigné' && 
            `N°${getDisplayValue(item, 'no_voirie_impair')} `}
          {getDisplayValue(item, 'no_voirie_pair') && getDisplayValue(item, 'no_voirie_pair') !== 'Non renseigné' && 
            `N°${getDisplayValue(item, 'no_voirie_pair')} `}
          {getDisplayValue(item, 'voie')}
        </p>
        <div className="details-row">
          <span className={`status ${getDisplayValue(item, 'dispo') === 'OUI' ? 'disponible' : 'indisponible'}`}>
            {getDisplayValue(item, 'dispo') === 'OUI' ? '✅ Disponible' : '❌ Indisponible'}
          </span>
          {getDisplayValue(item, 'type_objet') !== 'Non renseigné' && (
            <span className="type">{getDisplayValue(item, 'type_objet')}</span>
          )}
          {getDisplayValue(item, 'modele') !== 'Non renseigné' && (
            <span className="modele">{getDisplayValue(item, 'modele')}</span>
          )}
        </div>
        {getDisplayValue(item, 'motif_ind') !== 'Non renseigné' && (
          <p className="motif">Motif: {getDisplayValue(item, 'motif_ind')}</p>
        )}
      </div>
    );
  };

  // Fonction pour afficher les équipements
  const renderEquipement = (item) => {
    return (
      <div key={item.recordid} className="result-card">
        <h3>{getDisplayValue(item, 'nom')}</h3>
        <p>{getDisplayValue(item, 'adresse')}</p>
        <div className="details-row">
          {getDisplayValue(item, 'arrondissement') !== 'Non renseigné' && (
            <span className="arrondissement">Arr. {getDisplayValue(item, 'arrondissement')}</span>
          )}
          {getDisplayValue(item, 'type') !== 'Non renseigné' && (
            <span className="type">{getDisplayValue(item, 'type')}</span>
          )}
          {getDisplayValue(item, 'payant') !== 'Non renseigné' && (
            <span className="payant">{getDisplayValue(item, 'payant') === 'Oui' ? '💰 Payant' : '🎫 Gratuit'}</span>
          )}
        </div>
        {getDisplayValue(item, 'horaires_periode') !== 'Non renseigné' && (
          <p className="horaires">ℹ️ {getDisplayValue(item, 'horaires_periode')}</p>
        )}
      </div>
    );
  };

  // Fonction pour afficher les espaces verts
  const renderEspaceVert = (item) => {
    return (
      <div key={item.recordid} className="result-card">
        <h3>{getDisplayValue(item, 'nom_ev')}</h3>
        <p>
          {getDisplayValue(item, 'adresse_numero') && getDisplayValue(item, 'adresse_numero') !== 'Non renseigné' && 
            `${getDisplayValue(item, 'adresse_numero')} `}
          {getDisplayValue(item, 'adresse_typevoie') && getDisplayValue(item, 'adresse_typevoie') !== 'Non renseigné' && 
            `${getDisplayValue(item, 'adresse_typevoie')} `}
          {getDisplayValue(item, 'adresse_libellevoie')}
         
        </p>
        <div className="details-row">
          {getDisplayValue(item, 'adresse_codepostal') !== 'Non renseigné' && (
            <span className="adresse_codepostal">Arr. {getDisplayValue(item, 'adresse_codepostal')}</span>
          )}
          {getDisplayValue(item, 'type_ev') !== 'Non renseigné' && (
            <span className="type">{getDisplayValue(item, 'type_ev')}</span>
          )}
          {getDisplayValue(item, 'ouvert_ferme') !== 'Non renseigné' && (
            <span className="status">{getDisplayValue(item, 'ouvert_ferme') === 'Oui' ? '✅ Ouvert' : '❌ Fermé'}</span>
          )}
        </div>
        {getDisplayValue(item, 'categorie') !== 'Non renseigné' && (
          <p className="categorie">Catégorie: {getDisplayValue(item, 'categorie')}</p>
        )}
        {getDisplayValue(item, 'surface_totale_reelle') !== 'Non renseigné' && (
        <p className="surface">
            📏 Surface totale: {getDisplayValue(item, 'surface_totale_reelle')} m²
            {getDisplayValue(item, 'surface_horticole') !== 'Non renseigné' && 
            getDisplayValue(item, 'surface_horticole') !== getDisplayValue(item, 'surface_totale_reelle') && (
                <span> (dont {getDisplayValue(item, 'surface_horticole')} m² horticoles)</span>
            )
            }
        </p>
)}
      </div>
    );
  };

  return (
    <main className="main-content">
      <div className="results-header">
        <h2>
          {datasetType === 'fontaines' ? 'Fontaines à boire' : 
           datasetType === 'espacesVerts' ? 'Espaces Verts' : 
           'Équipements et Activités'}
        </h2>
        <span className="results-count">{data.length} résultat(s)</span>
      </div>

      <div className="results-list">
        {data.length > 0 ? (
          data.map((item) => {
            if (datasetType === 'fontaines') return renderFontaine(item);
            if (datasetType === 'equipements') return renderEquipement(item);
            if (datasetType === 'espacesVerts') return renderEspaceVert(item);
            return null;
          })
        ) : (
          <div className="no-results">
            Aucun résultat trouvé avec les filtres actuels.
          </div>
        )}
      </div>
    </main>
  );
};

export default DataTable;