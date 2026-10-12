import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import HistoryPage from './pages/about/HistoryPage';
import VisionPage from './pages/about/VisionPage';
import MissionPage from './pages/about/MissionPage';
import PrincipalDeskPage from './pages/about/PrincipalDeskPage';
import ManagementMessagePage from './pages/about/ManagementMessagePage';
import StateSyllabusPage from './pages/about/StateSyllabusPage';
import FacilitiesPage from './pages/about/FacilitiesPage';
import AchievementsPage from './pages/about/AchievementsPage';
import TeachingStaffPage from './pages/about/TeachingStaffPage';
import NonTeachingStaffPage from './pages/about/NonTeachingStaffPage';
import StudentsLifePage from './pages/student-life/StudentsLifePage';
import SchoolTimingsPage from './pages/student-life/SchoolTimingsPage';
import SchoolUniformPage from './pages/student-life/SchoolUniformPage';
import SchoolPrayerPage from './pages/student-life/SchoolPrayerPage';
import TransportPage from './pages/student-life/TransportPage';
import DisciplinePolicyPage from './pages/student-life/DisciplinePolicyPage';
import RulesPage from './pages/student-life/RulesPage';
import AdmissionProcedurePage from './pages/admission/AdmissionProcedurePage';
import EarlyYearsAdmissionPage from './pages/admission/EarlyYearsAdmissionPage';
import HolidayListPage from './pages/academics/HolidayListPage';
import NewsMediaPage from './pages/academics/NewsMediaPage';
import AcademicActivitiesPage from './pages/academics/AcademicActivitiesPage';
import GalleryLevelPage from './pages/GalleryLevelPage';
import { galleryPages } from './data/galleryPages';
import SyllabusLevelPage from './pages/SyllabusLevelPage';
import { syllabusPages } from './data/syllabusPages';
import InfrastructurePage from './pages/InfrastructurePage';
import { infrastructurePages } from './data/infrastructurePages';
import FeedbackPage from './pages/help-desk/FeedbackPage';
import ContactUsPage from './pages/help-desk/ContactUsPage';
import TermsPage from './pages/help-desk/TermsPage';
import LocationMapPage from './pages/help-desk/LocationMapPage';

// The site is built for /brilliant-public-school/ (vite.config.js `base`). Use that as the
// router base when served from that folder, and '/' if a copy is served from the domain root.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
const basename = BASE && window.location.pathname.startsWith(BASE) ? BASE : '/';

export default function App() {
  return (
    <BrowserRouter basename={basename}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/about/history" element={<HistoryPage />} />
        <Route path="/about/vision" element={<VisionPage />} />
        <Route path="/about/mission" element={<MissionPage />} />
        <Route path="/about/principal-desk" element={<PrincipalDeskPage />} />
        <Route path="/about/management-message" element={<ManagementMessagePage />} />
        <Route path="/about/state-syllabus" element={<StateSyllabusPage />} />
        <Route path="/about/facilities" element={<FacilitiesPage />} />
        <Route path="/about/achievements" element={<AchievementsPage />} />
        <Route path="/about/teaching-staff" element={<TeachingStaffPage />} />
        <Route path="/about/non-teaching-staff" element={<NonTeachingStaffPage />} />
        <Route path="/student-life" element={<StudentsLifePage />} />
        <Route path="/student-life/school-timings" element={<SchoolTimingsPage />} />
        <Route path="/student-life/school-uniform" element={<SchoolUniformPage />} />
        <Route path="/student-life/school-prayer" element={<SchoolPrayerPage />} />
        <Route path="/student-life/transport" element={<TransportPage />} />
        <Route path="/student-life/discipline-policy" element={<DisciplinePolicyPage />} />
        <Route path="/student-life/rules" element={<RulesPage />} />
        <Route path="/admission" element={<AdmissionProcedurePage />} />
        <Route path="/admission/nursery-jr-kg" element={<EarlyYearsAdmissionPage />} />
        <Route path="/academics" element={<Navigate to="/academics/holiday-list" replace />} />
        <Route path="/academics/holiday-list" element={<HolidayListPage />} />
        <Route path="/academics/news-and-media" element={<NewsMediaPage />} />
        <Route path="/academics/activities" element={<AcademicActivitiesPage />} />
        <Route path="/gallery" element={<Navigate to={galleryPages[0].path} replace />} />
        {galleryPages.map((p) => (
          <Route key={p.path} path={p.path} element={<GalleryLevelPage key={p.path} />} />
        ))}
        <Route path="/syllabus" element={<Navigate to={syllabusPages[0].path} replace />} />
        {syllabusPages.map((p) => (
          <Route key={p.path} path={p.path} element={<SyllabusLevelPage key={p.path} />} />
        ))}
        <Route path="/infrastructure" element={<Navigate to={infrastructurePages[0].path} replace />} />
        {infrastructurePages.map((p) => (
          <Route key={p.path} path={p.path} element={<InfrastructurePage key={p.path} />} />
        ))}
        <Route path="/help-desk" element={<Navigate to="/help-desk/contact-us" replace />} />
        <Route path="/help-desk/feedback" element={<FeedbackPage />} />
        <Route path="/help-desk/contact-us" element={<ContactUsPage />} />
        <Route path="/help-desk/terms-and-conditions" element={<TermsPage />} />
        <Route path="/help-desk/location-map" element={<LocationMapPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
