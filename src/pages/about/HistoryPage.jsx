import { school } from '../../data/siteData';
import historyPhoto from '../../school.jpg';
import { milestones } from '../../data/aboutPages';
import AboutLayout from '../../components/AboutLayout';
import Img from '../../components/Img';

export default function HistoryPage() {
  const years = new Date().getFullYear() - school.established;

  return (
    <AboutLayout intro={`More than ${years} years of shaping confident learners and responsible citizens.`}>
      <div className="row align-items-center g-4 g-lg-5 mb-5">
        <div className="col-md-6">
          <p className="eyebrow reveal">Since {school.established}</p>
          <h2 className="section-title reveal">A legacy of learning, values and growth</h2>
          <p className="lead-serif reveal">
            For more than {years} years, {school.name} has been shaping confident learners and responsible citizens.
          </p>
          <p className="text-muted-x reveal">
            What began as a vision for meaningful education has grown into a vibrant school community where children are
            encouraged to ask questions, develop discipline and discover their own strengths.
          </p>
        </div>
        <div className="col-md-6">
          <div className="inner-figure img-wrap reveal">
            <Img src={historyPhoto} alt="Young student thinking while writing in class" sizes="(min-width: 992px) 35vw, 100vw" />
          </div>
        </div>
      </div>

      <p className="eyebrow reveal">Our Journey</p>
      <h2 className="section-title reveal">Milestones that shaped our school</h2>
      <ol className="timeline">
        {milestones.map((m, i) => (
          <li key={m.year} className="reveal" style={{ '--d': `${i * 80}ms` }}>
            <span className="timeline-year">{m.year}</span>
            <div>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </AboutLayout>
  );
}
