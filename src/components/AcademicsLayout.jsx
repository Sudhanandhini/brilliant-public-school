import { academicsPages } from '../data/academicsPages';
import InnerLayout from './InnerLayout';

// '/academics' redirects to the first page (see App.jsx)
const section = { label: 'Academics', path: '/academics', pages: academicsPages };

/** Inner-page shell for the Academics sub-pages. */
export default function AcademicsLayout(props) {
  return <InnerLayout section={section} {...props} />;
}
