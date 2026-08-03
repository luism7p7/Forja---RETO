import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Button } from '../ui/Button';

export function Navbar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <header className="flex h-14 items-center justify-between border-b border-ink-200 bg-white px-4">
      <span className="text-base font-semibold text-ink-900">
        <span className="text-brand-600">Forja</span> AI Studio
      </span>
      <Button variant="secondary" onClick={handleLogout}>
        Cerrar sesión
      </Button>
    </header>
  );
}
