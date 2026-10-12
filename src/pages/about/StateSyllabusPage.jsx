import { syllabus } from '../../data/aboutPages';
import AboutLayout from '../../components/AboutLayout';
import Icon from '../../components/Icon';

export default function StateSyllabusPage() {
  return (
    <AboutLayout eyebrow={syllabus.board} intro="Curriculum, subjects and assessment from Class 1 to Class 10.">
      <p className="lead-serif reveal">{syllabus.intro}</p>
      <p className="reveal"><strong>Languages offered:</strong> {syllabus.languages.join(', ')}</p>

      <h2 className="section-title mt-5 reveal">Subjects by stage</h2>
      <div className="row g-4">
        {syllabus.stages.map((s, i) => (
          <div className="col-md-4" key={s.title}>
            <article className="info-card reveal" style={{ '--d': `${i * 80}ms` }}>
              <p className="eyebrow mb-1">{s.classes}</p>
              <h3>{s.title}</h3>
              <ul className="dot-list">{s.subjects.map((sub) => <li key={sub}>{sub}</li>)}</ul>
            </article>
          </div>
        ))}
      </div>

      <h2 className="section-title mt-5 reveal">Assessment</h2>
      <div className="row g-4">
        {syllabus.assessment.map((a, i) => (
          <div className="col-md-4" key={a.title}>
            <article className="info-card reveal" style={{ '--d': `${i * 80}ms` }}>
              <span className="feature-icon"><Icon name={a.icon} size={22} strokeWidth={1.3} /></span>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </article>
          </div>
        ))}
      </div>
    </AboutLayout>
  );
}
