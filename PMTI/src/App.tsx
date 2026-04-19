import { Navigate, Route, Routes } from 'react-router-dom';
import { AtlasPage } from './pages/AtlasPage';
import { HomePage } from './pages/HomePage';
import { QuizPage } from './pages/QuizPage';
import { ResultPage } from './pages/ResultPage';
import { TypeDetailPage } from './pages/TypeDetailPage';
import { TypesPage } from './pages/TypesPage';

// Renders the PMTI application routes for the refactored information-site layout.
export function App(): JSX.Element {
  return (
    <Routes>
      <Route element={<HomePage />} path="/" />
      <Route element={<QuizPage />} path="/quiz" />
      <Route element={<ResultPage />} path="/result" />
      <Route element={<TypesPage />} path="/types" />
      <Route element={<TypeDetailPage />} path="/types/:code" />
      <Route element={<AtlasPage />} path="/atlas" />
      <Route element={<Navigate replace to="/" />} path="*" />
    </Routes>
  );
}