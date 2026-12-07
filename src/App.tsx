import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import NavBar from './components/NavBar';
import Header from './components/Header';
import GroupIntroduction from './components/GroupIntroduction';
import VolunteerSection from './components/VolunteerSection';
import OtherActivitiesSection from './components/OtherActivitiesSection';
import TimelineSection from './components/TimelineSection';
import WishWallSection from './components/WishWallSection';
import CohortSection from './components/CohortSection';
import Footer from './components/Footer';
import ExecutiveBoardPage from './pages/ExecutiveBoardPage';
import GalleryPage from './pages/GalleryPage';
import { cohorts } from './data/groupData';

/** Tự động cuộn tới section khi URL có hash (điều hướng từ trang khác) */
function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 });
      return;
    }

    const id = hash.slice(1);
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);

    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}

/** Main App component - Single page scroll layout with routing */
function App() {
  return (
    <BrowserRouter basename="/doicongtacxahoi">
      <div className="min-h-screen bg-white dark:bg-gray-950">
        <NavBar />
        <ScrollToHash />
        <Routes>
          {/* Home page - single page layout */}
          <Route
            path="/"
            element={
              <>
                <Header />
                <GroupIntroduction />
                <WishWallSection />
                <VolunteerSection />
                <OtherActivitiesSection />
                <TimelineSection />
                {cohorts.map((cohort) => (
                  <CohortSection key={cohort.id} cohort={cohort} />
                ))}
                <Footer />
              </>
            }
          />

          {/* Executive Board page */}
          <Route path="/ban-chu-nhiem" element={<ExecutiveBoardPage />} />

          {/* Gallery page */}
          <Route path="/thu-vien-anh" element={<GalleryPage />} />

          {/* Path không tồn tại (vd. /abc): quay về trang chủ thay vì trang trắng */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;