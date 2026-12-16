import { supabase } from './supabase';
const KEY = 'morrow-items-v2';
const seed = [
 {id:'seed-1',title:'제품 개선 아이디어',content:'첫 화면의 핵심 행동을 하나로 줄이고, 신규 사용자의 완료율을 확인한다.',author:'기획 회의',category:'아이디어',color:'blue',created_at:'2026-12-15T08:00:00.000Z',favorite:true},
 {id:'seed-2',title:'리서치 참고 링크',content:'사용자 인터뷰 결과와 경쟁 서비스 분석 자료를 다음 기획안에 반영한다.',author:'리서치',category:'업무',color:'lavender',created_at:'2026-12-14T08:00:00.000Z',favorite:false},
 {id:'seed-3',title:'React 복습',content:'상태는 해당 값을 사용하는 가장 가까운 공통 부모에 두고 props로 전달한다.',author:'프론트엔드 학습',category:'학습',color:'sage',created_at:'2026-12-13T08:00:00.000Z',favorite:true},
 {id:'seed-4',title:'회의 액션 아이템',content:'다음 배포 전에 오류 상태 문구와 모바일 검색 동작을 확인한다.',author:'주간 회의',category:'업무',color:'peach',created_at:'2026-12-12T08:00:00.000Z',favorite:false}
];
function localRead(){ try { const data=JSON.parse(localStorage.getItem(KEY)); if(data) return data; localStorage.setItem(KEY,JSON.stringify(seed)); return seed; } catch { return seed; } }
function localWrite(items){localStorage.setItem(KEY,JSON.stringify(items));}
export const itemApi={
 async list(){ if(supabase){const {data,error}=await supabase.from('items').select('*').order('created_at',{ascending:false});if(error)throw error;return data||[]} return localRead().sort((a,b)=>new Date(b.created_at)-new Date(a.created_at));},
 async get(id){if(supabase){const {data,error}=await supabase.from('items').select('*').eq('id',id).single();if(error)throw error;return data} const item=localRead().find(x=>x.id===id);if(!item)throw new Error('기록을 찾을 수 없습니다.');return item;},
 async create(values){if(supabase){const {data,error}=await supabase.from('items').insert(values).select().single();if(error)throw error;return data} const item={...values,id:crypto.randomUUID(),created_at:new Date().toISOString(),favorite:false};localWrite([item,...localRead()]);return item;},
 async update(id,values){if(supabase){const {data,error}=await supabase.from('items').update(values).eq('id',id).select().single();if(error)throw error;return data} const next=localRead().map(x=>x.id===id?{...x,...values}:x);localWrite(next);return next.find(x=>x.id===id);},
 async remove(id){if(supabase){const {error}=await supabase.from('items').delete().eq('id',id);if(error)throw error;return}localWrite(localRead().filter(x=>x.id!==id));},
 async toggleFavorite(item){return this.update(item.id,{favorite:!item.favorite});}
};
