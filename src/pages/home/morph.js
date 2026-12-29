/* The home figure: the same 168 events in eight arrangements, one per week. From the design system's preview page, plus week 8.
   form(week, width, height) returns P squares [x, y, size, state], B boxes, L lines and T labels. */
export const N = 168
export function form(k,W,H){const P=[],B=[],L=[],T=[],nar=W<620,g=nar?2:4;
  const fill=(x,y,cols,n,u,st=0,gap=g)=>{for(let i=0;i<n;i++)P.push([x+(i%cols)*(u+gap),y+(i/cols|0)*(u+gap),u,st])};
  const panel=(x,y,w,h,cols,n,label,st=0,style=0)=>{const rows=Math.ceil(n/cols),u=Math.min((w-20)/cols-g,(h-40)/rows-g,nar?15:34),bw=cols*(u+g)-g,bh=rows*(u+g)-g,bx=x+(w-bw)/2,by=y+(h-bh+18)/2;B.push([bx-10,by-30,bw+20,bh+40,label,style]);fill(bx,by,cols,n,u,st);return[bx-10,by-30,bw+20,bh+40]};
  if(k===0){const c=[49,35,25,18,13,9,7,5,3,2,1,1],cw=W/12,q=nar?2:4,u=Math.min((cw-6)/q-g,(H-34)/Math.ceil(49/q)-g,28);c.forEach((n,i)=>{for(let j=0;j<n;j++)P.push([i*cw+(j%q)*(u+g),H-28-u-(j/q|0)*(u+g),u,0])});T.push(['00:00',0,H-6],['00:15',3*cw,H-6],['00:30',6*cw,H-6],['00:45',9*cw,H-6]);L.push([0,H-23,W,H-23])}
  if(k===1){const cs=nar?2:6,rs=6/cs,r=[];for(let i=0;i<6;i++)r.push(panel((i%cs)*W/cs,(i/cs|0)*H/rs,W/cs,H/rs,nar?7:4,28,'Page '+(i+1)));r.forEach((b,i)=>{const n=r[i+1];if(n&&(i%cs)<cs-1)L.push([b[0]+b[2],b[1]+b[3]/2,n[0],b[1]+b[3]/2,1])})}
  if(k===2){const a=[['12 Dec',64,0,0],['13 Dec',56,0,0],['14 Dec',36,0,0],['Set aside',12,1,1]],cs=nar?2:4;a.forEach((b,i)=>panel((i%cs)*W/cs,(i/cs|0)*H/(4/cs),W/cs,H/(4/cs),nar?8:8,b[1],b[0],b[2],b[3]))}
  if(k===3){const dw=nar?W*.29:W*.2,fh=H*.96,f=panel(nar?W*.32:W*.32,0,nar?W*.36:W*.36,fh,nar?6:12,96,'fact_sales'),d=(x,y,l)=>panel(x,y,dw,H*.42,nar?4:6,24,l);const a=d(0,0,nar?'date':'dim_date'),b=d(0,H*.52,nar?'customer':'dim_customer'),c=d(W-dw,H*.26,nar?'product':'dim_product');L.push([a[0]+a[2],a[1]+a[3]/2,f[0],a[1]+a[3]/2,1],[b[0]+b[2],b[1]+b[3]/2,f[0],b[1]+b[3]/2,1],[c[0],c[1]+c[3]/2,f[0]+f[2],c[1]+c[3]/2,1])}
  if(k===4){const cs=nar?2:4;for(let i=0;i<4;i++)panel((i%cs)*W/cs,(i/cs|0)*H/(4/cs),W/cs,H/(4/cs),nar?7:7,42,'Core '+(i+1))}
  if(k===5){const cs=nar?2:4;for(let i=0;i<4;i++)panel((i%cs)*W/cs,(i/cs|0)*H/(4/cs),W/cs,H/(4/cs),7,42,i===2?(nar?'Node 3, stopped':'DataNode 3, stopped'):'DataNode '+(i+1),i===2?2:0,i===2?1:0)}
  if(k===6){const per=nar?14:28,rows=56/per,lh=H/3,u=Math.min(W/per-g-1,(lh-40)/rows-g,42);for(let p=0;p<3;p++){const y=p*lh+22;const w=per*(u+g)-g,x0=Math.max(0,(W-w)/2);T.push(['Partition '+p,x0,y-7]);fill(x0,y,per,56,u);const yy=y+rows*(u+g);[[.34,.62],[.5,.86],[.42,.74]][p].forEach((f,i)=>{const n=Math.round(f*per);T.push(['▲',x0+n*(u+g)-u/2-g,yy+(nar?8:12),i?'#a9c2ff':'#fff'])})}}
  if(k===7){const cw=W/8,q=nar?4:6,u=Math.min((cw-8)/q-g,(H-34)/Math.ceil(84/q)-g,22);[12,12,12,84,12,12,12,12].forEach((n,i)=>{const x=i*cw+(cw-q*(u+g)+g)/2;for(let j=0;j<n;j++)P.push([x+(j%q)*(u+g),H-28-u-(j/q|0)*(u+g),u,0]);T.push([(nar?'T':'Task ')+(i+1),x,H-6])});L.push([0,H-23,W,H-23])}
  return{P:k===6?P:MIX.map(j=>P[j]),B,L,T}}
/* a fixed shuffle, so one shopper’s 14 white squares spread out until a key gathers them in Kafka’s partition 1 */
const MIX=[...Array(N).keys()];{let r=459;for(let i=N-1;i>0;i--){r=(r*48271)%2147483647;const j=r%(i+1);[MIX[i],MIX[j]]=[MIX[j],MIX[i]]}}
export const MINE=new Set([57,61,62,68,71,75,79,84,88,91,97,100,103,109]);
