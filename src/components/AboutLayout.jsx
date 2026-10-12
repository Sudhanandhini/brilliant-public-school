import { aboutPages } from '../data/aboutPages';
import InnerLayout from './InnerLayout';

const section = { label: 'About Us', path: '/about', pages: aboutPages };

/** Inner-page shell for the About Us sub-pages. */
export default function AboutLayout(props) {
  return <InnerLayout section={section} {...props} />;
}
