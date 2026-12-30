import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import { SignInPage } from './features/auth/SignInPage';
import { SystemReadinessPage } from './features/system/SystemReadinessPage';
import { SIDEBAR_NAVIGATION } from './routes/navigation';

const queryClient = new QueryClient();

const allNavItems = SIDEBAR_NAVIGATION.flatMap((section) => section.items);

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<SignInPage />} />
      {allNavItems.map((item) => (
        <Route
          key={item.path}
          path={item.path}
          element={
            <AppShell pageTitle={item.label}>
              <SystemReadinessPage moduleName={item.label} />
            </AppShell>
          }
        />
      ))}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
