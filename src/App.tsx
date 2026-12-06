import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import GroupIntroduction from './components/GroupIntroduction';
import VolunteerSection from './components/VolunteerSection';
import OtherActivitiesSection from './components/OtherActivitiesSection';
import CohortSection from './components/CohortSection';
import Footer from './components/Footer';
import ExecutiveBoardPage from './pages/ExecutiveBoardPage';
import { cohorts } from './data/groupData';

/** Main App component - Single page scroll layout with routing */
function App() {
  return (
    <BrowserRouter basename="/doicongtacxahoi">
      <div className="min-h-screen bg-white dark:bg-gray-950">
        <Routes>
          {/* Home page - single page layout */}
          <Route
            path="/"
            element={
              <>
                <Header />
                <GroupIntroduction />
                <VolunteerSection />
                <OtherActivitiesSection />
                {cohorts.map((cohort) => (
                  <CohortSection key={cohort.id} cohort={cohort} />
                ))}
                <Footer />
              </>
            }
          />

          {/* Executive Board page */}
          <Route path="/ban-chu-nhiem" element={<ExecutiveBoardPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;