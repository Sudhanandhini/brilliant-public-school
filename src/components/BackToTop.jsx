import useScrolled from '../hooks/useScrolled';
import Icon from './Icon';

export default function BackToTop() {
  const show = useScrolled(700);
  return (
    <a href="#home" className={`to-top${show ? ' show' : ''}`} aria-label="Back to top" tabIndex={show ? 0 : -1}>
      <Icon name="arrowUp" />
    </a>
  );
}
