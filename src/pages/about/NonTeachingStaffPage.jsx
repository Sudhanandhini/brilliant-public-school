import { nonTeachingStaff } from '../../data/aboutPages';
import AboutLayout from '../../components/AboutLayout';
import StaffGrid from '../../components/StaffGrid';

export default function NonTeachingStaffPage() {
  return (
    <AboutLayout eyebrow="Our Team" intro="The people behind the scenes who keep our school running safely and smoothly.">
      <StaffGrid staff={nonTeachingStaff} detail={(s) => s.dept} />
    </AboutLayout>
  );
}
