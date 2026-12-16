import { ArrowDown, ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button, EmptyState, ErrorState, Loading } from '../components/UI';
import { ItemGrid } from '../components/ItemCard';
import { useToast } from '../components/Toast';
import { useItems } from '../hooks/useItems';
import { itemApi } from '../lib/items';

export default function Home() {
  const { items, loading, error, refresh, setItems } = useItems();
  const notify = useToast();
  async function favorite(item) {
    try {
      const updated = await itemApi.toggleFavorite(item);
      setItems(current => current.map(entry => entry.id === item.id ? updated : entry));
      notify(updated.favorite ? '즐겨찾기에 추가했어요.' : '즐겨찾기에서 뺐어요.');
    } catch (err) {
      notify(err.message || '즐겨찾기를 변경하지 못했어요.', 'error');
    }
  }

  return <>
    <section className="hero">
      <div className="hero-orb orb-one"/><div className="hero-orb orb-two"/>
      <div className="hero-inner">
        <div className="hero-copy">
          <div className="eyebrow"><Sparkles size={14}/> PERSONAL NOTES, ORGANIZED</div>
          <h1>기록을 모으고,<br/><em>필요할 때 찾다.</em></h1>
          <p>아이디어와 메모를 한곳에 정리하세요.<br/>분류와 검색으로 필요한 내용을 바로 찾을 수 있습니다.</p>
          <div className="hero-actions"><Button to="/items/new">기록 추가하기 <ArrowUpRight size={16}/></Button><Link to="/items" className="quiet-link">기록 보기 <ArrowRight size={15}/></Link></div>
          <div className="hero-proof"><span>검색</span><i/><span>분류</span><i/><span>수정·삭제</span></div>
        </div>
        <div className="hero-art">
          <div className="sun-stamp">✳</div>
          <div className="floating-note note-back"><span>WORK NOTE · 02</span><b>온보딩<br/>개선안</b><i>↗</i></div>
          <div className="floating-note note-front"><span>RECENT NOTE <b>01 / 04</b></span><h2>제품 개선<br/>아이디어</h2><p className="hero-note-copy">첫 화면의 핵심 행동을 하나로 줄이고, 신규 사용자의 완료율을 확인한다.</p><div className="note-sign"><span>아이디어 · 오늘</span><span>↗</span></div></div>
          <div className="art-caption">PERSONAL ARCHIVE <span>↗</span></div>
        </div>
      </div>
      <a href="#collection" className="scroll-cue"><span>RECENT NOTES</span><ArrowDown size={15}/></a>
    </section>
    <section className="collection section-wrap" id="collection">
      <div className="section-heading"><div><div className="eyebrow">YOUR ARCHIVE</div><h2>최근 기록</h2><p>최근 등록한 메모를 확인하세요.</p></div><Link to="/items" className="view-all">전체 보기 <ArrowRight size={15}/></Link></div>
      {loading ? <Loading label="기록을 불러오는 중입니다"/> : error ? <ErrorState message={error} onRetry={refresh}/> : items.length === 0 ? <EmptyState/> : <ItemGrid items={items.slice(0,3)} onFavorite={favorite}/>}
      <div className="feature-line"><span>01 <b>검색</b></span><span>02 <b>분류</b></span><span>03 <b>수정 및 삭제</b></span><p>기록을 정리하고 필요한 순간 다시 찾으세요.</p></div>
    </section>
  </>;
}
