const tau = Math.PI*2, {cos,sin,sqrt,abs,pow}=Math;
function randomStream(n){
  return ()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296};
}
function sizeCanvas(el){
  const w=el.clientWidth,h=el.clientHeight,ratio=Math.min(2.5,Math.max(1.5,devicePixelRatio));
  el.width=Math.round(w*ratio);el.height=Math.round(h*ratio);
  const ctx=el.getContext('2d');ctx.scale(ratio,ratio);return [ctx,w,h]
}
function drawCover(el,i){
  const [c,w,h]=sizeCanvas(el);
  if(!w)return;
  const rand=randomStream(326+i);
  const sets=[['#0a1934','#173e76','#5cafff','#7ceeff'],['#1c1237','#442673','#ae85ff','#ebc1ff'],['#061e24','#0d4950','#20b2aa','#75ffe5'],['#231331','#572046','#f478b3','#ffd0c0'],['#0b1b30','#124765','#3ba8e5','#81edff'],['#201634','#53275f','#ce8cff','#ffc8ea'],['#20233b','#2d3b73','#78acff','#9be4ff'],['#231331','#572046','#f478b3','#ffd0c0']];

  const [bg,accent,mid,bright]=sets[i];
  const g=c.createRadialGradient(w*.5,h*.45,1,w*.5,h*.5,w*.55);
  g.addColorStop(0,accent);g.addColorStop(1,bg);c.fillStyle=g;c.fillRect(0,0,w,h);
  c.translate(w/2,h/2);const unit=Math.min(w/475,h/202);c.scale(unit,unit);
  function line(x,y,a,b,color,width=1){
    c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=color;c.lineWidth=width;c.stroke()
  }
  function dot(x,y,r,color){c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=color;c.fill()}
  for(let x=-300;x<=300;x+=18)for(let y=-150;y<=150;y+=18)dot(x,y,.8,mid+'44')
  if(i===0){
    const points=[];
    for(const [x,y,r,tint] of [[-92,24,51,'#51cfff'],[7,-29,50,'#6693ff'],[97,25,44,'#95f2ff']]){
      for(let j=0;j<145;j++){
        const t=rand()*tau,s=(rand()**.61)*r;
        const p=[x+cos(t)*s*1.32,y+sin(t)*s*.94,rand()*2.9+.65,tint];
        for(const other of points)if(Math.hypot(p[0]-other[0],p[1]-other[1])<20)line(...p.slice(0,2),...other.slice(0,2),tint+'33',.65);
        points.push(p);
      }
    }
    for(const [x,y,r,color] of points){dot(x,y,r*2.5,color+'16');dot(x,y,r,color)}
  }else if(i===1){
    for(let j=-15;j<=15;j++){
      for(const d of [-1,1])line(-330,j*19-330*d*.38,330,j*19+330*d*.38,mid+'26',.75)
    }
    function face(pts,color){c.beginPath();for(const p of pts)c.lineTo(...p);c.closePath();c.fillStyle=color;c.fill();c.strokeStyle=bright+'99';c.stroke()}
    for(let k=0;k<5;k++){
      const x=(k-2)*48,y=50-(k-2)*9,z=y-[33,64,49,87,110][k];
      face([[x-21,z],[x,z+9],[x,y+9],[x-21,y]],'#9167fc');
      face([[x,z+9],[x+21,z],[x+21,y],[x,y+9]],'#5632bc');
      face([[x-21,z],[x,z-9],[x+21,z],[x,z+9]],bright);
      for(let a=z+6;a<y;a+=6)line(x,a+9,x+21,a,bright+'77',.7)
    }
  }else if(i===2){
    for(let j=-6;j<=6;j++){line(-300,j*20,300,j*20,mid+'22');line(j*32,-140,j*32,140,mid+'22')}
    for(let j=0;j<120;j++){
      const x=rand()*344-172,y=(rand()+rand()-1)*66-.36*x;
      dot(x,y,rand()*2.6+.9,mid+'a0');
    }
    line(-200,72,200,-72,bright,1.6)
    c.beginPath();for(const p of [[-60,60],[-60,-11],[-76,-11],[0,-72],[76,-11],[60,-11],[60,60],[-60,60]])c.lineTo(...p);
    c.fillStyle='#0a313be0';c.fill();c.strokeStyle=bright;c.lineWidth=2;c.stroke();c.strokeRect(-13,15,26,45);c.strokeRect(-43,-6,18,18);c.strokeRect(25,-6,18,18)
  }else if(i===4){
    function box(x,y,width,height,fill,edge,r=6){
      c.beginPath();c.roundRect(x,y,width,height,r);c.fillStyle=fill;c.fill();
      c.strokeStyle=edge;c.lineWidth=1.6;c.stroke()
    }
    box(-113,-55,183,117,'#163967',mid+'aa');
    box(-90,-76,180,128,'#0c2343',mid);
    box(-72,-57,33,33,accent,mid);
    dot(-55,-45,6,bright);
    line(-63,-33,-47,-33,bright,5);
    for(let j=0;j<3;j++)line(-24,-52+j*11,65-j*14,-52+j*11,j?mid:bright,j?3:5);
    for(let j=0;j<4;j++){
      line(-71,-6+j*13,-10,-6+j*13,mid,2);
      line(18,-6+j*13,69,-6+j*13,bright,3)
    }
    for(let j=0;j<6;j++){
      c.beginPath();c.ellipse(77,64-j*7,37,12,0,0,tau);
      c.fillStyle=j===5?bright:'#1f6cb0';c.fill();c.strokeStyle=bright;c.stroke()
    }
  }else if(i===5){
    function face(pts,color){
      c.beginPath();for(const p of pts)c.lineTo(...p);c.closePath();
      c.fillStyle=color;c.fill();c.strokeStyle=bright+'bd';c.lineWidth=1.3;c.stroke()
    }
    function carton(x,y){
      face([[x-43,y],[x,y+20],[x,y+66],[x-43,y+46]],'#9952bd');
      face([[x+43,y],[x,y+20],[x,y+66],[x+43,y+46]],'#562e8b');
      face([[x-43,y],[x,y-20],[x+43,y],[x,y+20]],mid);
      face([[x-25,y+8],[x+17,y-12],[x+25,y-8],[x-17,y+12],[x-17,y+28],[x-25,y+24]],bright);
      for(let j=0;j<3;j++)line(x+11,y+38+j*5,x+29,y+30+j*5,bright,2)
    }
    carton(-49,4);carton(49,4);carton(0,-60)
  }else if(i===6){
    for(let j=-3;j<4;j++)line(-170,21*j,170,21*j,mid+'55')
    const points=[-1,2,1,3,2,4,6,4,7,6,8].map((y,x)=>[x*32-160,48-y*14]);
    const gradient=c.createLinearGradient(0,-60,0,72);
    gradient.addColorStop(0,mid+'99');gradient.addColorStop(1,mid+'00');
    c.beginPath();c.moveTo(-160,72);for(const p of points)c.lineTo(...p);
    c.lineTo(160,72);c.fillStyle=gradient;c.fill();
    points.forEach(([x,y],j)=>{if(j)line(...points[j-1],x,y,bright,3);dot(x,y,4.5,bright)})
  }else if(i===7){
    const f=x=>64-128/(1+Math.exp(-x/31));
    for(let j=0;j<190;j++){const x=368*rand()-184,y=(rand()+rand()-1)*48+f(x);dot(x,y,rand()*2.6+1,x>0?bright:mid)}
    line(-230,0,230,0,mid+'77');line(0,-100,0,100,mid+'77');
    for(let x=-230;x<230;x++)line(x,f(x),x+1,f(x+1),bright,3);
    dot(0,0,9,bg);dot(0,0,5,bright)
  }else{
    for(let j=0;j<3;j++){
      const y=39-j*40;
      c.fillStyle=accent;c.strokeStyle=mid;c.lineWidth=2;
      c.beginPath();c.ellipse(-45,y,64,21,0,0,Math.PI);c.lineTo(-109,y-21);
      c.ellipse(-45,y-21,64,21,0,Math.PI,2*Math.PI);c.closePath();c.fill();c.stroke();
      c.fillStyle=mid;c.beginPath();c.ellipse(-45,y-21,64,21,0,0,tau);c.fill();
      dot(-87,y,3,bright)
    }
    for(let k=0;k<3;k++){
      const x=41+k*28,ht=39+k*30;
      c.fillStyle=k===2?bright:mid;
      c.beginPath();c.roundRect(x,60-ht,19,ht,3);c.fill()
    }
  }
}
const covers = new ResizeObserver(entries=>{
  for (const {target,contentRect} of entries) {
    if(contentRect.width)drawCover(target,Number(target.dataset.art))
  }
});
