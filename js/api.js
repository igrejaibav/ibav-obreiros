import {API_URL} from './config.js';
export async function api(action, payload={}) {
 const response=await fetch(API_URL,{method:'POST',credentials:'omit',redirect:'follow',headers:{'Content-Type':'text/plain'},body:JSON.stringify({...payload,action})});
 if(!response.ok)throw new Error('Falha de comunicação (HTTP '+response.status+').');
 const result=await response.json();
 if(!result.ok){const e=new Error(result.error?.message||'Não foi possível concluir.');e.code=result.error?.code;throw e;}
 return result.data;
}
