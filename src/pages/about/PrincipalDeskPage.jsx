import { school, images, principal } from '../../data/siteData';
import AboutLayout from '../../components/AboutLayout';
import Img from '../../components/Img';

export default function PrincipalDeskPage() {
  return (
    <AboutLayout intro="A message to our students, parents and well-wishers.">
      <div className="row g-4 g-lg-5">
        {/* <div className="col-md-5">
          <figure className="principal-frame reveal">
            <div className="img-wrap">
              <Img src={images.principal.src} alt={images.principal.alt} maxW={800} sizes="(min-width: 992px) 30vw, 90vw" />
            </div>
            <figcaption className="principal-plaque">
              <span className="plaque-name">{principal.name}</span>
              <span className="plaque-role">{principal.title} · {principal.qualification}</span>
            </figcaption>
          </figure>
        </div> */}
        <div className="col-md-12">
          <div className="principal-copy">
            <span className="quote-mark reveal" aria-hidden="true">“</span>
            <h2 className="section-title reveal">Every Child Has the Potential to Make a Difference</h2>
            <p className="dropcap reveal">
              Education, at its best, does more than prepare children for examinations. It prepares them for life.
              At {school.name}, we believe that knowledge and character must grow together, and that a school's
              true measure is the kind of people its students become.
            </p>
            <p className="reveal">
              Our teachers set high standards and support every child in reaching them. We value discipline not as
              restriction, but as the foundation of freedom: the habit of doing what is right, even when no one is
              watching. Alongside rigorous academics, we nurture curiosity, compassion and the confidence to lead.
            </p>
            <p className="reveal">
              The world our students will inherit is changing quickly. We prepare them to meet it with clear thinking,
              strong values and a lifelong love of learning. I warmly invite you to visit our campus and see our
              community for yourself.
            </p>
            <p className="signature reveal">
              — {principal.title}, {school.name}
              <small>{principal.name}</small>
            </p>
          </div>
        </div>
      </div>
    </AboutLayout>
  );
}
