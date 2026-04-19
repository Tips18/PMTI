import { Navigate } from 'react-router-dom';

// Redirects the legacy atlas route to the new public types index.
export function AtlasPage(): JSX.Element {
  return <Navigate replace to="/types" />;
}