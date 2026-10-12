import { teachingStaff } from '../../data/aboutPages';
import AboutLayout from '../../components/AboutLayout';
import StaffGrid from '../../components/StaffGrid';

export default function TeachingStaffPage() {
  return (
    <AboutLayout eyebrow="Our Team" intro="Qualified teachers who mentor as much as they teach.">
      <StaffGrid staff={teachingStaff} detail={(s) => `${s.subject} · ${s.qualification}`} />
    </AboutLayout>
  );
}
