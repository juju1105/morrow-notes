import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Login() {
  const { user, configured, signIn, signUp } = useAuth();
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const destination = location.state?.from?.pathname || '/items';
  if (user) return <Navigate to={destination} replace/>;

  async function submit(event) {
    event.preventDefault(); setError(''); setMessage('');
    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email)) return setError('올바른 이메일 주소를 입력해 주세요.');
    if (password.length < 6) return setError('비밀번호는 6자 이상 입력해 주세요.');
    setPending(true);
    try {
      const { data, error: authError } = mode === 'login'
        ? await signIn(email.trim(), password)
        : await signUp(email.trim(), password);
      if (authError) throw authError;
      if (mode === 'signup' && !data.session) {
        setMessage('가입 확인 이메일을 보냈습니다. 이메일 인증 후 로그인해 주세요.');
      } else navigate(destination, { replace: true });
    } catch (err) { setError(err.message || '요청을 처리하지 못했습니다.'); }
    finally { setPending(false); }
  }

  return <main className="page-shell auth-page"><section className="auth-card">
    <div className="eyebrow">MORROW ACCOUNT</div>
    <h1>{mode === 'login' ? '다시 만나 반가워요' : '계정을 만들어 보세요'}</h1>
    <p>로그인하면 나만의 기록을 안전하게 관리할 수 있습니다.</p>
    {configured ? <form onSubmit={submit} noValidate>
      <label className="field-label">이메일<input type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="name@example.com"/></label>
      <label className="field-label">비밀번호<input type="password" autoComplete={mode==='login'?'current-password':'new-password'} value={password} onChange={e=>setPassword(e.target.value)} placeholder="6자 이상"/></label>
      {error && <div className="form-request-error" role="alert">{error}</div>}
      {message && <div className="auth-message" role="status">{message}</div>}
      <button className="button primary auth-submit" disabled={pending}>{pending?'처리 중…':mode==='login'?'로그인':'회원가입'}</button>
      <button type="button" className="text-button auth-switch" onClick={()=>{setMode(mode==='login'?'signup':'login');setError('');setMessage('')}}>{mode==='login'?'처음 방문하셨나요? 회원가입':'이미 계정이 있나요? 로그인'}</button>
    </form> : <div className="form-request-error">Supabase 환경변수가 없어 인증을 사용할 수 없습니다. .env 설정을 확인해 주세요.</div>}
    <Link className="auth-back" to="/about">서비스 소개 보기</Link>
  </section></main>;
}
