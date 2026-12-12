export async function onRequest({ request, env }) {
  const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"GET, PUT, DELETE, OPTIONS","Access-Control-Allow-Headers":"Content-Type","Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store"};
  const json=(body,status=200)=>new Response(JSON.stringify(body),{status,headers:cors});
  if(request.method==='OPTIONS')return new Response(null,{status:204,headers:cors});
  if(!env.YCDC_KV)return json({error:'Chưa cấu hình KV binding YCDC_KV'},500);
  try{
    if(request.method==='GET'){
      const url=new URL(request.url),key=url.searchParams.get('key'),prefix=url.searchParams.get('prefix');
      if(prefix!==null){const listed=await env.YCDC_KV.list({prefix,limit:1000}),items=[];for(const item of listed.keys){const value=await env.YCDC_KV.get(item.name,'json');if(value!==null)items.push({key:item.name,value});}return json({items,complete:listed.list_complete});}
      if(!key)return json({error:'Thiếu key'},400);const value=await env.YCDC_KV.get(key,'json');return json({exists:value!==null,value});
    }
    if(request.method==='PUT'||request.method==='DELETE'){
      const body=await request.json();if(!body||typeof body.key!=='string'||!body.key||body.key.length>512)return json({error:'Key không hợp lệ'},400);
      if(request.method==='DELETE'){await env.YCDC_KV.delete(body.key);return json({ok:true});}
      const encoded=JSON.stringify(body.value);if(encoded===undefined)return json({error:'Thiếu value'},400);if(new TextEncoder().encode(encoded).length>24*1024*1024)return json({error:'Dữ liệu quá lớn, vui lòng chia nhỏ'},413);
      await env.YCDC_KV.put(body.key,encoded);return json({ok:true});
    }
    return json({error:'Method không được hỗ trợ'},405);
  }catch(error){return json({error:error?.message||'Lỗi máy chủ'},500);}
}
