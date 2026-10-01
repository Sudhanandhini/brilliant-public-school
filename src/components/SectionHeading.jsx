export default function SectionHeading({ id, eyebrow, title, intro, center = false, light = false }) {
  return (
    <div className={`section-heading reveal${center ? ' is-center' : ''}${light ? ' is-light' : ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id} className="section-title">{title}</h2>
      {center && <span className="ornament" aria-hidden="true"><i /></span>}
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  );
}
