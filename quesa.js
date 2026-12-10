/* Quesadilla de progreso: cada sesión terminada suma 1/4; 4 cuartos = 1 quesadilla.
   Relleno al azar por quesadilla: pollo, solo queso o (CDMX) sin queso. */
window.QUESA=(function(){
  const NAME={pollo:'de pollo',queso:'solo de queso',sin:'sin queso'};
  const kindOf=at=>{const h=(Math.floor(at/997)*2654435761>>>0)%10;return h<4?'pollo':h<8?'queso':'sin'};
  const R=86,CX=100,CY=102,P=a=>[CX+R*Math.cos(a),CY-R*Math.sin(a)];
  let uid=0;
  function svg(n,kind,opt={}){ // n = cuartos llenos (0-4)
    const id='q'+(++uid),fresh=opt.fresh?n-1:-1;let out='';
    for(let i=0;i<4;i++){const a0=Math.PI*(1-i/4),a1=Math.PI*(1-(i+1)/4),[x0,y0]=P(a0),[x1,y1]=P(a1);
      const d=`M${CX} ${CY} L${x0.toFixed(1)} ${y0.toFixed(1)} A${R} ${R} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}Z`;
      if(i>=n){out+=`<path d="${d}" fill="#f3efe7" stroke="#d6cfc2" stroke-width="1.6" stroke-dasharray="4 4"/>`;continue}
      let ooze='';const am=(a0+a1)/2;
      if(kind!=='sin'){[-.22,0,.22].forEach((o,k)=>{const a=am+o,[x,y]=[CX+(R+3)*Math.cos(a),CY-(R+3)*Math.sin(a)],r=k===1?9:6.5;
        ooze+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${r}" ry="${r*.72}" transform="rotate(${(-a*180/Math.PI+90).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="#f6d36a"/>`;
        if(kind==='pollo'&&k!==1){const[x2,y2]=[CX+(R+8)*Math.cos(a+.05),CY-(R+8)*Math.sin(a+.05)];ooze+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)} Q${((x+x2)/2+3).toFixed(1)} ${((y+y2)/2-3).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="#b98656" stroke-width="4" stroke-linecap="round" fill="none"/>`}})}
      const spots=[[.35,.55],[.7,.4],[.55,.8],[.25,.25],[.8,.75]].map(([t,u],k)=>{const a=a0+(a1-a0)*t,r=R*u,x=CX+r*Math.cos(a),y=CY-r*Math.sin(a);return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${3+k%3*1.5}" fill="#b8742c" opacity=".38"/>`}).join('');
      out+=`<g class="${i===fresh?'qfresh':''}" style="transform-origin:${CX}px ${CY}px">${ooze}<path d="${d}" fill="#e8b866"/><g clip-path="url(#${id}c${i})">${spots}</g><clipPath id="${id}c${i}"><path d="${d}"/></clipPath></g>`}
    // cortes y doblez
    let cuts='';for(let i=1;i<4;i++){const[x,y]=P(Math.PI*(1-i/4));cuts+=`<path d="M${CX} ${CY} L${x.toFixed(1)} ${y.toFixed(1)}" stroke="#a86a2a" stroke-width="1.4" opacity="${n>=i?.55:0}"/>`}
    return `<svg class="quesa" viewBox="0 -4 200 112" role="img" aria-label="${n} de 4 cuartos de quesadilla ${NAME[kind]}"><defs><filter id="${id}f"><feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="3.5"/></filter></defs><g filter="url(#${id}f)">${out}${cuts}<path d="M${CX-R-2} ${CY} L${CX+R+2} ${CY}" stroke="#b97a35" stroke-width="3" stroke-linecap="round" opacity="${n?0.7:.25}"/></g></svg>`}
  function status(list){const L=(list||[]).slice().sort((a,b)=>a.at-b.at),total=L.length,whole=Math.floor(total/4),n=total%4;
    const groups=[];for(let i=0;i<whole;i++)groups.push(kindOf(L[i*4].at));
    const curKind=n?kindOf(L[whole*4].at):null;return {total,whole,n,groups,curKind}}
  const CSS=`.quesa{display:block;width:100%;height:auto;overflow:visible}.qfresh{animation:qf .7s cubic-bezier(.23,1,.32,1) both}@keyframes qf{from{transform:scale(.82);opacity:0}}@media(prefers-reduced-motion:reduce){.qfresh{animation:none}}`;
  {const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st)}
  return {svg,status,kindOf,NAME}})();
