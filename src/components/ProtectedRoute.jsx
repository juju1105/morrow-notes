import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Loading } from './UI';

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) return <main className="page-shell"><Loading label="로그인 상태를 확인하는 중입니다"/></main>;
  return user ? children : <Navigate to="/login" replace state={{ from: location }} />;
}
