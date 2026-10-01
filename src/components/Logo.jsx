import logo from '../logo.png';

/** School logo (src/logo.png). Decorative here — the school name is shown beside it. */
export default function Logo({ className = '' }) {
  return <img className={className} src={logo} alt="" width="402" height="394" decoding="async" />;
}
