import Header from './components/Header';
import GroupIntroduction from './components/GroupIntroduction';
import CohortSection from './components/CohortSection';
import ExecutiveBoardSection from './components/ExecutiveBoardSection';
import Footer from './components/Footer';
import { cohorts, executiveBoard } from './data/groupData';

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

      {/* Executive Board Section - Ban Chủ Nhiệm */}
      <ExecutiveBoardSection members={executiveBoard} />

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;