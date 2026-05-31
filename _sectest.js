const http=require('http'); const security=require('./security');
http.createServer((req,res)=>{ const g=security.guard(req,res); if(g.blocked) return; res.writeHead(200); res.end('ok'); })
.listen(4600,()=>console.log('LISTEN'));
