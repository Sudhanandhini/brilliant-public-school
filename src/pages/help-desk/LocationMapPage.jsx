import { school } from '../../data/siteData';
import { directions } from '../../data/helpDesk';
import HelpDeskLayout from '../../components/HelpDeskLayout';
import Icon from '../../components/Icon';

export default function LocationMapPage() {
  return (
    <HelpDeskLayout intro={school.address}>
      <div className="map-frame map-large reveal">
        <iframe title={`Map showing ${school.name}`} src={school.mapEmbed} loading="lazy"
          referrerPolicy="no-referrer-when-downgrade" />
      </div>

      <div className="row g-4 mt-2">
        <div className="col-md-7">
          <article className="info-card reveal">
            <span className="feature-icon"><Icon name="map" size={22} strokeWidth={1.3} /></span>
            <h3>How to reach us</h3>
            <ul className="dot-list">{directions.landmarks.map((l) => <li key={l}>{l}</li>)}</ul>
          </article>
        </div>
        <div className="col-md-5">
          <article className="info-card reveal" style={{ '--d': '80ms' }}>
            <span className="feature-icon"><Icon name="pin" size={22} strokeWidth={1.3} /></span>
            <h3>Address</h3>
            <address>{school.address}</address>
            <a href={directions.mapsLink} target="_blank" rel="noopener noreferrer" className="btn-x btn-navy">
              Get Directions <Icon name="arrowRight" size={16} />
            </a>
          </article>
        </div>
      </div>
    </HelpDeskLayout>
  );
}
