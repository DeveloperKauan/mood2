import React,{useEffect,useState} from 'react'
import {createRoot, type Root} from 'react-dom/client'
import {GlassSelect} from '@/components/liquid-glass/glass-select'
import {sweepFrom,sweepPage} from '@/components/liquid-glass/glass-sweep'
import './glass.css'

declare global { interface Window { ProbLabOriginalGlass?: {sweep:(control:Element, change:()=>void)=>boolean}; ProbLabGlass?: {sync:()=>void;close:(opts?:any)=>void} } }
window.ProbLabOriginalGlass={sweep(control,change){
  let changed=false; const once=()=>{if(!changed){changed=true;change()}}
  // A study confirmation is deliberately faster than a sign-in page transition.
  const played=sweepPage({...sweepFrom(control,'center'),colors:['#126b4c','#22b483','#86ddab','#ecfff1'],work:Promise.resolve(),change:once,tune:{gather:180,snap:220,release:300,run:850,beat:0}})
  // Guard the result against an interrupted or unsupported browser transition.
  if(played)window.setTimeout(once,2300)
  return played
}}
const mounted=new Map<HTMLSelectElement,{root:Root;host:HTMLElement}>()
function NativeBridge({select}:{select:HTMLSelectElement}){
 const [value,setValue]=useState(select.value),[options,setOptions]=useState(()=>Array.from(select.options).map(o=>({value:o.value,label:o.textContent||o.value,disabled:o.disabled})))
 useEffect(()=>{const read=()=>{setValue(select.value);setOptions(Array.from(select.options).map(o=>({value:o.value,label:o.textContent||o.value,disabled:o.disabled})))};select.addEventListener('change',read);const mo=new MutationObserver(read);mo.observe(select,{childList:true,subtree:true,attributes:true});return()=>{mo.disconnect();select.removeEventListener('change',read)}},[select]);
 // Existing field label is kept by the workbench; supply the same accessible label to the component.
 const label=select.closest('label')?.firstChild?.textContent?.trim()||select.id
 return <GlassSelect label={label} value={value} options={options} disabled={select.disabled} tempo="quick" className="!w-full prob-real-select" onValueChange={v=>{if(v===null)return;select.value=v;setValue(v);select.dispatchEvent(new Event('change',{bubbles:true}))}}/>
}
function sync(){for(const [select,m] of mounted){if(!select.isConnected){m.root.unmount();m.host.remove();mounted.delete(select);continue;}m.root.render(<NativeBridge key={select.id} select={select}/>)}
 document.querySelectorAll<HTMLSelectElement>('.facet-filters select,.builder-filters select').forEach(select=>{if(mounted.has(select))return;const host=document.createElement('div');host.className='real-select-host';select.after(host);const root=createRoot(host);mounted.set(select,{root,host});select.dataset.originalGlass='true';select.classList.add('enhanced-select');root.render(<NativeBridge select={select}/>)});window.ProbLabGlass?.sync()}
// Keep the controls that drive the existing, tested filtering engine. The upstream components replace presentation only.
window.addEventListener('load',sync,{once:true});sync();document.addEventListener('click',e=>{if((e.target as Element).closest('#clearTrainFilters,#clearLibFilters,[data-route],[data-open],[data-consult]'))queueMicrotask(sync)})
