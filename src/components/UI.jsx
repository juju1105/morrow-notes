import { Link } from 'react-router-dom';
import { ArrowUpRight, LoaderCircle, Search, Sparkles } from 'lucide-react';
export function Button({children,to,variant='primary',className='',...props}){const cls=`button ${variant} ${className}`;return to?<Link className={cls} to={to} {...props}>{children}</Link>:<button className={cls} {...props}>{children}</button>}
export function Brand(){return <Link to="/" className="brand"><span className="brand-mark">m</span><span>morrow</span></Link>}
export function Header(){return <header className="topbar"><div className="topbar-inner"><Brand/><nav><Link to="/items">기록</Link><Link to="/about">서비스 소개</Link></nav><Button to="/items/new" className="header-cta">기록 추가 <ArrowUpRight size={15}/></Button></div></header>}
export function Loading({label='불러오는 중'}){return <div className="state-panel"><LoaderCircle className="spin" size={26}/><span>{label}</span></div>}
export function ErrorState({message,onRetry}){return <div className="state-panel error-panel"><span className="state-icon">!</span><strong>요청을 처리하지 못했습니다</strong><span>{message||'오류가 발생했습니다. 다시 시도해 주세요.'}</span>{onRetry&&<button className="text-button" onClick={onRetry}>다시 시도</button>}</div>}
export function EmptyState({search=false}){return <div className="state-panel empty-panel"><span className="empty-icon">{search?<Search size={23}/>:<Sparkles size={23}/>}</span><strong>{search?'검색 결과가 없습니다':'등록된 기록이 없습니다'}</strong><span>{search?'검색어 또는 분류를 변경해 보세요.':'새 기록을 등록해 목록을 시작하세요.'}</span><Button to="/items/new">기록 추가하기 <ArrowUpRight size={15}/></Button></div>}
export function Footer(){return <footer className="footer"><Brand/><span>개인 기록을 정리하고 다시 찾는 공간.</span><span>© 2026 morrow</span></footer>}
