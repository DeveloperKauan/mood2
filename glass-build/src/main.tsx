import React,{useEffect,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {GlassTabs} from '@/components/liquid-glass/glass-tabs'
import './glass.css'
const options=[{value:'recommended',label:'Provas + slides'},{value:'priority',label:'Melhores'},{value:'exam',label:'Provas'},{value:'guided',label:'Essenciais'}] as const
const source=document.getElementById('route')
if(source && document.getElementById('glassRouteMount')){
 function RouteTabs(){const get=()=>source!.querySelector<HTMLElement>('[data-route].selected')?.dataset.route||'recommended';const [value,setValue]=useState(get);useEffect(()=>{const ob=new MutationObserver(()=>setValue(get()));ob.observe(source!,{attributes:true,subtree:true,attributeFilter:['class']});return ()=>ob.disconnect()},[]);useEffect(()=>{document.documentElement.dataset.glassRoute='true';return()=>{delete document.documentElement.dataset.glassRoute}},[]);return <GlassTabs aria-label="Rota de estudo" size="lg" options={options} value={options.some(o=>o.value===value)?value as typeof options[number]['value']:null} onValueChange={v=>{source!.querySelector<HTMLButtonElement>(`[data-route="${v}"]`)?.click();setValue(v)}} className="bg-[#e6edf1]" highlightClassName="bg-white"/>}
 createRoot(document.getElementById('glassRouteMount')!).render(<RouteTabs/>);
}
