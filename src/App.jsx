import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import AboutPage from './pages/AboutPage.jsx';
import EducationPage from './pages/EducationPage.jsx';
import ProjectsPage from './pages/ProjectsPage.jsx';
import Experience from './pages/Experience.jsx';
import ContactPage from './pages/ContactPage.jsx';

function App() {
  return (
    <div className="min-h-screen bg-[#05012a] text-white font-poppins">
      <Navbar />
      <main className="pt-[70px]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/education" element={<EducationPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;

