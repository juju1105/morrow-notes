import { useEffect, useMemo, useRef, useState } from 'react';
import { Plus, Search, SlidersHorizontal } from 'lucide-react';
import { Button, EmptyState, ErrorState, Loading } from '../components/UI';
import { ItemGrid } from '../components/ItemCard';
import { useToast } from '../components/Toast';
import { useItems } from '../hooks/useItems';
import { itemApi } from '../lib/items';

export default function Items() {
  const { items, loading, error, refresh, setItems } = useItems();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('전체');
  const searchRef = useRef(null);
  const notify = useToast();
  const categories = ['전체', '업무', '학습', '아이디어', '문장', '기타'];
  const shown = useMemo(() => items.filter(item =>
    (filter === '전체' || item.category === filter) &&
    `${item.title} ${item.content} ${item.author}`.toLowerCase().includes(query.toLowerCase())
  ), [items, filter, query]);

  useEffect(() => {
    function onShortcut(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchRef.current?.focus();
      }
    }
    window.addEventListener('keydown', onShortcut);
    return () => window.removeEventListener('keydown', onShortcut);
  }, []);

  async function favorite(item) {
    try {
      const updated = await itemApi.toggleFavorite(item);
      setItems(current => current.map(entry => entry.id === item.id ? updated : entry));
      notify(updated.favorite ? '즐겨찾기에 추가했어요.' : '즐겨찾기에서 뺐어요.');
    } catch (err) {
      notify(err.message || '즐겨찾기를 변경하지 못했어요.', 'error');
    }
  }

  return <main className="page-shell">
    <div className="page-title-row"><div><div className="eyebrow">THE ARCHIVE</div><h1>전체 기록</h1><p>저장한 기록을 검색하고 분류해 관리하세요.</p></div><Button to="/items/new"><Plus size={16}/> 새 메모</Button></div>
    <div className="library-toolbar">
      <div className="search-box"><Search size={17}/><input ref={searchRef} value={query} onChange={event => setQuery(event.target.value)} placeholder="기록 검색" aria-label="메모 검색"/><kbd>⌘ K</kbd></div>
      <div className="filter-label"><SlidersHorizontal size={15}/><span>분류</span></div>
      <div className="filter-pills">{categories.map(category => <button key={category} className={filter === category ? 'selected' : ''} onClick={() => setFilter(category)}>{category}</button>)}</div>
      <span className="result-count">{shown.length}개의 메모</span>
    </div>
    {loading ? <Loading label="기록을 불러오는 중입니다"/> : error ? <ErrorState message={error} onRetry={refresh}/> : shown.length === 0 ? <EmptyState search={items.length > 0 || query.length > 0}/> : <ItemGrid items={shown} onFavorite={favorite}/>}
    <div className="archive-tip"><span>✦</span> 키워드나 분류를 사용해 기록을 빠르게 찾을 수 있습니다.</div>
  </main>;
}
