import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';

export default function RequireAdmin({ children }) {
  const [state, setState] = useState('checking');   // checking | yes | no

  useEffect(() => {
    fetch('/api/admin/me.php', { credentials: 'same-origin' })
      .then((res) => setState(res.ok ? 'yes' : 'no'))
      .catch(() => setState('no'));
  }, []);

  if (state === 'checking') return <p>Checking…</p>;
  if (state === 'no') return <Navigate to="/admin/login" replace />;
  return children;
}