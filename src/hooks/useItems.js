import { useCallback, useEffect, useState } from 'react';
import { itemApi } from '../lib/items';
export function useItems(){
 const [items,setItems]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState('');
 const refresh=useCallback(async()=>{setLoading(true);setError('');try{setItems(await itemApi.list())}catch(e){setError(e.message||'메모를 불러오지 못했어요.')}finally{setLoading(false)}},[]);
 useEffect(()=>{refresh()},[refresh]);
 return {items,loading,error,refresh,setItems};
}
export function useItem(id){const [item,setItem]=useState(null),[loading,setLoading]=useState(true),[error,setError]=useState('');useEffect(()=>{let live=true;setLoading(true);setError('');itemApi.get(id).then(x=>live&&setItem(x)).catch(e=>live&&setError(e.message||'메모를 불러오지 못했어요.')).finally(()=>live&&setLoading(false));return()=>{live=false}},[id]);return{item,loading,error,setItem}}
