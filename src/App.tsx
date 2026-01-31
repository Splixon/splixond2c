import { BrowserRouter, Routes, Route } from 'react-router-dom';
import CandidateApp from './CandidateApp';
import EmployerApp from '@/App';

export default function MainApp() {
  // Determine view based on URL path start
  // This allows us to use basename="/employer" for the sub-app without rewriting its routes
  const isEmployerView = window.location.pathname.startsWith('/employer');

  // Effect to manage theme class on body/html based on view
  if (isEmployerView) {
    document.documentElement.classList.remove('dark');
    document.documentElement.style.colorScheme = 'light';
    document.body.classList.add('employer-view');
    document.body.classList.remove('candidate-view');
  } else {
    // Candidate View Logic
    document.body.classList.add('candidate-view');
    document.body.classList.remove('employer-view');

    // ThemeProvider in CandidateApp handles the .dark class, 
    // but ensure we don't have lingering styles if switching back
  }

  if (isEmployerView) {
    return (
      <BrowserRouter basename="/employer">
        <EmployerApp />
      </BrowserRouter>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/*" element={<CandidateApp />} />
      </Routes>
    </BrowserRouter>
  );
}
