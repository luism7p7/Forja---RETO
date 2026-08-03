import { Navigate, Route, Routes } from 'react-router-dom';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { ClientsPage } from './pages/ClientsPage';
import { CatalogPage } from './pages/CatalogPage';
import { TemplatesPage } from './pages/TemplatesPage';
import { NewDocumentPage } from './pages/NewDocumentPage';
import { DocumentPreviewPage } from './pages/DocumentPreviewPage';
import { HistoryPage } from './pages/HistoryPage';
import { Layout } from './components/layout/Layout';
import { ProtectedRoute } from './components/ProtectedRoute';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="/" element={<DashboardPage />} />
        <Route path="/clients" element={<ClientsPage />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/templates" element={<TemplatesPage />} />
        <Route path="/documents/new" element={<NewDocumentPage />} />
        <Route
          path="/documents/:id/preview"
          element={<DocumentPreviewPage />}
        />
        <Route path="/history" element={<HistoryPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
