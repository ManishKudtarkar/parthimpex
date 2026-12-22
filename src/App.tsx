import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ThemeProvider } from './components/ThemeContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingCTAs } from './components/FloatingCTAs';
import { ReadinessQuizModal } from './components/ReadinessQuizModal';
import { ChecklistModal } from './components/ChecklistModal';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);
  return null;
}

function AppShell() {
  const [quizOpen, setQuizOpen] = useState(false);
  const [checklistOpen, setChecklistOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-page text-primary">
      <ScrollToTop />
      <Header onOpenQuiz={() => setQuizOpen(true)} />
      <main className="flex-1 relative z-0">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onOpenQuiz={() => setQuizOpen(true)}
                onOpenChecklist={() => setChecklistOpen(true)}
              />
            }
          />
          <Route
            path="/services"
            element={<ServicesPage onOpenQuiz={() => setQuizOpen(true)} />}
          />
          <Route
            path="/how-it-works"
            element={<HowItWorksPage onOpenQuiz={() => setQuizOpen(true)} />}
          />
          <Route
            path="/resources"
            element={<ResourcesPage onOpenChecklist={() => setChecklistOpen(true)} />}
          />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <FloatingCTAs />
      <ReadinessQuizModal open={quizOpen} onClose={() => setQuizOpen(false)} />
      <ChecklistModal open={checklistOpen} onClose={() => setChecklistOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </ThemeProvider>
  );
}
