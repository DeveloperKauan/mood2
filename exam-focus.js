(function(root){'use strict';
const themes=[
 ['events','Eventos, conjuntos e axiomas',['P1-1']],
 ['indep','Independência e exclusão',['P1-1','P2-2']],
 ['bayes','Bayes e probabilidade total',['P1-2']],
 ['conditional','Probabilidade condicional',['P1-2','P1-4','P2-2','P2-3','P3-1','P3-3']],
 ['mass','FMP, suporte e FDA discreta',['P1-3','P2-1','P2-2','P2-3']],
 ['density','FDP, FDA contínua e integração',['P1-4','P1-5','P2-1']],
 ['transform','Distribuição de transformações',['P1-5']],
 ['joint','Conjunta, marginais e condicionais',['P2-2','P2-3']],
 ['moments','Esperança, variância e combinações lineares',['P2-1','P2-2','P2-3']],
 ['cov','Covariância e correlação',['P2-2']],
 ['shape','CV, assimetria e curtose',['P2-1','P2-3']],
 ['fgm','Função geradora de momentos',['P2-3']],
 ['geo','Geométrica e binomial negativa',['P3-1']],
 ['bin','Bernoulli e binomial',['P2-3','P3-2b','P3-3']],
 ['hyper','Hipergeométrica / reposição',['P3-2b']],
 ['pois','Poisson e contagem em intervalos',['P3-2a','P3-B']],
 ['exp','Exponencial e falta de memória',['P3-3','P3-B']],
 ['normal','Normal, padronização e quantis',['P3-4']]
];
const uncertain=new Set(['P1-1','P3-1','P3-2a','P3-2b']);
const data=new Map((root.PROBLAB_BANK||[]).filter(q=>q.kind==='exam').map(q=>[q.id,q]));
const themeMap=new Map(themes.map(t=>[t[0],t]));
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const topicMap={'eventos e axiomas':['events'],'independencia':['indep'],'bayes':['bayes','conditional'],'probabilidade condicional':['conditional'],'variaveis aleatorias e suporte':['mass'],'fmp':['mass'],'fdp e fda':['density'],'transformacoes':['transform'],'vetores aleatorios':['joint'],'esperanca e variancia':['moments'],'covariancia e correlacao':['cov','moments'],'momentos e fgm':['fgm'],'geometrica e binomial negativa':['geo'],'poisson':['pois'],'hipergeometrica':['hyper'],'exponencial':['exp'],'normal':['normal'],'binomial e bernoulli':['bin']};
const overrides={'III-10':['mass'],'III-12':['mass'],'III-11':['density','exp'],'IV-21':['moments'],'IV-24':['shape'],'IV-22':['fgm'],'IV-23':['fgm'],'IV-8':['cov','indep'],'IV-15':['cov','indep'],'IV-17':['cov','hyper'],'IV-18':['moments','cov'],'IV-25':['moments'],'IV-26':['moments'],'IV-27':['moments','indep'],'IV-28':['moments'],'IV-29':['moments'],'IV-30':['cov'],'IV-31':['cov'],'IV-32':['cov'],'IV-33':['fgm'],'IV-34':['fgm'],'II-6':['events'],'II-10':['conditional'],'II-13':['indep'],'I-16':[]};
function keys(q){if(q.kind==='exam')return themes.filter(t=>t[2].includes(q.id)).map(t=>t[0]);if(Object.prototype.hasOwnProperty.call(overrides,q.id))return overrides[q.id];let result=[...(topicMap[norm(q.topic)]||[])];let s=norm(q.title+' '+q.question);if(norm(q.topic)==='momentos e fgm'&&/assimetria|curtose|coeficiente de variacao|\bcv\b/.test(s))result=['shape'];if(result.includes('mass')&&/densidade|\bfdp\b/.test(s)&&! /\bfmp\b|discreta/.test(s))result=['density'];if(result.includes('density')&&/saltos|fda discreta|funcao de massa/.test(s))result=['mass'];if(/\bbayes\b|probabilidade total/.test(s)&&!result.includes('bayes'))result.push('bayes');if(/\bcondicional\b|sabendo que|dado que|dada que/.test(s)&&!result.includes('conditional'))result.push('conditional');if(result.includes('joint')&&/independ/.test(s))result.push('indep');if(result.includes('joint')&&/covari|correla|variancia|esperanca/.test(s))result.push('moments');if(result.includes('exp')&&/poisson/.test(s))result.push('pois');if(result.includes('bin')&&/sem reposicao/.test(s))result.push('hyper');return [...new Set(result)];}
function summarize(refs){const unique=[...new Set(refs)].filter(id=>data.has(id));let confirmed=0,partial=0;for(const id of unique){const pts=data.get(id).points||0;if(uncertain.has(id))partial+=pts;else confirmed+=pts;}return {refs:unique,confirmed,partial,score:confirmed+.5*partial,exams:new Set(unique.map(id=>id.split('-')[0])).size};}
const cache=new WeakMap();function info(q){if(cache.has(q))return cache.get(q);const k=keys(q);const refs=q.kind==='exam'?[q.id]:k.flatMap(x=>themeMap.get(x)?.[2]||[]);const a=summarize(refs),tier=q.kind==='exam'?'real':a.score>=4?'high':a.refs.length?'related':'extra';let m={...a,tier,labels:k.map(x=>themeMap.get(x)?.[1]).filter(Boolean),uncertain:uncertain.has(q.id)};cache.set(q,m);return m;}
function priority(q){return q.kind==='exam'||q.kind==='slide'&&info(q).tier==='high';}
function compare(a,b){return Number(b.kind==='exam')-Number(a.kind==='exam')||info(b).score-info(a).score||Number(!!b.priority)-Number(!!a.priority);}
function matches(q,value){return !value||value==='all'||value==='high'&&(q.kind==='exam'||info(q).tier==='high')||value==='related'&&info(q).refs.length>0||value==='extra'&&info(q).refs.length===0;}
function overview(){return themes.map(([key,label,refs])=>({key,label,...summarize(refs)})).sort((a,b)=>b.score-a.score);}
root.ProbLabExamFocus={info,priority,compare,matches,overview,uncertain,options:[['all','Todos os graus de relevância'],['high','Maior relevância histórica'],['related','Relacionado às provas'],['extra','Conteúdo complementar']]};
})(window);
