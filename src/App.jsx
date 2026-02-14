import React, { useState } from 'react';
import Layout from './components/layout/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import LearningHub from './pages/LearningHub';
import Roadmap from './pages/Roadmap';
import ScreeningTest from './pages/ScreeningTest';
import ModuleDetail from './pages/ModuleDetail';

function App() {
  const [user, setUser] = useState(null);
  const [currentView, setCurrentView] = useState('learning'); // Default to Learning Hub
  const [studentLevel, setStudentLevel] = useState('beginner');
  const [selectedModule, setSelectedModule] = useState(null);
  const [analysisResults, setAnalysisResults] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleTestCompletion = (results) => {
    setStudentLevel(results.level);
    setAnalysisResults(results.analysis);
    setCurrentView('roadmap');
  };

  const handleModuleClick = (moduleId) => {
    setSelectedModule(moduleId);
    setCurrentView('module_detail');
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard />;
      case 'learning': return <LearningHub onModuleSelect={handleModuleClick} />;
      case 'module_detail': return <ModuleDetail moduleId={selectedModule} onBack={() => setCurrentView('learning')} />;
      case 'roadmap': return <Roadmap level={studentLevel} analysis={analysisResults} />;
      case 'screening': return <ScreeningTest onComplete={handleTestCompletion} />;
      default: return <LearningHub onModuleSelect={handleModuleClick} />;
    }
  };

  return (
    <Layout activeTab={currentView} setActiveTab={setCurrentView}>
      {renderContent()}
    </Layout>
  );
}

export default App;
