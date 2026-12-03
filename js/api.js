import {API_URL} from './config.js?v=1.0.0';
export async function api(action, payload={}) {
 const controller=new AbortController(); const timer=setTimeout(()=>controller.abort(),120000);
 try {
 const response=await fetch(API_URL,{method:'POST',credentials:'omit',redirect:'follow',cache:'no-store',signal:controller.signal,headers:{'Content-Type':'text/plain'},body:JSON.stringify({...payload,action})});
 if(!response.ok)throw new Error('Falha de comunicação (HTTP '+response.status+').');
 const result=await response.json();
 if(!result.ok){const e=new Error(result.error?.message||'Não foi possível concluir.');e.code=result.error?.code;throw e;}
 return result.data;
 } catch(e) {if(e.name==='AbortError')throw new Error('A resposta demorou demais. Consulte o estado atual antes de repetir uma operação de gravação.');throw e;} finally {clearTimeout(timer);}
}
