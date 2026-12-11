const BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
export function token(){return typeof window==="undefined"?null:localStorage.getItem("vl_token")}
export function saveToken(v:string){localStorage.setItem("vl_token",v)}
export function clearToken(){localStorage.removeItem("vl_token")}
async function req<T>(path:string, options:RequestInit={}):Promise<T>{
 const headers=new Headers(options.headers||{}); const t=token(); if(t) headers.set("Authorization",`Bearer ${t}`);
 if(options.body && !(options.body instanceof FormData)) headers.set("Content-Type","application/json");
 const r=await fetch(BASE+path,{...options,headers,cache:"no-store"});
 const raw=await r.text(); let data:any=null; try{data=raw?JSON.parse(raw):null}catch{data=raw}
 if(!r.ok) throw new Error(data?.message||data?.error||`HTTP ${r.status}`);
 return data as T;
}
export type Doc={id?:string;_id?:string;title:string;status:string;version?:number;chunkCount?:number;isActive?:boolean;createdAt?:string};
export type Source={sourceId:string;document:string;page:number;excerpt:string;relevance?:number};
export const api={
 login:(body:{email:string;password:string})=>req<{accessToken:string}>("/auth/login",{method:"POST",body:JSON.stringify(body)}),
 register:(body:{name:string;email:string;password:string;dob:string;country:string;phone:string})=>req<{accessToken:string}>("/auth/register",{method:"POST",body:JSON.stringify(body)}),
 list:()=>req<Doc[]>("/documents"),
 upload:(file:File)=>{const f=new FormData();f.append("file",file);return req<Doc>("/documents/upload",{method:"POST",body:f})},
 remove:(id:string)=>req<{message:string}>(`/documents/${encodeURIComponent(id)}`,{method:"DELETE"}),
 ask:(question:string)=>req<{answer:string;sources:Source[]}>("/chat/ask",{method:"POST",body:JSON.stringify({question})})
};
