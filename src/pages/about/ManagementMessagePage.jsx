import { school } from '../../data/siteData';
import { management } from '../../data/aboutPages';
import AboutLayout from '../../components/AboutLayout';
import { initialsOf } from '../../components/StaffGrid';

export default function ManagementMessagePage() {
  return (
    <AboutLayout eyebrow="Secretary / President / Management" intro="A word from the people who guide our school.">
      <article className="message-card reveal">
        <header className="message-head">
          <span className="avatar-initials" aria-hidden="true">{initialsOf(management.name)}</span>
          <div>
            <h2 className="h4 mb-1">{management.name}</h2>
            <p className="message-role">{management.role} · {management.qualification}</p>
          </div>
        </header>
        <div className="principal-copy">
          <h3 className="section-title">{management.heading}</h3>
          {management.paragraphs.map((p) => <p key={p}>{p}</p>)}
          <p className="signature">
            — {management.role}, {school.name}
            <small>{management.name}</small>
          </p>
        </div>
      </article>
    </AboutLayout>
  );
}
