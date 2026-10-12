import { admissionPages } from '../data/admission';
import InnerLayout from './InnerLayout';

const section = { label: 'Admission', path: '/admission', pages: admissionPages };

/** Inner-page shell for the Admission sub-pages. */
export default function AdmissionLayout(props) {
  return <InnerLayout section={section} {...props} />;
}
