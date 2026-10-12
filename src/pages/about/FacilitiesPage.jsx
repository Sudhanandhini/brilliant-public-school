import { facilities } from '../../data/siteData';
import AboutLayout from '../../components/AboutLayout';
import Img from '../../components/Img';
import Icon from '../../components/Icon';

export default function FacilitiesPage() {
  return (
    <AboutLayout intro="Thoughtfully designed spaces where students study, experiment, read, perform and play in safety and comfort.">
      <div className="row g-4">
        {facilities.map((f, i) => (
          <div className="col-sm-6 col-xl-4" key={f.title}>
            <article className="info-card has-media reveal" style={{ '--d': `${(i % 3) * 80}ms` }}>
              <div className="img-wrap info-media">
                <Img src={f.image.src} alt={f.image.alt} maxW={800} sizes="(min-width: 1200px) 22vw, (min-width: 576px) 45vw, 90vw" />
              </div>
              <div className="info-body">
                <h3><Icon name={f.icon} size={20} strokeWidth={1.5} />{f.title}</h3>
                <p>{f.text}</p>
              </div>
            </article>
          </div>
        ))}
      </div>
    </AboutLayout>
  );
}
