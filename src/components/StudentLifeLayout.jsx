import { studentLifePages } from '../data/studentLife';
import InnerLayout from './InnerLayout';

const section = { label: 'Students Life', path: '/student-life', pages: studentLifePages };

/** Inner-page shell for the Students Life sub-pages. */
export default function StudentLifeLayout(props) {
  return <InnerLayout section={section} {...props} />;
}
