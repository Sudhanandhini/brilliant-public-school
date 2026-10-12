import { helpDeskPages } from '../data/helpDesk';
import InnerLayout from './InnerLayout';

// '/help-desk' redirects to Contact Us (see App.jsx)
const section = { label: 'Help Desk', path: '/help-desk', pages: helpDeskPages };

/** Inner-page shell for the Help Desk sub-pages. */
export default function HelpDeskLayout(props) {
  return <InnerLayout section={section} {...props} />;
}
