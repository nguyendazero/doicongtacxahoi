import Header from './components/Header';
import GroupIntroduction from './components/GroupIntroduction';
import CohortSection from './components/CohortSection';
import Footer from './components/Footer';
import { cohorts } from './data/groupData';

/** Main App component - Single page scroll layout */
function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Header - Hero section */}
      <Header />

      {/* Group Introduction */}
      <GroupIntroduction />

      {/* Cohort Sections - 5 khóa */}
      {cohorts.map((cohort) => (
        <CohortSection key={cohort.id} cohort={cohort} />
      ))}

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;