import Img from './Img';

export const initialsOf = (name) =>
  name.replace(/^(Dr|Mr|Mrs|Ms)\.\s*/, '').split(' ').map((w) => w[0]).join('').slice(0, 2);

/** Card grid of staff members. `detail(member)` returns the secondary line; `photo` is optional. */
export default function StaffGrid({ staff, detail }) {
  return (
    <div className="row g-4">
      {staff.map((s, i) => (
        <div className="col-6 col-md-4 col-xl-3" key={s.name}>
          <article className="staff-card reveal" style={{ '--d': `${(i % 4) * 70}ms` }}>
            <div className="staff-photo">
              {s.photo
                ? <Img src={s.photo} alt={s.name} maxW={480} sizes="(min-width: 1200px) 16vw, 45vw" />
                : <span className="avatar-initials" aria-hidden="true">{initialsOf(s.name)}</span>}
            </div>
            <h3>{s.name}</h3>
            <p className="staff-role">{s.role}</p>
            <p className="staff-detail">{detail(s)}</p>
          </article>
        </div>
      ))}
    </div>
  );
}
