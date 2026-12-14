'use strict';
function createMap({galaxy, select, tooltip, format}) {
  const {nodes,clusters,edges,highways,signalSpine} = galaxy;
  const bySection = new Map(nodes.map(n=>[n.s,n]));
  const canvas = document.getElementById('map'), tip = document.getElementById('tip');
  const background = document.getElementById('terrain');
  const base = background.getContext('2d');
  const backdrop=document.createElement('canvas');
  let cached=false;
  const overlay = canvas.getContext('2d');
  const colors = ['#58d7ff','#55e9af','#ffbb55','#b18aff','#72aaff','#39e1ce','#fa83bc','#ff9052','#8a98ff','#ff637d','#f9d45b'];
  const roles = {flow:'#67e6ff',deduct:'#bb95ff',gate:'#ffbf57',override:'#fc4a73',index:'#89b5ff',deem:'#ad92ff'};
  const hubs = ['3','5','117','122.7','122.71','146','245','248','257','111','117.1','118','2','152','18','38','60'];
  const signals = new Set(signalSpine.flatMap(e=>[e.src,e.dst]));
  const members = clusters.map(c=>nodes.filter(n=>n.c===c.id));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const tau = 2*Math.PI, clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
  let w,h,sx,sy,mid,unit,dpr,mobile,transform=d3.zoomIdentity;
  let lens='Structure', focus=null, hover=null, scope=null, state, pulses=[];
  let staticDirty=true, pending=false, children=[], labels=[], opened=0, moving=false;
  const metrics = {Structure:n=>n.clauseCnt,Litigation:n=>n.tcc,Complexity:n=>n.complexity,
    Verification:n=>[0,1,5,12][n.lean],Signal:n=>signals.has(n.s)?1:0};
  const peaks = {Structure:515,Litigation:1802,Complexity:55,Verification:12,Signal:1};
  const densityCache = new Map();
  const random = d3.randomLcg(.319);
  const dust = Array.from({length:3900},()=>[random(),random(),random(),random()]);
  const allLinks = nodes.map(()=>[]);
  for(const [a,b,k] of edges){
    const link={src:nodes[a].s,dst:nodes[b].s,role:['flow','deem','gate','override'][k]};
    allLinks[a].push(link); allLinks[b].push(link);
  }
  function invalidate(full=false) {
    staticDirty ||= full;
    if (!pending) {pending=true; requestAnimationFrame(draw)}
  }
  function position(n){
    const c=clusters[n.c];
    // A single cartographic projection for every lens. Expand local separation
    // relative to the long distances between galaxy centres.
    return [w/2+sx*(1.09*c.cx+2.07*(n.x-c.cx)),mid+sy*(c.cy+1.37*(n.y-c.cy))];
  }
  function center(c){return transform.apply([w/2+sx*c.cx*1.09,mid+sy*c.cy])}
  function resize(){
    cached=false;w=canvas.clientWidth; h=canvas.clientHeight; mobile=w<=740&&!(h<=550&&w>500);
    const top=document.getElementById('lenses').getBoundingClientRect().bottom;
    const bottom=document.getElementById('dock').getBoundingClientRect().top;
    mid=(top+bottom)/2-6;
    sy=Math.max(.12,(bottom-top)/1510); sx=Math.min(w/(mobile?2280:2330),sy*1.83);
    unit=clamp(Math.sqrt(sx*sy)*1.95,.55,1.5);
    dpr=Math.min(2,devicePixelRatio||1);
    for(const el of [background,canvas]){
      el.width=Math.round(w*dpr);el.height=Math.round(h*dpr);
      el.getContext('2d').setTransform(dpr,0,0,dpr,0,0);
    }
    zoom.translateExtent([[-w*.4,-h*.4],[1.4*w,1.4*h]]);
    if(focus) locate(focus,false); else view.call(zoom.transform,d3.zoomIdentity);
    invalidate(true);
  }
  function contours(c){
    const key=lens+c.id;
    if(densityCache.has(key))return densityCache.get(key);
    const data=members[c.id], metric=metrics[lens];
    const density=d3.contourDensity().size([560,560]).cellSize(3)
      .x(n=>280+1.45*(n.x-c.cx)).y(n=>280+1.45*(n.y-c.cy))
      .weight(metric).bandwidth(data.length<6?39:31);
    const field=density.contours(data), lines=[];
    if(field.max>0) {
      // Geometrically spaced bands retain outlying low-density ridges.
      const path=d3.geoPath();
      for(let i=0;i<17;i++){
        const surface=field(field.max*.008*Math.pow(1.34,i));
        for(const polygon of surface.coordinates)for(const ring of polygon)for(const pt of ring){
          const x=pt[0]-280, y=pt[1]-280;
          pt[0]=x+7*Math.sin(y*.059+c.id)+5*Math.sin((x+y)*.057+c.id);
          pt[1]=y+6*Math.sin((x-y)*.058+c.id*2)+4*Math.sin(x*.048+c.id);
        }
        lines.push(new Path2D(path(surface)));
      }
    }
    densityCache.set(key,lines);return lines;
  }
  function dot(ctx,x,y,r,fill){
    ctx.fillStyle=fill;ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill();
  }
  function ring(ctx,x,y,r,color,width=1,start=0,end=tau){
    ctx.beginPath();ctx.arc(x,y,r,start,end);ctx.lineWidth=width;ctx.strokeStyle=color;ctx.stroke();
  }
  const lights=new Map();
  function glow(ctx,x,y,r,color,strength){
    if(!lights.has(color)){
      const img=document.createElement('canvas');img.width=img.height=128;
      const gc=img.getContext('2d'),g=gc.createRadialGradient(64,64,0,64,64,64);
      for(const [offset,alpha] of [[0,'ff'],[.14,'ac'],[.38,'49'],[.7,'15'],[1,'00']])g.addColorStop(offset,color+alpha);
      gc.fillStyle=g;gc.fillRect(0,0,128,128);lights.set(color,img);
    }
    const a=ctx.globalAlpha;ctx.globalAlpha*=strength;
    ctx.drawImage(lights.get(color),x-r,y-r,r*2,r*2);ctx.globalAlpha=a;
  }
  // Reuse the overview field during a gesture. Stars and hit targets still
  // follow the live transform. Repaint vector contours at rest for sharp lines.
  function space(){
    if(cached&&(moving||transform.k===1&&transform.x===0&&transform.y===0)){
      const {x,y,k}=transform;
      base.clearRect(0,0,w,h);
      base.drawImage(backdrop,x,y,w*k,h*k);
      return;
    }
    if(!cached){
      backdrop.width=background.width;backdrop.height=background.height;
      const ctx=backdrop.getContext('2d');
      ctx.setTransform(dpr,0,0,dpr,0,0);
      paintContours(ctx,d3.zoomIdentity);
      cached=true;
      if(transform.k===1&&transform.x===0&&transform.y===0){
        base.clearRect(0,0,w,h);
        base.drawImage(backdrop,0,0,w,h);
        return;
      }
    }
    paintContours(base,transform);
  }
  function paintContours(base,transform){
    base.clearRect(0,0,w,h);
    const [x,y]=transform.apply([w/2,mid]),k=transform.k;
    base.strokeStyle='#81a3db0e';base.lineWidth=.8;
    const grid=clamp(96*unit,65,125);
    base.beginPath();
    for(let i=x%grid;i<w;i+=grid){base.moveTo(i,0);base.lineTo(i,h)}
    for(let i=y%grid;i<h;i+=grid){base.moveTo(0,i);base.lineTo(w,i)}
    base.stroke();
    base.fillStyle='#7fa5d442';
    for(let i=x%(2*grid);i<w;i+=2*grid)for(let j=y%(2*grid);j<h;j+=2*grid){
      base.fillRect(i-3,j,7,.8);base.fillRect(i,j-3,.8,7);
    }
    for(const [a,b,r,l] of dust){
      base.fillStyle=l>.97?'#deebffa0':l>.68?'#aecffb60':'#90b4ea32';
      const dx=(a*w+transform.x*.05%w+w)%w,dy=(b*h+transform.y*.05%h+h)%h;
      base.fillRect(dx,dy,r+.45,r+.45);
    }
    base.save();base.globalCompositeOperation='lighter';
    for(const c of clusters){
      const [cx,cy]=transform.apply([w/2+sx*c.cx*1.09,mid+sy*c.cy]),color=colors[c.id];
      if(cx<-430*sx*k || cx>w+430*sx*k || cy<-270*sy*k || cy>h+270*sy*k)continue;
      base.save();base.translate(cx,cy);base.scale(sx*1.47*k,sy*.99*k);
      const lines=contours(c);
      if(lines.length){
        glow(base,0,0,340,color,.11);
        base.fillStyle=color;base.strokeStyle=color;
        for(const [i,line] of lines.entries()){
          base.lineWidth=(i%4===0?1.02:.72)/Math.sqrt(sx*sy*k*1.46);
          base.globalAlpha=.005+i*.00072;base.fill(line);
          base.globalAlpha=(.078+i*.012)*(i%4===0?1.45:1);base.stroke(line);
        }
      }
      base.restore();
    }
    base.restore();
  }
  const bundle=d3.line().curve(d3.curveBundle.beta(.81)).context(base);
  function arteries(){
    const seen=new Set();
    for(const {src,dst,total} of highways){
      const key=[src,dst].sort().join();
      if(seen.has(key)||total<9)continue;
      seen.add(key);
      const a=center(clusters[src]),b=center(clusters[dst]),[x,y]=center(clusters[0]);
      const dx=b[0]-a[0],dy=b[1]-a[1],bend=(src%2?1:-1)*.23;
      const g=base.createLinearGradient(...a,...b);
      g.addColorStop(0,colors[src]);g.addColorStop(.45,'#86afda');g.addColorStop(1,colors[dst]);
      base.strokeStyle=g;
      for(let i=0;i<(total>=45?3:1);i++){
        const bow=bend+.037*i;
        const via=[(a[0]+b[0])*.35+x*.3-dy*bow,(a[1]+b[1])*.35+y*.3+dx*bow];
        base.beginPath();bundle([a,[a[0]+dx*.22-dy*bow*.8,a[1]+dy*.22+dx*bow*.8],via,
          [b[0]-dx*.27-dy*bow*.65,b[1]-dy*.27+dx*bow*.65],b]);
        base.lineWidth=i?.6:.65+total/125;
        base.globalAlpha=(i?.09:.108+total/850)/Math.sqrt(transform.k);base.stroke();
      }
    }
    base.globalAlpha=1;
  }
  function curve(e){
    const {px:x,py:y}=bySection.get(e.src),{px:u,py:v}=bySection.get(e.dst);
    const a=(x+u)/2-(v-y)*.22,b=(y+v)/2+(u-x)*.22;
    return {x,y,u,v,a,b,at:t=>[(1-t)**2*x+2*(1-t)*t*a+t*t*u,(1-t)**2*y+2*(1-t)*t*b+t*t*v]};
  }
  function path(ctx,e,alpha,width,arrow=false,color=roles[e.role]){
    const q=curve(e);
    ctx.globalAlpha=alpha;ctx.strokeStyle=color;ctx.lineWidth=width;
    ctx.beginPath();ctx.moveTo(q.x,q.y);ctx.quadraticCurveTo(q.a,q.b,q.u,q.v);ctx.stroke();
    if(arrow){
      const [x,y]=q.at(.64),[a,b]=q.at(.65);
      ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(b-y,a-x));
      ctx.beginPath();ctx.moveTo(-4,-3);ctx.lineTo(1,0);ctx.lineTo(-4,3);
      if(e.role==='gate'){ctx.lineTo(4,-3);ctx.lineTo(1,0);ctx.lineTo(4,3)}
      ctx.stroke();ctx.restore();
    }
    ctx.globalAlpha=1;return q;
  }
  function star(n){
    const {px:x,py:y,radius:r}=n,color=colors[n.c];
    if(x<-50||x>w+50||y<-50||y>h+50)return;
    const value=metrics[lens](n);
    if(!value){
      dot(base,x,y,1.2,color+'78');
    }else{
      if(n.c===0&&lens==='Structure')glow(base,x,y,22*unit,color,.92);
      glow(base,x,y,Math.max(6,6*r),color,lens==='Litigation'?.39:.6);
      dot(base,x,y,r,color);
      dot(base,x,y,r*.69,'#ffffffdb');
      if(r>3.35){
        base.beginPath();base.moveTo(x-r*3.2,y);base.lineTo(x+r*3.2,y);
        base.moveTo(x,y-r*3.2);base.lineTo(x,y+r*3.2);
        base.lineWidth=.85;base.strokeStyle=color+'99';base.stroke();dot(base,x,y,r*.47,'#ffffff');
      }
    }
    if(lens==='Verification'){
      if(n.lean)ring(base,x,y,r+3,['','#8290ae','#b998ff','#68ffe3'][n.lean],1.5);
      if(n.lean===3)for(let i=0;i<6;i++)ring(base,x,y,r+7,'#68ffe3',1.5,i*tau/6,(i+.8)*tau/6);
      if(n.s==='122.7'){glow(base,x,y,39,'#ff697f',.52);ring(base,x,y,r+12,'#ff7793',2)}
      if(n.defect)ring(base,x,y,r+5,'#ffb04a',3,-1.52,-.35);
    }
    if(scope?.has(n.s)){
      if(scope.size<30)glow(base,x,y,28,'#fff5a4',.67);
      ring(base,x,y,r+(scope.size<30?8:3),'#fff8b4',1.35);
    }
  }
  function activeSignal(s,key){
    return Boolean(s.values[key] || s.rules[key] && s.rules[key]!=='ON');
  }
  function terrain(){
    const k=transform.k;
    for(const n of nodes){
      [n.px,n.py]=transform.apply(position(n));
      const proportion=metrics[lens](n)/peaks[lens];
      n.radius=Math.max(.96,Math.sqrt(proportion)*(lens==='Litigation'?13:lens==='Signal'?4.7:8.6)*unit*Math.pow(k,.48));
    }
    space();
    if(k<1.15&&lens!=='Signal')arteries();
    if(lens==='Signal'||k>=1.15)for(const e of signalSpine){
      const active=activeSignal(state,e.src);
      path(base,e,active?.48:.16,active?1.6:1,active);
    }
    for(const n of nodes)star(n);
    if(scope){
      base.fillStyle='#06091380';base.fillRect(0,0,w,h);
      for(const n of nodes)if(scope.has(n.s))star(n);
    }
  }
  const occupied=[];
  function caption(x,y,text,color,size=11,badge=false,priority=false,spacing=0){
    const ctx=overlay;
    ctx.font='600 '+size+'px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.letterSpacing=spacing+'px';
    const len=ctx.measureText(text).width/2+7,ht=size*.5+5;
    if(x<len||y<ht||x>w-len||y>h-ht)return false;
    if(transform.k>=1.15&&(y<(mobile?110:h<550?50:79)||y>h-(mobile?134:h<550?68:98)))return false;
    if(!priority&&occupied.some(([a,b,c,d])=>Math.abs(x-a)<c+len&&Math.abs(y-b)<d+ht))return false;
    occupied.push([x,y,len,ht]);
    if(badge){
      ctx.fillStyle='#081322f5';ctx.strokeStyle=color+'77';ctx.lineWidth=1;
      ctx.beginPath();ctx.roundRect(x-len,y-ht,len*2,ht*2,7);ctx.fill();ctx.stroke();
    }
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';
    ctx.lineWidth=4;ctx.strokeStyle='#060913de';ctx.strokeText(text,x,y);
    ctx.fillStyle=color;ctx.fillText(text,x,y);ctx.letterSpacing='0px';
    return true;
  }
  function tag(n,text,color,badge=false){
    const x=n.px,y=n.py,r=n.radius+12;
    for(const [a,b] of [[0,-r],[0,r],[0,-r-24],[0,r+24],[56,0],[-56,0],[0,r+48],[0,-r-48]]){
      if(!caption(x+a,y+b,text,color,11,badge))continue;
      if(Math.abs(a)+Math.abs(b)>r+1){
        overlay.strokeStyle=color+'77';overlay.lineWidth=.8;
        overlay.beginPath();overlay.moveTo(x,y);overlay.lineTo(x+a*.55,y+b*.7);overlay.stroke();
      }
      labels.push({x:x+a,y:y+b,n,l:overlay.measureText(text).width/2+4});return;
    }
  }
  function namesLayer(){
    const k=transform.k;
    if(k<1.15){
      for(const c of clusters){
        const [x,y]=center(c);
        const offset=[65,119,87,118,102,137,111,147,138,57,102][c.id];
        const size=h<550?8:mobile?clamp(w/49,8,10):clamp(w/124,10,13);
        const spacing=mobile||h<550?.65:1.65;
        const color=d3.interpolateRgb(colors[c.id],'#ffffff')(.33);
        const text=c.short;
        const margin=text.length*(size*.37+spacing*.5)+8;
        const left=clamp(x,margin,w-margin),top=y+offset*sy*k+13;
        if(!caption(left,top,text,color,size,false,false,spacing))
          caption(left,top+22,text,color,size,false,false,spacing);
      }
      if(lens!=='Signal'&&lens!=='Verification'&&lens!=='Litigation')return;
    }
    for(const n of ranked){
      if(focus&&(n.pr<15&&!hubs.includes(n.s)||Math.hypot(focus.px-n.px,focus.py-n.py)<166))continue;
      if(n===focus||n===hover?.n||n.px<0||n.px>w||n.py<0||n.py>h)continue;
      if(k<1.15 && !(lens==='Signal'?signals.has(n.s):lens==='Verification'?n.lean>=2:n.tcc>=800))continue;
      if(k<2.3&&!hubs.includes(n.s)&&n.pr<23&&n.radius<5)continue;
      if(k<4&&!hubs.includes(n.s)&&n.pr<10&&n.radius<4)continue;
      if(children.some(z=>Math.hypot(n.px-z.x,n.py-z.y)<24))continue;
      if(caption(n.px,n.py-n.radius-10,'s.'+n.s,'#dbe8fa',11))
        labels.push({x:n.px,y:n.py-n.radius-10,n,l:19});
    }
  }
  const ranked=[...nodes].sort((a,b)=>priority(b)-priority(a));
  function priority(n){return hubs.includes(n.s)?150-hubs.indexOf(n.s):n.pr}
  function starOnOverlay(n){
    const color=colors[n.c];
    glow(overlay,n.px,n.py,24,color,.88);
    dot(overlay,n.px,n.py,Math.max(3,n.radius),color);
    dot(overlay,n.px,n.py,Math.max(2,n.radius*.69),'white');
  }
  function orbit(n,t,selected){
    const x=n.px,y=n.py;
    const r=selected?Math.min(mobile?64:97,w*.17,h*.15):clamp(transform.k*18,48,84);
    const f=selected&&!reduced.matches?1-(1-clamp((t-opened)/410,0,1))**3:clamp((transform.k-2.3)*2+.3,.3,1);
    if(selected&&f<1)invalidate();
    if(selected){
      starOnOverlay(n);
      ring(overlay,x,y,n.radius+6,'#f4fcff',1.4);
    }
    const groups=[n.subs,n.defs];
    groups.forEach((list,j)=>{
      if(!list.length)return;
      const radius=r*(j?1.44:1)*f, color=j?'#ffd187':colors[n.c];
      ring(overlay,x,y,radius,color+'88',1);
      list.forEach((child,i)=>{
        const angle=(i+.45)*tau/list.length;
        const a=x+radius*Math.cos(angle),b=y+radius*Math.sin(angle);
        dot(overlay,a,b,selected?5:3,'#090f20');ring(overlay,a,b,selected?4.5:3,color,1.6);
        if(child.f||j)dot(overlay,a,b,2,color);
        children.push({n,child,x:a,y:b});
        if(f>.9&&(selected||transform.k>=4)){
          const title=j?child.t:child.p;
          const txt=title.length>23?title.slice(0,21)+'…':title;
          const gap=j||!selected?17:-14;
          caption(a+Math.cos(angle)*gap,b+(Math.sin(angle)>0?gap:-gap),txt,j?'#ffdaa5':'#e3f4ff',10);
        }
      });
    });
  }
  function orbitalLayer(t){
    if(focus)orbit(focus,t,true);
    if(transform.k<2.3 || focus)return;
    const shown=[];
    for(const n of ranked){
      if(n.px<30||n.py<40||n.px>w-30||n.py>h-40||(!n.subs.length&&!n.defs.length))continue;
      if(shown.some(a=>Math.hypot(a.px-n.px,a.py-n.py)<184))continue;
      orbit(n,t,false);shown.push(n);
    }
  }
  function connections(n){
    const spine=signalSpine.filter(e=>e.src===n.s||e.dst===n.s);
    for(const e of [...spine,...allLinks[n.id].slice(0,12)]){
      const other=bySection.get(e.src===n.s?e.dst:e.src);
      path(overlay,e,spine.includes(e)?.92:.51,spine.includes(e)?1.8:1.1,true);
      ring(overlay,other.px,other.py,other.radius+3,roles[e.role],1.2);
    }
    ring(overlay,n.px,n.py,n.radius+5,'#ffffff',1.3);
  }
  // Keep propagation in flight while the slider moves. Coalesce updates per
  // destination only after the next wave reaches it.
  const lastPacket=new Map();
  function enqueue(delta){
    const links=signalSpine.filter(e=>delta[e.src]&&delta[e.dst]&&(e.src!=='257'||e.dst==='3'));
    const delays={};
    for(const s in delta)delays[s]=0;
    for(let i=0;i<links.length;i++){
      for(const {src,dst} of links)delays[dst]=Math.max(delays[dst],delays[src]+265);
    }
    const start=performance.now();
    const packets=links.filter(e=>{
      const time=start+delays[e.src],prev=lastPacket.get(e);
      if(prev&&time-prev.time<305&&delta[e.dst].up===prev.up)return false;
      lastPacket.set(e,{time,up:delta[e.dst].up});
      return true;
    });
    pulses.push({start,delta,links:packets,delays,province:state.rules['122.71'],eligible:state.eligible});
  }
  function waves(now){
    pulses=pulses.filter(p=>now-p.start<2200);
    const tags=new Map(), seen=new Set();
    for(let i=pulses.length-1;i>=0;i--){
      const {delta,start,delays,links,province,eligible}=pulses[i],age=now-start;
      const color=s=>delta[s].up?'#60ffdd':'#ffa479';
      const intensity=s=>clamp(Math.log10(Math.abs(delta[s].delta)+10)/6,.32,1);
      if(!reduced.matches)for(const e of links){
        const phase=(age-delays[e.src])/305;
        const key=e.src+'>'+e.dst;
        if(phase<0||phase>2.3||seen.has(key))continue;
        seen.add(key);
        const c=color(e.dst),q=path(overlay,e,.65*(1-phase/2.3),1.7,true,c);
        for(let j=0;j<19;j++){
          const t=phase-j*.018;if(t<0||t>1)continue;
          const [x,y]=q.at(t);
          if(!j)glow(overlay,x,y,17,c,.82);
          dot(overlay,x,y,(1-j/19)*(2+intensity(e.dst)*2),c);
        }
      }
      for(const s in delta){
        const n=bySection.get(s),c=color(s),time=age-delays[s];
        if(time<0||tags.has(s))continue;
        const f=clamp(time/820,0,1);
        if(!reduced.matches){
          overlay.globalAlpha=1-f;ring(overlay,n.px,n.py,n.radius+5+f*46,c,1+intensity(s)*2);
          glow(overlay,n.px,n.py,35,c,.75);
        }
        const d=delta[s].delta;
        const text=d?(d>0?'+':'−')+format(Math.abs(d)):s==='122.71'?province:s==='122.7'?(eligible?'Eligible':'Excluded'):'s.'+s;
        tags.set(s,{n,text,c,age});
      }
    }
    for(const {n,text,c,age} of tags.values()){
      overlay.globalAlpha=clamp((2200-age)/400,0,1);tag(n,text,c,true);
    }
    overlay.globalAlpha=1;invalidate();
  }
  function draw(t){
    pending=false;
    if(staticDirty){terrain();staticDirty=false}
    overlay.clearRect(0,0,w,h);occupied.length=0;labels=[];children=[];
    const n=hover?.n||focus;
    if(focus){
      overlay.fillStyle='#06091366';overlay.fillRect(0,0,w,h);
      glow(overlay,focus.px,focus.py,mobile?151:239,'#060913',1);
    }
    if(n)connections(n);
    if(pulses.length)waves(t);
    if(focus)tag(focus,'s.'+focus.s+(focus.s in state.values?'  '+format(state.values[focus.s]):''),'#92ffe3',true);
    if(transform.k>=4)for(const s in state.values){
      const a=bySection.get(s);
      if(a!==focus&&a.px>0&&a.py>0&&a.px<w&&a.py<h)tag(a,'s.'+s+'  '+format(state.values[s]),'#99f5e4',true);
    }
    orbitalLayer(t);namesLayer();
  }
  function hit([x,y]){
    const child=children.find(z=>Math.hypot(z.x-x,z.y-y)<9);
    if(child)return child;
    const label=labels.find(z=>Math.abs(z.x-x)<z.l&&Math.abs(z.y-y)<9);
    if(label)return label;
    let nearest=null,dist=Infinity;
    for(const n of nodes){
      const d=Math.hypot(n.px-x,n.py-y);
      if(d<Math.max(n.radius+4,mobile?13:7)&&d<dist){nearest={n};dist=d}
    }
    return nearest;
  }
  function clear(){
    tip.hidden=true;canvas.style.cursor='grab';
    if(hover){hover=null;invalidate()}
  }
  const view=d3.select(canvas);
  const zoom=d3.zoom().scaleExtent([.75,14]).clickDistance(5)
    .on('start',()=>{moving=true;clear()})
    .on('zoom',e=>{transform=e.transform;invalidate(true)})
    .on('end',()=>{moving=false;invalidate(true)});
  view.call(zoom).on('dblclick.zoom',null)
    .on('pointermove',e=>{
      if(moving||e.pointerType==='touch')return;
      const a=hit(d3.pointer(e));
      if(!a)return clear();
      if(hover?.n!==a.n||hover?.child!==a.child){hover=a;invalidate()}
      canvas.style.cursor='pointer';tip.innerHTML=tooltip(a.n,a.child,lens);
      tip.hidden=false;
      tip.style.left=Math.min(e.clientX+16,w-tip.offsetWidth-12)+'px';
      tip.style.top=Math.max(8,e.clientY-tip.offsetHeight-14)+'px';
    })
    .on('pointerleave',clear)
    .on('click',e=>{const a=hit(d3.pointer(e));clear();if(a)select(a.n,a.child)});
  function move(target,animate=true){
    view.interrupt();
    (animate&&!reduced.matches?view.transition().duration(480):view).call(zoom.transform,target);
  }
  function locate(n,animate=true){
    const [x,y]=position(n),k=Math.max(4.4,transform.k);
    const box=document.getElementById('drawer').getBoundingClientRect();
    move(d3.zoomIdentity.translate(mobile?w/2:(box.left||w)/2,mobile?(105+box.top)/2:mid).scale(k).translate(-x,-y),animate);
  }
  function step(up){
    const levels=[1,1.65,2.9,4.6,7,11,14];
    const k=up?(levels.find(v=>v>transform.k+.01)||14):([...levels].reverse().find(v=>v<transform.k-.01)||1);
    view.interrupt().transition().duration(reduced.matches?0:360).call(zoom.scaleTo,k,[w/2,mid]);
  }
  window.addEventListener('resize',resize);
  return {
    init(s){state=s;resize()}, step,
    lens(key){lens=key;cached=false;clear();invalidate(true)},
    focus(n){focus=n;opened=performance.now();clear();if(n)locate(n);invalidate()},
    scope(set){scope=set;if(set)move(d3.zoomIdentity);invalidate(true)},
    reset(){move(d3.zoomIdentity)},
    update(s,delta){
      const redraw=(lens==='Signal'||transform.k>=1.15)&&signalSpine.some(e=>activeSignal(state,e.src)!==activeSignal(s,e.src));
      state=s;
      if(Object.keys(delta).length)enqueue(delta);
      invalidate(redraw);
    }
  };
}
