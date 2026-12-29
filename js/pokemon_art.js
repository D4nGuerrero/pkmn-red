// Raw Pixel Art Pokémon Sprites (40x40 Front & Back, Multi-Tone Shaded) + Poké Ball & Badge
window.PokemonArt = (function() {
  const cache = new Map();
  const redrawAnimations = new Map();

  // Starmie and Staryu use detailed 80x80 sprites, displayed 1:1 in battle.
  function drawStarPokemon(b, doubleStar, back) {
    const N = b.w, S = N / 80;
    const C = Math.floor((N - 1) / 2);
    const OUT = "#141622";
    const P = {
      front: {
        dark: "#452477", shade: "#6035a3", base: "#7d49c5", light: "#9c68e2", high: "#bd91f3",
        gDark: "#987047", gMid: "#c49c5d", g: "#e3bf7d", gLight: "#ffe7a8"
      },
      rear: {
        dark: "#30204f", shade: "#412868", base: "#52337f", light: "#654097", high: "#7851ab",
        gDark: "#79583f", gMid: "#97734d", g: "#b8935d", gLight: "#d2b17b"
      },
      tan: {
        dark: "#70452d", shade: "#965f36", base: "#bc7d43", light: "#d89d55", high: "#edc17a",
        gDark: "#9c6b3e", gMid: "#c99b5e", g: "#efd399", gLight: "#fff0bf"
      }
    };
    const grid = Array.from({length:N}, () => Array(N).fill(null));
    const TAU5 = Math.PI * 2 / 5;

    function makeStar(deg, radius, inner) {
      const rot = deg * Math.PI / 180;
      const R = radius * S, r = inner * S;
      const pts = [];
      for (let i = 0; i < 10; i++) {
        const a = rot + i * Math.PI / 5, rr = i % 2 ? r : R;
        pts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
      }
      const m = Array.from({length:N}, () => Array(N).fill(false));
      for (let y = 2; y < N - 2; y++) for (let x = 2; x < N - 2; x++) {
        const px = x - C, py = y - C;
        let hit = false;
        for (let i = 0, j = 9; i < 10; j = i++) {
          const [xi, yi] = pts[i], [xj, yj] = pts[j];
          if (((yi > py) !== (yj > py)) && (px < (xj - xi) * (py - yi) / (yj - yi) + xi)) hit = !hit;
        }
        m[y][x] = hit;
      }
      for (let y = 2; y < N - 2; y++) for (let x = 2; x < C; x++) {
        const mx = 2 * C - x;
        if (mx >= 0 && mx < N) m[y][mx] = m[y][x];
      }
      return {rot, R, r, m};
    }
    const at = (m,x,y) => x >= 0 && y >= 0 && x < N && y < N && !!m[y][x];

    function paint(star, p, rear) {
      const {rot, R, r, m} = star;
      const vx = r * Math.cos(Math.PI / 5), vy = r * Math.sin(Math.PI / 5);
      const ex = vx - R, ey = vy;
      const len = Math.hypot(ex, ey);
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        if (!m[y][x]) continue;
        const dx = x - C, dy = y - C;
        const k = Math.round((Math.atan2(dy, dx) - rot) / TAU5);
        const a = rot + k * TAU5;
        const ux = Math.cos(a), uy = Math.sin(a);
        const along = dx * ux + dy * uy;
        const across = -dx * uy + dy * ux;
        const c = Math.abs(across);
        const side = across < 0 ? -1 : 1;

        // Distance inward from the straight outer edge of this arm.
        const edgeDist = (ex * (c - vy) - ey * (along - vx)) / len;
        const nx = -uy * side, ny = ux * side;
        const illum = -.70 * nx - .71 * ny;
        const overall = -.70 * ux - .71 * uy;
        const lit = illum + overall * .18;
        const t = along / R;

        let col;
        if (lit > .48) col = p.light;
        else if (lit > -.02) col = p.base;
        else if (lit > -.50) col = p.shade;
        else col = p.dark;

        // A secondary facet along each raised ridge gives the arms a folded form.
        const halfWidth = Math.max(.65, along >= vx
          ? vy * (R - along) / (R - vx)
          : Math.max(0, along) * Math.tan(Math.PI / 5));
        const rel = c / halfWidth;

        if (t > .30 && t < .97) {
          if (rel < .43) {
            if (lit > .48) col = t > .43 ? p.high : p.light;
            else if (lit > -.02) col = p.light;
            else if (lit > -.50) col = p.base;
            else col = p.shade;
          } else if (rel > .77 && lit <= -.02) {
            col = lit > -.50 ? p.dark : p.dark;
          }
        }

        // Golden-tan bevels run parallel to both sides of every arm.
        const bevel = (rear ? 1.55 : 2.15) * S;
        if (along >= vx - 1.5 * S && edgeDist < bevel) {
          if (lit > .48) col = edgeDist < .9 * S && !rear ? p.gLight : p.g;
          else if (lit > -.02) col = p.g;
          else col = edgeDist < .85 * S ? p.gDark : p.gMid;
        }

        // Raised central ridge, tapering from the hub toward the point.
        const ridgeStart = (rear ? 19 : 10) * S;
        const ridgeEnd = R - 2.5 * S;
        if (along >= ridgeStart && along <= ridgeEnd) {
          const progress = (along - ridgeStart) / (ridgeEnd - ridgeStart);
          const ridgeW = ((rear ? .65 : 1.65) - progress * (rear ? .15 : 1.05)) * S;
          if (c <= ridgeW) {
            if (back) col = lit > 0 ? p.gMid : p.gDark;
            else if (rear) col = overall > .3 ? p.gLight : p.g;
            else col = c < .5 * S && overall > .2 ? p.gLight : lit > -.02 ? p.gLight : p.g;
          }
        }
        grid[y][x] = col;
      }

      // Merge isolated interior color pixels into neighboring clusters.
      const snapshot = grid.map(row => row.slice());
      for (let y = 1; y < N-1; y++) for (let x = 1; x < N-1; x++) {
        if (!m[y][x]) continue;
        const col = snapshot[y][x];
        let connected = false;
        const counts = new Map();
        for (const [ox,oy] of [[1,0],[-1,0],[0,1],[0,-1]]) {
          const v = snapshot[y+oy][x+ox];
          if (v === col) connected = true;
          if (v && at(m,x+ox,y+oy)) counts.set(v,(counts.get(v)||0)+1);
        }
        if (!connected && counts.size) {
          // Preserve intentional diagonal ridge lines.
          const diagonal = [[1,1],[-1,-1],[1,-1],[-1,1]].some(([ox,oy]) => snapshot[y+oy][x+ox] === col);
          if (!diagonal) {
            const best = [...counts.entries()].sort((u,v)=>v[1]-u[1])[0];
            grid[y][x] = best[0];
          }
        }
      }
    }

    const front = makeStar(-90, doubleStar ? 34.8 : 36.0, doubleStar ? 16.6 : 18.0);
    if (doubleStar) {
      const rear = makeStar(-54, 36.8, 18.0);
      paint(rear, P.rear, true);
      for (let y=0;y<N;y++) for(let x=0;x<N;x++) {
        if(!rear.m[y][x] || front.m[y][x]) continue;
        const m=front.m;
        if(at(m,x-1,y)||at(m,x+1,y)||at(m,x,y-1)||at(m,x,y+1)) {
          grid[y][x]=OUT;
        } else if(at(m,x-2,y)||at(m,x,y-2)||at(m,x-1,y-1)||at(m,x-2,y-1)||at(m,x-1,y-2)) {
          grid[y][x]=P.rear.dark;
        }
      }
    }
    const p = doubleStar ? P.front : P.tan;
    paint(front,p,false);

    // Octagonal setting and cut gem, with a dark rim around each layer.
    for(let y=0;y<N;y++) for(let x=0;x<N;x++) {
      const dx=(x-C)/S, dy=(y-C)/S;
      const ax=Math.abs(dx), ay=Math.abs(dy);
      const d=Math.max(ax,ay,(ax+ay)/Math.SQRT2);
      if(d>12.2) continue;
      const direction=dx*.707+dy*.707;

      if(back) {
        if(d<=10.0) {
          let col=p.base;
          if(d>8.9) col=OUT;
          else if(d>6.8) col=direction < -3 ? p.gLight : direction < 2 ? p.g : p.gMid;
          else if(d>5.8) col=p.dark;
          else if(direction < -2.5) col=p.light;
          else if(direction > 3) col=p.dark;
          else col=p.shade;
          grid[y][x]=col;
        }
        continue;
      }

      if(d>11.0) { grid[y][x]=OUT; continue; }
      if(d>8.6) {
        let col="#d9b371";
        if(direction < -5) col="#ffedb5";
        else if(direction < -1) col="#efd096";
        else if(direction > 6) col="#8f6942";
        else if(direction > 2) col="#b58d55";
        if(d<9.4 && direction< -1) col="#c49c5d";
        grid[y][x]=col;
        continue;
      }
      if(d>7.5) { grid[y][x]="#351329"; continue; }

      // Eight crown facets surrounding a smaller octagonal table.
      const angle=Math.atan2(dy,dx);
      const sector=((Math.round(angle/(Math.PI/4))%8)+8)%8;
      // 0 right, 1 lower-right, 2 bottom, 3 lower-left,
      // 4 left, 5 upper-left, 6 top, 7 upper-right.
      const crown=[
        "#d92370", "#941b70", "#b51e89", "#d52b9c",
        "#ed397e", "#ff6b86", "#f44360", "#e52c58"
      ];
      const table=[
        "#ed367d", "#d62a91", "#cf289c", "#e332a2",
        "#f44487", "#ff7791", "#fa5278", "#f33c6d"
      ];
      grid[y][x]=d<=3.8 ? table[sector] : crown[sector];
    }

    if(!back) {
      // Upper-left specular highlight and a small reflected lower facet.
      const mark=(x,y,col)=> {
        x=C+Math.round(x*S); y=C+Math.round(y*S);
        if(grid[y]&&grid[y][x])grid[y][x]=col;
      };
      for(const [x,y] of [[-4,-4],[-3,-5],[-4,-5],[-5,-4],[-5,-3],[-4,-3],[-3,-4]]) {
        mark(x,y,"#ffffff");
      }
      for(const [x,y] of [[-2,-5],[-5,-2],[-3,-3]]) mark(x,y,"#ffd6e5");
      for(const [x,y] of [[2,5],[3,5],[4,4],[5,3]]) mark(x,y,"#f56ac0");
    }

    for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(grid[y][x])b.px(x,y,grid[y][x]);
  }


  // Directional top-left multi-tone shaded ellipse/circle helper for crisp pixel art
  function shadedEllipse(b, cx, cy, rx, ry, pal, opts = {}) {
    const x0 = Math.floor(cx - rx - 1), x1 = Math.ceil(cx + rx + 1);
    const y0 = Math.floor(cy - ry - 1), y1 = Math.ceil(cy + ry + 1);
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        const nx = (x - cx) / rx, ny = (y - cy) / ry;
        const r2 = nx * nx + ny * ny;
        if (r2 > 1.0) continue;
        if (opts.clip && !opts.clip(x, y, nx, ny)) continue;
        const nz = Math.sqrt(Math.max(0, 1.0 - r2));
        // Light from top-left-front
        const lit = -0.58 * nx - 0.62 * ny + 0.52 * nz;
        let col = pal.base;
        if (lit > 0.76 && pal.high) col = pal.high;
        else if (lit > 0.42 && pal.light) col = pal.light;
        else if (lit < -0.18 && pal.dark) col = pal.dark;
        else if (lit < 0.08 && pal.shade) col = pal.shade;
        b.px(x, y, col);
      }
    }
  }

  // Detailed 80x80 dragon and psychic sprites, painted directly as pixel clusters.
  function spritePainter(b) {
    const N=80, OUT="#141622";
    const g=Array.from({length:N},()=>Array(N).fill(null));
    const borderOnly=Array.from({length:N},()=>Array(N).fill(false));
    const inside=(x,y)=>x>=0&&y>=0&&x<N&&y<N;
    const mask=()=>Array.from({length:N},()=>Array(N).fill(false));
    const at=(m,x,y)=>inside(x,y)&&m[y][x];
    let mirror=false;
    const tx=x=>mirror?79-x:x;

    function polygon(points) {
      const m=mask();
      if(!points.length)return m;
      let minX=N,maxX=0,minY=N,maxY=0;
      for(const [x,y] of points){
        if(x<minX)minX=x;if(x>maxX)maxX=x;
        if(y<minY)minY=y;if(y>maxY)maxY=y;
      }
      minX=Math.max(0,Math.floor(minX));maxX=Math.min(N-1,Math.ceil(maxX));
      minY=Math.max(0,Math.floor(minY));maxY=Math.min(N-1,Math.ceil(maxY));
      for(let y=minY;y<=maxY;y++){
        const py=y+.5,cross=[];
        for(let i=0,j=points.length-1;i<points.length;j=i++){
          const [xi,yi]=points[i],[xj,yj]=points[j];
          if((yi>py)!==(yj>py))cross.push((xj-xi)*(py-yi)/(yj-yi)+xi);
        }
        cross.sort((a,c)=>a-c);
        for(let k=0;k+1<cross.length;k+=2){
          const x0=Math.max(0,Math.ceil(cross[k]-.5));
          const x1=Math.min(N-1,Math.ceil(cross[k+1]-.5)-1);
          for(let x=x0;x<=x1;x++)m[y][mirror?79-x:x]=true;
        }
      }
      return m;
    }
    function path(d) {
      const tok=d.match(/[MLQCZ]|-?(?:\d+\.?\d*|\.\d+)/g)||[];
      let i=0,cmd="",cx=0,cy=0;
      const pts=[];
      const num=()=>Number(tok[i++]);
      while(i<tok.length){
        if(/^[MLQCZ]$/.test(tok[i]))cmd=tok[i++];
        if(cmd==="M"||cmd==="L"){cx=num();cy=num();pts.push([cx,cy]);if(cmd==="M")cmd="L";}
        else if(cmd==="Q"){
          const ax=num(),ay=num(),ex=num(),ey=num();
          for(let k=1;k<=16;k++){const t=k/16,u=1-t;pts.push([u*u*cx+2*u*t*ax+t*t*ex,u*u*cy+2*u*t*ay+t*t*ey]);}
          cx=ex;cy=ey;
        }else if(cmd==="C"){
          const ax=num(),ay=num(),bx=num(),by=num(),ex=num(),ey=num();
          for(let k=1;k<=20;k++){const t=k/20,u=1-t;pts.push([
            u*u*u*cx+3*u*u*t*ax+3*u*t*t*bx+t*t*t*ex,
            u*u*u*cy+3*u*u*t*ay+3*u*t*t*by+t*t*t*ey]);}
          cx=ex;cy=ey;
        }else if(cmd==="Z"){cmd="";}
        else i++;
      }
      return polygon(pts);
    }
    function tube(ctrl) {
      const samples=[];
      for(let i=0;i<ctrl.length-1;i++){
        const p0=ctrl[Math.max(0,i-1)],p1=ctrl[i],p2=ctrl[i+1],p3=ctrl[Math.min(ctrl.length-1,i+2)];
        const steps=Math.max(4,Math.ceil(Math.hypot(p2[0]-p1[0],p2[1]-p1[1])*2));
        for(let k=0;k<steps;k++){
          const t=k/steps,t2=t*t,t3=t2*t;
          const p=[0,1,2].map(j=>{
            if(j===2)return p1[2]+(p2[2]-p1[2])*t;
            return .5*((2*p1[j])+(-p0[j]+p2[j])*t+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*t2+(-p0[j]+3*p1[j]-3*p2[j]+p3[j])*t3);
          });
          samples.push([mirror?80-p[0]:p[0],p[1],p[2]]);
        }
      }
      const last=ctrl[ctrl.length-1];samples.push([mirror?80-last[0]:last[0],last[1],last[2]]);
      const m=mask();
      const best=new Map();
      for(const sample of samples){
        const [sx,sy,r]=sample;
        const x0=Math.max(0,Math.floor(sx-r)),x1=Math.min(N-1,Math.ceil(sx+r));
        const y0=Math.max(0,Math.floor(sy-r)),y1=Math.min(N-1,Math.ceil(sy+r));
        for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
          const q=((x+.5-sx)**2+(y+.5-sy)**2)/(r*r||1);
          if(q<=1){
            m[y][x]=true;
            const k=y*N+x,old=best.get(k);
            if(!old||q<old[0])best.set(k,[q,sample]);
          }
        }
      }
      m.samples=samples;
      m.nearest=best;
      return m;
    }
    function union(...ms){
      const m=mask();
      for(let y=0;y<N;y++)for(let x=0;x<N;x++)m[y][x]=ms.some(a=>a[y][x]);
      return m;
    }
    function intersect(a,b2){return a.map((row,y)=>row.map((v,x)=>v&&b2[y][x]));}
    const D4=[[1,0],[-1,0],[0,1],[0,-1]];

    function tone(p,l){
      if(Array.isArray(p))return p;
      if(l>.73)return p.high;
      if(l>.39)return p.light;
      if(l>-.02)return p.base;
      if(l>-.39)return p.shade;
      return p.dark;
    }
    function paint(m,p,o={}) {
      const shape=o.clip?intersect(m,o.clip):m;
      if(o.edge!==false){
        const edge=[];
        for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){
          if(shape[y][x])continue;
          if(D4.some(([dx,dy])=>at(shape,x+dx,y+dy))){
            if(o.edge==="inner")continue;
            if(!o.onlyOver||g[y][x])edge.push([x,y]);
          }
        }
        for(const [x,y] of edge){g[y][x]=o.line||OUT;borderOnly[y][x]=true;}
      }
      if(typeof p==="string"){
        for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(shape[y][x]){g[y][x]=p;borderOnly[y][x]=false;}
        return shape;
      }

      // Rounded height field from the silhouette, smoothed to keep broad shading clusters.
      let d=Array.from({length:N},(_,y)=>Array.from({length:N},(_,x)=>shape[y][x]?99:0));
      for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(d[y][x]){
        d[y][x]=Math.min(d[y][x],(x?d[y][x-1]:0)+1,(y?d[y-1][x]:0)+1,
          (x&&y?d[y-1][x-1]:0)+1.414,(x<N-1&&y?d[y-1][x+1]:0)+1.414);
      }
      for(let y=N-1;y>=0;y--)for(let x=N-1;x>=0;x--)if(d[y][x]){
        d[y][x]=Math.min(d[y][x],(x<N-1?d[y][x+1]:0)+1,(y<N-1?d[y+1][x]:0)+1,
          (x<N-1&&y<N-1?d[y+1][x+1]:0)+1.414,(x&&y<N-1?d[y+1][x-1]:0)+1.414);
      }
      const rad=o.rad||6;
      let h=d.map(row=>row.map(v=>{const t=Math.min(1,v/rad);return Math.sqrt(1-(1-t)*(1-t))*rad;}));
      for(let pass=0;pass<3;pass++){
        const old=h;
        h=old.map((row,y)=>row.map((v,x)=>{
          if(!shape[y][x])return 0;
          let s=0;
          for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)s+=inside(x+dx,y+dy)?old[y+dy][x+dx]:0;
          return s/9;
        }));
      }
      const vals=Array.from({length:N},()=>Array(N).fill(0));
      for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(shape[y][x]){
        const hv=(xx,yy)=>inside(xx,yy)?h[yy][xx]:0;
        let nx=-(hv(x+1,y)-hv(x-1,y))*.5;
        let ny=-(hv(x,y+1)-hv(x,y-1))*.5;
        if(shape===m&&m.samples){
          const nearest=m.nearest.get(y*N+x);
          if(nearest){
            const bs=nearest[1];
            nx=(x+.5-bs[0])/Math.max(.7,bs[2]);
            ny=(y+.5-bs[1])/Math.max(.7,bs[2]);
          }
        }
        const len=Math.hypot(nx,ny);
        if(len>1){nx/=len;ny/=len;}
        const nz=Math.sqrt(Math.max(0,1-nx*nx-ny*ny));
        vals[y][x]=-.52*nx-.57*ny+.43*nz-.12+(o.bias||0);
      }
      // Blend local edge shading with the overall volume for smoother clusters.
      let minX=N,maxX=0,minY=N,maxY=0;
      for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(shape[y][x]){
        if(x<minX)minX=x;if(x>maxX)maxX=x;if(y<minY)minY=y;if(y>maxY)maxY=y;
      }
      const cx=(minX+maxX)/2,cy=(minY+maxY)/2;
      const rx=Math.max(2,(maxX-minX+1)/2),ry=Math.max(2,(maxY-minY+1)/2);
      const smooth=vals.map(row=>row.slice());
      for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++)if(shape[y][x]){
        let sum=0,count=0;
        for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)if(at(shape,x+dx,y+dy)){
          const w=3-Math.max(Math.abs(dx),Math.abs(dy));
          sum+=vals[y+dy][x+dx]*w;count+=w;
        }
        const gx=(x-cx)/rx,gy=(y-cy)/ry;
        const global=-.42*gx-.43*gy+.20;
        const mix=m.samples ? .15 : .38;
        smooth[y][x]=(sum/count)*(1-mix)+global*mix;
      }
      for(let y=0;y<N;y++)vals[y]=smooth[y];

      // Remove single-pixel shading speckles while retaining the shape.
      const levels=[p.high,p.light,p.base,p.shade,p.dark];
      const idx=Array.from({length:N},()=>Array(N).fill(-1));
      for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(shape[y][x])idx[y][x]=levels.indexOf(tone(p,vals[y][x]));
      for(let pass=0;pass<2;pass++){
        const changes=[];
        for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++)if(shape[y][x]){
          const counts=new Map();
          for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if((dx||dy)&&shape[y+dy][x+dx]){
            const v=idx[y+dy][x+dx];counts.set(v,(counts.get(v)||0)+1);
          }
          let same=D4.filter(([dx,dy])=>idx[y+dy][x+dx]===idx[y][x]).length;
          if(same<=2){
            let best=idx[y][x],count=0;
            for(const [v,c] of counts)if(c>count){best=v;count=c;}
            if(count>=3)changes.push([x,y,best]);
          }
        }
        for(const [x,y,v] of changes)idx[y][x]=v;
      }
      for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(shape[y][x]){g[y][x]=levels[idx[y][x]];borderOnly[y][x]=false;}
      return shape;
    }
    function P(d,p,o){return paint(path(d),p,o);}
    function T(c,p,o){return paint(tube(c),p,o);}
    function px(x,y,c){x=tx(Math.round(x));y=Math.round(y);if(inside(x,y)){g[y][x]=c;borderOnly[y][x]=false;}}
    function line(points,c,clip){
      for(let i=0;i<points.length-1;i++){
        let x0=Math.round(points[i][0]),y0=Math.round(points[i][1]);
        const x1=Math.round(points[i+1][0]),y1=Math.round(points[i+1][1]);
        const dx=Math.abs(x1-x0),sx=x0<x1?1:-1,dy=-Math.abs(y1-y0),sy=y0<y1?1:-1;
        let err=dx+dy;
        while(true){
          const xx=tx(x0);
          if(!clip||at(clip,xx,y0))px(x0,y0,c);
          if(x0===x1&&y0===y1)break;
          const e=2*err;
          if(e>=dy){err+=dy;x0+=sx;}
          if(e<=dx){err+=dx;y0+=sy;}
        }
      }
    }
    function stamp(x,y,rows,pal){
      rows.forEach((r,j)=>[...r].forEach((ch,i)=>{if(ch!=="."&&pal[ch])px(x+i,y+j,pal[ch]);}));
    }
    let effectFn=null,initialFrame=0;
    function effect(fn,frame){effectFn=fn;initialFrame=frame;}

    function finalize(target){
      // Add the exterior outline only around artwork, never around another outline.
      const edge=[];
      for(let y=0;y<N;y++)for(let x=0;x<N;x++){
        if(!g[y][x]&&D4.some(([dx,dy])=>inside(x+dx,y+dy)&&g[y+dy][x+dx]&&!borderOnly[y+dy][x+dx]))edge.push([x,y]);
      }
      for(const [x,y] of edge){g[y][x]=OUT;borderOnly[y][x]=true;}

      // Remove redundant exterior outline pixels left by overlapping parts.
      for(let pass=0;pass<3;pass++){
        const remove=[];
        for(let y=0;y<N;y++)for(let x=0;x<N;x++){
          if(!g[y][x]||!borderOnly[y][x])continue;
          const touchesArt=D4.some(([dx,dy])=>inside(x+dx,y+dy)&&g[y+dy][x+dx]&&!borderOnly[y+dy][x+dx]);
          if(touchesArt)continue;
          let exposed=false;
          for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
            if(!inside(x+dx,y+dy)||!g[y+dy][x+dx])exposed=true;
          }
          if(exposed)remove.push([x,y]);
        }
        for(const [x,y] of remove){g[y][x]=null;borderOnly[y][x]=false;}
        if(!remove.length)break;
      }
      target.ctx.clearRect(0,0,N,N);
      const img=target.ctx.createImageData(N,N);
      for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(g[y][x]){
        const c=g[y][x],i=(y*N+x)*4;
        img.data[i]=parseInt(c.slice(1,3),16);
        img.data[i+1]=parseInt(c.slice(3,5),16);
        img.data[i+2]=parseInt(c.slice(5,7),16);
        img.data[i+3]=255;
      }
      target.ctx.putImageData(img,0,0);
    }

    function finish(){
      if(!effectFn){finalize(b);return;}
      const baseG=g.map(row=>row.slice());
      const baseBorder=borderOnly.map(row=>row.slice());
      b.renderEffect=(target,frame)=>{
        for(let y=0;y<N;y++){
          g[y]=baseG[y].slice();
          borderOnly[y]=baseBorder[y].slice();
        }
        effectFn(frame);
        finalize(target);
      };
      b.renderEffect(b,initialFrame);
    }
    return {g,path,tube,union,intersect,paint,P,T,px,line,stamp,finish,
      setMirror(v){mirror=v;},effect,OUT};
  }

  const REDRAW_COLORS = {
    orange:{high:"#ffc16b",light:"#ffa344",base:"#f47e2e",shade:"#cb5525",dark:"#963b25"},
    orangeFar:{high:"#f5a04d",light:"#e98436",base:"#d86b2b",shade:"#b34a24",dark:"#843526"},
    cream:{high:"#fff7d6",light:"#ffedb5",base:"#f3d899",shade:"#d7b475",dark:"#ae8853"},
    teal:{high:"#78d6c4",light:"#45b8ac",base:"#299b99",shade:"#207583",dark:"#19566f"},
    yellow:{high:"#fff4a3",light:"#ffe66c",base:"#f4cc43",shade:"#d5a12d",dark:"#a36d24"}
  };

  function drawCharizardFlame(a,cx,cy,frame) {
    const f=d=>{let n=0;return d.replace(/-?\d+(?:\.\d+)?/g,v=>String(Number(v)+(n++%2===0?cx:cy)));};
    const tips=[
      [2,-15],
      [0,-16],
      [-2,-14],
      [1,-13]
    ];
    const [tx,ty]=tips[frame%4];
    a.P(f("M -5 0 C -7 -3 -5 -6 -4 -8 Q -3 -5 -2 -5 C -3 -9 "+(tx-1)+" "+(ty+3)+" "+tx+" "+ty+
      " Q 1 -9 4 -7 Q 5 -6 5 -4 L 6 -7 C 8 -2 7 3 3 5 Q -2 6 -5 0 Z"),"#df382b");
    a.P(f("M -4 0 C -5 -3 -3 -4 -3 -5 Q -2 -3 -1 -3 C -1 -7 "+(tx*.6)+" "+(ty+5)+" "+(tx*.6)+" "+(ty+4)+
      " C 2 -8 5 -5 5 -1 Q 6 2 2 4 Q -2 5 -4 0 Z"),"#ff912c",{edge:false});
    a.P(f("M -2 1 C -3 -1 -1 -3 0 -6 C 1 -3 3 -2 3 0 Q 3 3 0 4 Q -2 3 -2 1 Z"),"#ffe65c",{edge:false});
    a.stamp(cx-1,cy+1,[".YY","YYY",".Y."],{Y:"#fffbd0"});
  }

  function drawDetailedCharizard(b,back,frame=0) {
    const a=spritePainter(b),{P,T,path,tube,union,paint,px,line,stamp}=a;
    const {orange:O,orangeFar:F,cream:C,teal:W}=REDRAW_COLORS;
    const K="#141622", seam="#8e3c25";
    // Player's back view turns toward the opposing Pokémon on the upper right.
    a.setMirror(back);

    function wing(side) {
      const X=x=>side<0?x:80-x;
      const pt=(x,y)=>[X(x),y+(side>0?2:0)];
      function mp(d){let n=0;return d.replace(/-?\d+(?:\.\d+)?/g,v=>{const z=Number(v);return String(n++%2===0?X(z):z+(side>0?2:0));});}
      const WP=(d,p,o)=>P(mp(d),p,o);
      const L=(pts,c,clip)=>line(pts.map(([x,y])=>pt(x,y)),c,clip);

      // Broad, swept-back wing with a scalloped trailing membrane.
      const outer=WP("M 37 43 C 33 31 28 17 21 10 L 17 8 C 12 8 6 12 2 17 L 3 36 Q 7 32 11 34 L 12 48 Q 17 41 22 43 L 26 53 Q 30 47 35 49 L 38 51 Z",O,{rad:3});
      const mem=WP("M 34 44 C 30 32 25 20 19 12 C 13 11 8 15 5 19 L 5 31 Q 9 30 13 33 L 14 43 Q 18 38 23 41 L 26 49 Q 30 44 35 46 Z",W,{edge:false,rad:5});

      WP("M 19 12 L 5 19 L 5 31 Q 9 30 13 33 Z",W.light,{edge:false,clip:mem});
      WP("M 19 12 L 13 33 L 14 43 Q 18 38 23 41 Z",W.base,{edge:false,clip:mem});
      WP("M 20 13 L 23 41 L 26 49 Q 30 44 35 46 Z",W.shade,{edge:false,clip:mem});
      WP("M 18 13 L 6 20 L 6 25 Q 12 18 19 16 Z",W.high,{edge:false,clip:mem});
      WP("M 19 17 L 14 33 L 15 39 Q 17 28 21 21 Z",W.light,{edge:false,clip:mem});
      WP("M 28 31 L 34 45 L 29 45 Z",W.dark,{edge:false,clip:mem});
      WP("M 13 36 L 14 46 L 16 42 L 15 36 Z",W.shade,{edge:false,clip:mem});

      // Slender finger bones without heavy double outlines.
      const ribs=[
        "M 18 10 L 21 12 Q 13 15 8 20 L 3 36 L 3 27 Q 5 17 12 13 Z",
        "M 18 11 L 20 12 Q 17 24 15 32 L 12 48 L 12 37 Q 14 24 18 11 Z",
        "M 20 12 L 22 13 Q 23 26 24 35 L 26 53 L 23 43 Q 21 28 20 12 Z"
      ];
      for(const rib of ribs)WP(rib,O.base,{edge:false,clip:outer});
      L([[18,11],[11,16],[5,20],[4,27],[3,35]],O.light,outer);
      L([[19,13],[17,23],[14,36],[12,46]],O.light,outer);
      L([[21,14],[22,28],[24,42],[25,50]],O.light,outer);
      L([[20,15],[18,25],[16,34],[14,43]],O.dark,mem);
      L([[23,23],[24,36],[26,48]],O.shade,mem);

      // Thick leading arm from shoulder to wrist.
      T([[36,43,3.0],[32,31,2.8],[26,19,2.6],[19,10,2.4]].map(([x,y,r])=>{
        const q=pt(x,y);return [q[0],q[1],r];
      }),O);
      WP("M 17 11 L 16 7 L 14 3 L 19 6 L 22 10 L 20 13 Z",C);
      return outer;
    }

    function claw(x,y,dir=-1) {
      // Curved cream claw pointing outward.
      const d=dir<0
        ? "M 3 0 Q -1 0 -2 3 L -2 5 Q 0 3 2 3 L 4 2 Z"
        : "M 0 0 Q 3 0 4 2 L 5 5 Q 2 3 0 3 Z";
      let n=0;P(d.replace(/-?\d+(?:\.\d+)?/g,v=>String(Number(v)+(n++%2===0?x:y))),C,{rad:2});
    }

    if(!back){
      wing(-1);wing(1);

      // Far arm, held out from the chest.
      T([[47,37,4.2],[53,41,3.6],[57,36,2.8],[58,32,2.4]],F);
      P("M 55 33 L 54 29 L 56 27 L 57 30 L 59 26 L 61 27 L 60 31 L 63 29 L 64 31 L 61 36 L 57 37 Z",F,{rad:2});
      claw(58,25,-1);
      P("M 62 29 L 66 27 L 65 31 Z",C);
      P("M 54 29 L 53 25 L 56 27 Z",C);

      // Long tail curves around the right foot and rises into the flame.
      T([[45,59,5.5],[52,66,4.8],[60,70,3.6],[67,68,2.5],[70,62,1.6],[70,57,.9]],O);
      line([[53,68],[58,70],[63,70]],O.shade);

      // Far leg.
      P("M 42 53 C 51 52 55 58 52 65 L 50 71 Q 52 73 55 74 L 55 77 L 42 77 L 41 70 C 37 64 37 56 42 53 Z",F,{rad:5});
      P("M 41 73 Q 47 71 51 73 L 55 74 Q 57 76 55 78 L 40 78 Z",C,{rad:2});
      P("M 42 72 Q 47 70 51 72 L 53 74 L 42 75 Z",O,{edge:false});
      claw(51,73,1);

      // Near leg, with a broad thigh and three-toed foot.
      P("M 29 52 C 21 54 20 62 24 67 L 25 71 Q 21 73 18 74 L 17 77 Q 24 79 34 77 L 36 69 C 40 62 38 53 29 52 Z",O,{rad:6});

      // Neck and torso share one continuous silhouette.
      const neck=tube([[36,22,5.3],[37,28,5.0],[38,34,6.1],[38,41,8.5]]);
      const torso=path("M 32 33 C 26 35 25 41 27 47 C 28 52 26 56 28 62 C 30 69 36 72 42 69 C 49 67 52 60 50 53 C 49 47 51 41 47 36 C 44 32 37 31 32 33 Z");
      const body=paint(union(neck,torso),O,{rad:8});

      // Cream throat and belly.
      const belly=P("M 33 24 Q 37 24 37 29 C 36 34 39 35 42 37 C 47 41 47 48 46 53 C 46 61 42 67 37 68 C 32 67 30 62 30 56 C 29 49 29 43 30 38 C 31 33 31 28 33 24 Z",C,{rad:5,clip:body,edge:false});
      line([[31,40],[34,42],[38,42],[42,40],[45,39]],C.shade,belly);
      line([[30,47],[34,48],[39,48],[44,46]],C.shade,belly);
      line([[30,53],[34,54],[40,54],[45,52]],C.shade,belly);
      line([[31,59],[35,60],[40,60],[44,58]],C.shade,belly);
      line([[32,64],[36,65],[41,63]],C.shade,belly);
      line([[42,44],[43,46],[43,49]],C.high,belly);

      // Pectoral and abdominal muscle definition.
      line([[43,36],[46,37],[48,40]],O.light,body);
      line([[46,43],[48,45],[47,49]],seam,body);
      line([[28,44],[27,47],[28,50]],O.shade,body);

      // Reinforce the near thigh overlap over the lower torso.
      P("M 29 57 C 23 57 21 62 23 67 L 25 71 Q 20 72 18 74 Q 16 77 19 78 L 34 78 L 36 74 L 35 69 C 39 64 36 57 29 57 Z",O,{rad:5});
      P("M 18 76 Q 26 77 35 75 L 35 78 L 18 78 Z",C,{edge:false});
      line([[24,62],[25,60],[28,59]],O.high);
      line([[29,68],[32,68],[34,66]],O.shade);

      // Toe divisions and cream claws.
      claw(17,73,-1);
      P("M 23 74 Q 21 75 21 78 L 25 78 Q 26 75 25 74 Z",C,{rad:2});
      P("M 29 74 Q 27 75 27 78 L 31 78 Q 32 75 31 74 Z",C,{rad:2});
      line([[34,73],[34,76]],seam);
      P("M 41 74 L 40 78 L 44 78 L 44 74 Z",C,{rad:2});
      P("M 47 74 L 46 78 L 50 78 L 49 74 Z",C,{rad:2});

      // Near arm: muscular upper arm, bent elbow, forward clawed hand.
      T([[29,37,4.5],[23,42,3.8],[19,43,3.1],[16,38,2.6]],O);
      P("M 18 40 L 14 38 L 12 35 L 14 33 L 16 35 L 16 31 L 18 30 L 19 34 L 22 32 L 23 34 L 21 39 Z",O,{rad:2});
      P("M 16 32 L 15 28 L 18 30 L 19 32 Z",C);
      P("M 12 35 L 9 32 L 12 32 L 15 34 Z",C);
      P("M 21 33 L 23 29 L 24 32 L 23 35 Z",C);
      line([[26,38],[23,40]],O.high);

      // Two horns sweep back from the skull.
      P("M 29 13 C 30 8 34 5 38 3 C 36 7 35 11 35 15 Z",F,{rad:2});
      P("M 37 14 C 41 10 44 7 48 6 C 46 10 45 15 42 20 Z",O,{rad:2});

      // Head in left-facing three-quarter view.
      const head=P("M 31 11 C 36 9 41 11 43 15 L 45 17 L 43 19 L 45 21 L 41 24 C 39 28 34 29 29 28 L 22 27 Q 18 26 18 23 L 17 20 Q 17 17 21 16 L 26 15 Q 28 12 31 11 Z",O,{rad:5});
      // Open mouth and lower jaw.
      P("M 18 21 L 26 22 L 35 20 L 33 25 L 27 27 L 20 26 Z","#56252b",{edge:false});
      P("M 24 26 Q 28 23 32 24 L 28 27 Z","#d9574b",{edge:false});
      P("M 19 26 L 27 27 L 34 24 L 37 25 Q 34 30 28 30 L 22 29 Q 19 29 19 26 Z",O,{rad:2});
      line([[18,21],[25,22],[31,21],[35,20]],K);
      P("M 20 22 L 23 22 L 21 26 Z",C.high,{edge:false});
      P("M 29 22 L 32 21 L 30 25 Z",C.high,{edge:false});
      P("M 25 27 L 27 27 L 27 24 Z",C.high,{edge:false});
      px(19,18,K);px(20,18,O.dark);

      // Near eye and smaller far eye, both with bright catchlights.
      stamp(29,14,[
        "....KKK",
        "..KKKKK",
        "KKWKVK.",
        ".KWKVBK",
        "..KKKK."
      ],{K,W:"#ffffff",V:"#287fa5",B:"#55c4d5"});
      stamp(24,15,[
        "KK..",
        "KKKK",
        "WKVK",
        ".KKK"
      ],{K,W:"#ffffff",V:"#36a5c2"});
      line([[30,11],[34,11],[37,12]],O.high);
      line([[38,20],[41,19],[39,23],[36,24]],O.shade,head);
      line([[22,17],[24,16]],O.light);

      a.effect(f=>drawCharizardFlame(a,70,53,f),frame);
    }else{
      // Back view: far limbs sit behind the torso; wings attach over the shoulders.
      T([[47,37,4],[54,41,3.5],[58,36,2.7]],F);
      P("M 56 37 L 56 32 L 58 30 L 59 33 L 62 30 L 63 32 L 62 37 L 59 40 Z",F,{rad:2});
      T([[29,37,4],[22,42,3.5],[17,38,2.7]],O);
      P("M 19 40 L 14 38 L 12 34 L 14 33 L 16 35 L 16 31 L 18 31 L 21 36 Z",O,{rad:2});
      claw(12,33,-1);
      P("M 62 32 L 65 30 L 64 34 Z",C);

      P("M 42 53 C 51 52 55 59 52 66 L 50 72 L 54 75 L 54 78 L 41 78 L 40 69 C 37 63 37 56 42 53 Z",F,{rad:5});
      P("M 43 77 L 54 76 L 54 78 L 42 78 Z",C,{edge:false});
      P("M 29 53 C 22 54 20 62 24 68 L 24 72 L 18 75 L 18 78 L 34 78 L 36 69 C 40 62 38 54 29 53 Z",O,{rad:5});
      P("M 18 76 Q 26 77 35 75 L 35 78 L 18 78 Z",C,{edge:false});

      const neck=tube([[35,21,5.2],[37,28,5.2],[39,35,6.5]]);
      const torso=path("M 32 32 C 26 35 25 42 27 48 C 27 54 25 60 29 66 C 33 72 44 72 48 66 C 52 60 50 53 49 47 C 51 40 47 34 42 32 Z");
      const body=paint(union(neck,torso),O,{rad:8});

      wing(-1);wing(1);
      // Blend wing roots into the shoulder blades.
      const shoulders=P("M 31 34 Q 38 30 45 34 Q 49 39 46 45 Q 47 54 44 58 Q 37 61 32 56 Q 29 49 30 43 Q 28 38 31 34 Z",O,{rad:6,edge:false});
      line([[34,35],[32,39],[34,43],[37,44]],O.shade,body);
      line([[43,36],[45,39],[43,43],[40,44]],O.shade,body);
      for(const [x,y] of [[37,29],[38,34],[38,40],[38,46],[38,52],[38,58]]){
        line([[x,y],[x,y+1]],O.light);
        line([[x+1,y+1],[x+1,y+2]],O.shade);
      }

      // Tail emerges from the center of the back and curls to the right.
      T([[39,61,5.8],[44,68,5],[53,72,3.8],[62,71,2.8],[68,66,2],[70,58,.9]],O);
      line([[43,65],[48,69],[54,70]],O.light);

      // Rear horns and head.
      P("M 29 13 C 30 8 34 5 38 3 C 36 7 35 11 35 15 Z",F,{rad:2});
      const head=P("M 31 11 C 37 9 42 12 43 17 L 45 21 L 41 25 C 38 29 32 29 28 26 L 23 26 L 20 23 L 19 20 Q 20 17 25 16 Q 27 12 31 11 Z",O,{rad:5});
      P("M 37 14 C 41 10 44 7 48 6 C 46 10 45 15 42 20 Z",O,{rad:2});
      line([[20,23],[25,24],[29,23]],O.dark);
      // A narrow glimpse of the far eye indicates the direction of the head.
      stamp(25,16,["KKKK","KWVK",".KK."],{K,W:"#ffffff",V:"#36a5c2"});
      line([[30,12],[34,11],[37,13]],O.high);
      line([[34,20],[37,21],[35,25]],O.shade,head);

      a.effect(f=>drawCharizardFlame(a,70,54,f),frame);
    }
    a.finish();
  }
  function drawDetailedAlakazam(b,back,frame=0) {
    const a=spritePainter(b),{P,T,path,tube,union,paint,px,line,stamp}=a;
    const Y=REDRAW_COLORS.yellow;
    const YF={high:"#f4d85c",light:"#e8c344",base:"#d6ae32",shade:"#b48928",dark:"#8b6223"};
    const B={high:"#c9955d",light:"#ac7545",base:"#8e5933",shade:"#6e4029",dark:"#4e2e23"};
    const M={high:"#fffce5",light:"#fff1ac",base:"#f6dc79",shade:"#dfba4e",dark:"#b38b36"};
    const S={high:"#ffffff",light:"#edf3fa",base:"#bdcbdc",shade:"#8495b2",dark:"#53617f"};
    const K="#141622";
    a.setMirror(back);

    function spoon(side) {
      const X=x=>side<0?x-2:82-x;
      function mp(d){let n=0;return d.replace(/-?\d+(?:\.\d+)?/g,v=>String(n++%2===0?X(v):Number(v)));}
      T([[15,43,.95],[14,36,1.05],[12,28,1.25]].map(([x,y,r])=>[X(x),y,r]),S);
      P(mp("M 11 14 C 7 15 6 20 7 24 Q 9 28 12 29 C 15 28 17 23 16 19 Q 15 14 11 14 Z"),S,{rad:4});
      P(mp("M 11 16 C 8 17 8 21 9 24 Q 10 26 12 26 C 14 25 15 21 14 18 Q 13 16 11 16 Z"),
        back?S.light:S.shade,{edge:false});
      if(!back){
        P(mp("M 10 17 Q 8 19 9 22 L 11 20 L 14 18 Z"),S.high,{edge:false});
        line([[11,25],[13,25],[15,22]].map(([x,y])=>[X(x),y]),S.high);
      }else{
        line([[10,17],[9,20],[10,23],[12,25]].map(([x,y])=>[X(x),y]),S.high);
        line([[14,17],[15,20],[14,23]].map(([x,y])=>[X(x),y]),S.base);
      }
      line([[13,31],[14,36],[15,40]].map(([x,y])=>[X(x),y]),S.high);
    }

    T([[44,55,4.1],[47,61,3.2],[49,66,2.1],[50,73,1.8]],YF);
    P("M 48 71 L 52 71 L 53 74 L 57 75 Q 59 77 57 78 L 46 78 L 47 74 Z",Y,{rad:2});
    T([[34,55,4.3],[32,61,3.3],[30,66,2.2],[29,73,1.9]],Y);
    P("M 27 71 L 31 71 L 32 75 L 33 78 L 21 78 Q 20 76 23 75 L 26 74 Z",Y,{rad:2});
    for(const [x,y] of [[21,76],[25,76],[50,76],[55,76]]){
      stamp(x,y,[".W","WW"],{W:"#fff7d6"});
    }
    line([[28,75],[28,77]],Y.dark);
    line([[30,66],[32,66]],YF.shade);
    line([[48,66],[50,66]],YF.dark);

    T([[31,34,3.7],[24,39,3.0],[19,42,2.6],[13,36,2.2]],YF);
    T([[47,34,3.8],[55,39,3.0],[60,42,2.6],[67,36,2.2]],Y);

    const torso=paint(union(
      tube([[38,26,4.0],[38,33,4.0]]),
      path("M 32 31 Q 39 29 46 32 C 50 35 48 40 45 44 L 43 50 L 46 55 Q 46 59 42 61 L 39 58 L 35 61 Q 30 59 31 55 L 34 49 L 32 43 C 28 39 28 34 32 31 Z")
    ),Y,{rad:5});

    if(!back){
      const chest=P("M 32 32 Q 35 31 38 33 Q 42 30 46 32 L 47 37 Q 45 43 42 46 L 35 46 Q 32 41 31 36 Z",B,{rad:4});
      line([[38,34],[38,38],[37,41],[38,45]],B.dark,chest);
      line([[32,39],[35,40],[37,40]],B.shade,chest);
      line([[39,40],[43,40],[46,38]],B.shade,chest);
      line([[33,34],[35,33],[36,34]],B.high,chest);
      P("M 34 47 L 42 47 L 42 50 L 34 50 Z",B,{rad:2});
      line([[36,54],[39,55],[42,54]],Y.shade,torso);
    }else{
      P("M 32 32 Q 38 30 46 32 L 47 37 Q 43 41 39 40 Q 34 41 31 37 Z",B,{rad:3});
      P("M 34 47 L 42 47 L 42 50 L 34 50 Z",B,{rad:2});
      line([[38,41],[38,45]],Y.shade,torso);
      line([[38,52],[38,56]],Y.shade,torso);
      line([[34,42],[35,45]],Y.light,torso);
    }

    P("M 31 31 Q 27 31 25 35 L 24 39 Q 28 41 32 38 L 34 34 Z",B,{rad:3});
    P("M 45 31 Q 50 31 52 35 L 53 39 Q 49 41 45 38 L 44 34 Z",B,{rad:3});
    line([[26,35],[28,33],[30,33]],B.high);
    line([[46,33],[49,33],[51,35]],B.light);

    P("M 29 18 C 26 13 24 7 24 3 C 30 5 34 10 35 15 Z",Y,{rad:3});
    P("M 42 15 C 44 9 49 5 53 3 C 53 10 51 16 47 21 Z",Y,{rad:3});
    if(!back){
      P("M 29 16 L 26 7 C 30 9 32 12 33 15 Z",B,{edge:false,rad:2});
      P("M 44 16 C 46 11 48 8 51 7 C 51 12 49 16 46 18 Z",B,{edge:false,rad:2});
      line([[27,10],[29,14]],B.high);
      line([[50,9],[49,12]],B.light);
    }else{
      line([[26,7],[31,14]],Y.high);
      line([[51,6],[47,16]],Y.shade);
      P("M 28 15 L 26 7 L 29 12 L 31 15 Z",B,{edge:false,rad:2});
    }

    if(!back){
      const head=P("M 33 13 Q 40 11 45 15 Q 48 18 47 22 L 50 24 L 46 26 L 48 28 L 42 29 Q 37 33 32 30 L 27 27 L 22 25 L 18 23 Q 19 21 23 20 L 28 16 Q 30 14 33 13 Z",Y,{rad:5});
      line([[31,14],[35,13],[39,14]],Y.high);
      line([[43,17],[45,20],[44,23]],Y.shade,head);

      stamp(25,18,[
        "KKKK",
        ".KWK",
        "..KK"
      ],{K,W:"#ffffff"});
      stamp(32,17,[
        "KKKKKK",
        ".KVWVK",
        "..KKK."
      ],{K,W:"#ffffff",V:"#6d3d79"});
      line([[32,16],[36,16],[39,15]],Y.dark);
      stamp(18,22,["KKK",".KK"],{K});

      // Two long, tapering mustache strands.
      P("M 29 24 C 25 23 22 25 21 29 C 20 34 20 39 16 44 C 22 43 24 38 25 34 C 26 30 28 28 30 27 Z",M,{rad:2});
      P("M 28 24 C 33 23 36 25 38 29 C 40 34 41 40 47 44 C 46 46 41 44 38 41 C 35 37 34 31 30 28 L 27 27 Z",M,{rad:2});
      line([[25,26],[23,29],[22,34],[21,38],[19,41]],M.high);
      line([[31,25],[34,26],[36,29],[38,35],[40,39],[43,42]],M.high);
      line([[26,29],[25,34],[23,38]],M.shade);
      line([[31,28],[34,33],[36,38],[39,41]],M.shade);
    }else{
      P("M 31 13 Q 39 10 45 15 Q 49 19 47 24 L 50 26 L 46 28 L 47 30 L 41 31 Q 35 34 31 30 L 27 27 L 23 26 L 21 23 L 27 20 L 28 16 Z",Y,{rad:5});
      P("M 27 25 Q 23 26 22 31 Q 21 36 18 40 Q 24 38 26 33 L 30 28 Z",M,{rad:2});
      P("M 46 27 Q 49 33 49 36 Q 50 40 53 42 Q 46 42 44 36 L 43 29 Z",M,{rad:2});
      P("M 30 14 Q 38 11 44 15 Q 48 18 47 24 L 45 28 Q 40 33 34 31 L 29 27 L 26 23 L 28 17 Z",Y,{edge:false,rad:5});
      line([[31,14],[36,13],[40,14]],Y.high);
      line([[33,22],[35,26],[39,28]],Y.shade);
      line([[41,20],[43,23],[41,27]],Y.shade);
      stamp(26,19,["KKK",".KK"],{K});
    }

    spoon(-1);spoon(1);

    P("M 10 36 Q 12 34 15 36 L 16 39 Q 15 42 12 42 L 10 40 Z",Y,{rad:2});
    P("M 65 36 Q 68 34 70 36 L 70 40 Q 68 42 65 41 L 64 39 Z",Y,{rad:2});
    line([[12,37],[14,37]],Y.shade);
    line([[12,39],[14,39]],Y.shade);
    line([[66,37],[68,37]],Y.shade);
    line([[66,39],[68,39]],Y.shade);
    px(10,35,"#fff7d6");px(71,35,"#fff7d6");

    function glint(x,y,big){
      stamp(x-1,y-1,big?[
        ".A.",
        "AWA",
        ".A."
      ]:[
        ".A.",
        ".W.",
        "..."
      ],{A:"#b68be0",W:"#ffffff"});
    }
    const drawGlints=frame=>{
    glint(3,10,frame===1||frame===2);
    glint(75,12,frame===3);
    };
    a.effect(drawGlints,frame);

    a.finish();
  }

  function drawSpecies(b, id, back) {
    switch (id) {
      case "bulbasaur":
      case "ivysaur": {
        const evo = id === "ivysaur";
        const body = evo ? "#55b5a6" : "#6cccb8";
        const shade = evo ? "#3c8c80" : "#4ba392";
        const spot = "#2d6e63";
        const bulb = "#46a84c", bulbHi = "#7ad968", bulbSh = "#2b7333";
        // Body
        b.ellipse(20, 26, 11, 8, shade);
        b.ellipse(19, 25, 10, 7, body);
        // Legs
        b.rect(10, 29, 5, 7, shade); b.rect(11, 29, 3, 6, body);
        b.rect(24, 29, 5, 7, shade); b.rect(25, 29, 3, 6, body);
        // Claws
        b.px(10, 35, "#f5f5f5"); b.px(12, 35, "#f5f5f5");
        b.px(25, 35, "#f5f5f5"); b.px(27, 35, "#f5f5f5");
        // Bulb on back
        b.ellipse(21, 16, 10, 8, bulbSh);
        b.ellipse(20, 15, 9, 7, bulb);
        b.ellipse(18, 13, 5, 4, bulbHi);
        b.line(20, 8, 22, 16, bulbSh);
        b.line(16, 10, 18, 17, bulbSh);
        if (evo) {
          // Pink flower bud on Ivysaur!
          b.ellipse(20, 10, 6, 4, "#e85d88");
          b.ellipse(19, 9, 4, 3, "#ff99b8");
          b.px(20, 8, "#ffe066");
        }
        // Spots
        b.rect(13, 23, 3, 2, spot); b.rect(24, 22, 3, 2, spot);
        if (!back) {
          // Head & ears
          b.ellipse(15, 22, 7, 6, body);
          b.px(10, 16, body); b.px(11, 15, body); b.px(12, 16, body);
          b.px(19, 16, body); b.px(20, 15, body); b.px(21, 16, body);
          // Red eyes
          b.rect(11, 20, 3, 3, "#ffffff"); b.rect(12, 21, 2, 2, "#d93644"); b.px(12, 21, "#ffffff");
          b.rect(17, 20, 3, 3, "#ffffff"); b.rect(17, 21, 2, 2, "#d93644"); b.px(17, 21, "#ffffff");
          // Wide smile
          b.line(11, 25, 19, 25, "#24574e");
          b.px(12, 24, "#ffffff"); b.px(18, 24, "#ffffff");
        }
        break;
      }
      case "charmander":
      case "charmeleon": {
        const evo = id === "charmeleon";
        const body = evo ? "#d94336" : "#f28135";
        const hi = evo ? "#f56c5b" : "#ffa85c";
        const sh = evo ? "#a32920" : "#c75b1c";
        const belly = "#f7df8d";
        // Tail & flame!
        b.line(26, 30, 33, 26, sh); b.line(26, 29, 33, 25, body); b.line(26, 28, 32, 24, body);
        b.ellipse(34, 21, 3, 5, "#ff5722");
        b.ellipse(34, 22, 2, 3, "#ffc107");
        b.px(34, 22, "#fff9c4");
        // Body
        b.ellipse(19, 26, 8, 9, sh);
        b.ellipse(18, 25, 7, 8, body);
        if (!back) b.ellipse(17, 27, 4, 6, belly);
        // Legs & arms
        b.rect(13, 32, 4, 5, body); b.rect(21, 32, 4, 5, body);
        b.px(13, 36, "#ffffff"); b.px(15, 36, "#ffffff");
        b.px(22, 36, "#ffffff"); b.px(24, 36, "#ffffff");
        b.rect(9, 22, 4, 3, body); b.rect(25, 22, 4, 3, body);
        // Head
        b.ellipse(18, 14, 7, 6, body);
        b.ellipse(16, 12, 4, 3, hi);
        if (evo) {
          // Charmeleon head horn
          b.line(22, 10, 27, 6, body); b.line(22, 11, 26, 7, sh);
        }
        if (!back) {
          b.rect(13, 13, 3, 3, "#1c2233"); b.px(13, 13, "#ffffff"); b.px(15, 15, "#3b9e8c");
          b.rect(19, 13, 3, 3, "#1c2233"); b.px(19, 13, "#ffffff"); b.px(21, 15, "#3b9e8c");
          b.line(14, 18, 20, 18, sh);
        }
        break;
      }
      case "squirtle":
      case "wartortle": {
        const evo = id === "wartortle";
        const body = evo ? "#638ee0" : "#5cb8e6";
        const hi = evo ? "#8eb3f5" : "#8fd9ff";
        const sh = evo ? "#4468b0" : "#3a8cb8";
        // Fluffy curled tail
        b.ellipse(29, 27, 6, 5, evo ? "#c8d9f5" : body);
        b.ellipse(30, 26, 4, 3, evo ? "#eef5ff" : hi);
        // Shell
        b.ellipse(22, 24, 8, 10, "#9c5c34");
        b.ellipse(23, 24, 6, 8, "#bd7444");
        if (!back) {
          b.ellipse(17, 25, 6, 8, "#f2db8d"); // yellow plastron
          b.line(13, 25, 21, 25, "#bfa55a");
          b.line(17, 19, 17, 32, "#bfa55a");
        } else {
          // Shell segments from behind
          b.line(17, 24, 27, 24, "#6e3d1f");
          b.line(22, 16, 22, 32, "#6e3d1f");
        }
        // Limbs
        b.rect(12, 31, 4, 6, body); b.rect(21, 31, 4, 6, body);
        b.rect(9, 21, 5, 3, body); b.rect(23, 21, 4, 3, body);
        // Head
        b.ellipse(17, 14, 7, 6, body);
        b.ellipse(15, 12, 4, 3, hi);
        if (evo) {
          // Wing-like ears on Wartortle
          b.ellipse(10, 11, 4, 2, "#dce8fa");
          b.ellipse(24, 11, 4, 2, "#dce8fa");
        }
        if (!back) {
          b.rect(13, 13, 2, 3, "#1c2233"); b.px(13, 13, "#ffffff"); b.px(14, 15, "#a84432");
          b.rect(18, 13, 2, 3, "#1c2233"); b.px(18, 13, "#ffffff"); b.px(19, 15, "#a84432");
          b.line(14, 18, 19, 18, sh);
        }
        break;
      }
      case "caterpie": {
        const g = "#57bf4b", hi = "#8ce874", sh = "#358534", belly = "#f0e38c";
        // Segmented caterpillar body
        b.ellipse(27, 29, 4, 3, sh); b.ellipse(27, 28, 3, 2, g);
        b.ellipse(23, 27, 5, 4, g); b.ellipse(23, 29, 3, 2, belly);
        b.ellipse(18, 25, 5, 5, g); b.ellipse(17, 27, 3, 2, belly);
        b.ellipse(14, 19, 6, 6, g); b.ellipse(13, 17, 4, 3, hi);
        // Yellow ring spots
        b.circle(18, 24, 1, "#ffe047"); b.circle(23, 26, 1, "#ffe047");
        // Iconic red Y-antenna!
        b.line(13, 13, 10, 8, "#e83b44"); b.line(14, 13, 17, 8, "#e83b44");
        b.px(10, 8, "#ff8a92"); b.px(17, 8, "#ff8a92");
        if (!back) {
          b.circle(12, 18, 2, "#ffe85c"); b.px(12, 18, "#1c2233");
          b.circle(16, 18, 2, "#ffe85c"); b.px(16, 18, "#1c2233");
        }
        break;
      }
      case "metapod": {
        // Crescent green cocoon
        b.ellipse(20, 22, 9, 13, "#3b8c3b");
        b.ellipse(19, 21, 7, 11, "#5ec252");
        b.ellipse(17, 17, 4, 6, "#93e87d");
        b.line(14, 18, 26, 22, "#2a692b");
        b.line(14, 24, 25, 28, "#2a692b");
        if (!back) {
          b.rect(14, 15, 4, 2, "#ffffff"); b.px(15, 16, "#1c2233");
          b.line(13, 14, 18, 15, "#245724");
        }
        break;
      }
      case "weedle": {
        const y = "#d9a452", hi = "#f5cb78", sh = "#a3702c";
        // Tail stinger
        b.line(29, 29, 34, 26, "#f0ece0"); b.px(34, 26, "#ffffff");
        b.ellipse(26, 29, 4, 3, sh); b.ellipse(26, 28, 3, 2, y);
        b.ellipse(21, 27, 4, 4, y);
        b.ellipse(16, 24, 5, 4, y);
        // Pink feet
        b.circle(16, 28, 1, "#f28599"); b.circle(21, 30, 1, "#f28599");
        // Head & sharp horn
        b.ellipse(14, 17, 6, 5, y); b.ellipse(13, 15, 3, 2, hi);
        b.line(14, 12, 14, 6, "#f0ece0"); b.line(13, 12, 14, 7, "#d9d2c5");
        if (!back) {
          b.circle(13, 18, 2, "#f28599"); // pink nose
          b.px(11, 16, "#1c2233"); b.px(16, 16, "#1c2233");
        }
        break;
      }
      case "kakuna": {
        // Golden armored cocoon
        b.ellipse(20, 23, 8, 12, "#b88a28");
        b.ellipse(19, 22, 7, 11, "#e6b83c");
        b.ellipse(17, 16, 5, 5, "#ffe07d");
        b.line(13, 20, 26, 20, "#8f691b");
        b.line(15, 20, 20, 28, "#8f691b");
        b.line(25, 20, 20, 28, "#8f691b");
        if (!back) {
          b.rect(15, 14, 3, 2, "#1c2233"); b.px(16, 14, "#ffffff");
          b.rect(21, 14, 3, 2, "#1c2233"); b.px(22, 14, "#ffffff");
        }
        break;
      }
      case "pidgey": {
        const br = "#b88454", hi = "#d9a975", sh = "#7d5431", cr = "#f7e9c8";
        // Tail feathers
        b.line(26, 28, 34, 33, br); b.line(26, 27, 35, 30, hi);
        // Body
        b.ellipse(20, 24, 9, 8, sh);
        b.ellipse(19, 23, 8, 7, br);
        // Wing
        b.ellipse(22, 23, 6, 4, hi);
        b.line(18, 24, 27, 25, sh);
        if (!back) b.ellipse(15, 26, 5, 5, cr);
        // Head & crest
        b.ellipse(16, 14, 6, 6, br);
        b.line(14, 8, 19, 6, cr); b.line(15, 9, 21, 8, hi);
        // Feet
        b.line(16, 31, 15, 36, "#e88ca0"); b.line(22, 31, 23, 36, "#e88ca0");
        if (!back) {
          b.ellipse(14, 15, 4, 3, cr);
          b.rect(12, 13, 2, 2, "#1c2233"); b.px(12, 13, "#ffffff");
          b.rect(17, 13, 2, 2, "#1c2233"); b.px(17, 13, "#ffffff");
          // Beak
          b.rect(13, 16, 3, 2, "#f0b848");
        }
        break;
      }
      case "rattata": {
        const p = "#9b5ec4", hi = "#c48cf0", sh = "#6b388f", cr = "#f5ebcc";
        // Curled purple tail
        b.line(26, 28, 33, 22, p); b.line(33, 22, 31, 15, hi); b.line(31, 15, 27, 17, p);
        // Body
        b.ellipse(20, 26, 9, 6, sh);
        b.ellipse(19, 25, 8, 5, p);
        if (!back) b.ellipse(17, 27, 6, 4, cr);
        // Head & big round ears
        b.ellipse(14, 19, 6, 5, p);
        b.circle(10, 14, 3, p); b.circle(10, 14, 2, cr);
        b.circle(18, 14, 3, p); b.circle(18, 14, 2, cr);
        // Paws
        b.rect(12, 30, 4, 3, cr); b.rect(22, 30, 4, 3, cr);
        if (!back) {
          b.ellipse(13, 21, 4, 3, cr);
          b.rect(11, 17, 2, 2, "#d93644"); b.px(11, 17, "#ffffff");
          b.rect(15, 17, 2, 2, "#d93644"); b.px(15, 17, "#ffffff");
          // Buck teeth!
          b.rect(12, 22, 2, 3, "#ffffff");
        }
        break;
      }
      case "pikachu": {
        const y = "#ffd43b", hi = "#fff08a", sh = "#d49b1a";
        // Lightning bolt tail!
        b.line(25, 27, 29, 23, "#9c632b");
        b.rect(28, 18, 4, 6, y);
        b.rect(31, 13, 5, 7, y);
        b.rect(32, 13, 3, 2, hi);
        // Body
        b.ellipse(19, 26, 8, 9, sh);
        b.ellipse(18, 25, 7, 8, y);
        b.ellipse(16, 22, 4, 4, hi);
        if (back) {
          // Iconic brown back stripes
          b.rect(14, 22, 8, 2, "#8f5524");
          b.rect(14, 27, 8, 2, "#8f5524");
        }
        // Long pointy ears with black tips
        b.line(13, 12, 8, 4, y); b.line(14, 12, 9, 4, y); b.line(15, 12, 10, 5, y);
        b.rect(8, 4, 3, 3, "#1c2233");
        b.line(22, 12, 27, 5, y); b.line(23, 12, 28, 5, y); b.line(24, 12, 28, 6, y);
        b.rect(26, 5, 3, 3, "#1c2233");
        // Head
        b.ellipse(18, 15, 7, 6, y);
        b.ellipse(16, 13, 4, 3, hi);
        // Feet & arms
        b.rect(13, 33, 4, 3, y); b.rect(21, 33, 4, 3, y);
        if (!back) {
          // Cute black eyes & red electric cheeks!
          b.rect(14, 14, 2, 2, "#1c2233"); b.px(14, 14, "#ffffff");
          b.rect(20, 14, 2, 2, "#1c2233"); b.px(20, 14, "#ffffff");
          b.circle(12, 17, 2, "#f24141");
          b.circle(23, 17, 2, "#f24141");
          b.px(18, 16, "#1c2233");
          b.line(16, 18, 20, 18, sh);
        }
        break;
      }
      case "sandshrew": {
        const y = "#e6c365", hi = "#faDF8c", sh = "#b59138", cr = "#f7f1d5";
        b.ellipse(29, 28, 5, 3, y); // tail
        b.ellipse(19, 25, 9, 9, sh);
        b.ellipse(18, 24, 8, 8, y);
        // Brick-scale lines
        b.line(13, 21, 25, 21, sh); b.line(12, 26, 25, 26, sh);
        if (!back) b.ellipse(17, 26, 5, 6, cr);
        b.ellipse(18, 14, 7, 6, y); b.ellipse(16, 12, 4, 3, hi);
        b.rect(11, 31, 4, 4, y); b.rect(22, 31, 4, 4, y);
        b.px(11, 34, "#ffffff"); b.px(24, 34, "#ffffff");
        if (!back) {
          b.rect(14, 14, 2, 3, "#1c2233"); b.px(14, 14, "#ffffff");
          b.rect(20, 14, 2, 3, "#1c2233"); b.px(20, 14, "#ffffff");
        }
        break;
      }
      case "nidorino": {
        // Oak's Intro Pokémon! Purple horned beast
        const p = "#a864c4", hi = "#cf93e8", sh = "#743b8c", spot = "#5e2d75";
        b.ellipse(21, 25, 11, 8, sh);
        b.ellipse(20, 24, 10, 7, p);
        // Dorsal spikes!
        b.line(18, 16, 21, 10, hi); b.line(22, 16, 26, 11, hi); b.line(26, 18, 30, 14, hi);
        // Spots
        b.rect(22, 22, 3, 2, spot); b.rect(16, 26, 3, 2, spot);
        // Legs
        b.rect(12, 30, 4, 6, p); b.rect(24, 30, 4, 6, p);
        // Head, big ears & forehead horn
        b.ellipse(14, 19, 7, 6, p);
        b.ellipse(11, 11, 3, 5, p); b.ellipse(11, 11, 2, 3, "#4ba386");
        b.ellipse(18, 11, 3, 5, p); b.ellipse(18, 11, 2, 3, "#4ba386");
        b.line(12, 16, 6, 11, "#f2f5fa"); b.line(12, 17, 7, 12, "#cfd6e0");
        if (!back) {
          b.rect(11, 18, 3, 2, "#e83b44"); b.px(11, 18, "#ffffff");
          b.line(9, 22, 15, 22, spot);
        }
        break;
      }
      case "diglett": {
        // Ground rubble base
        b.ellipse(20, 32, 12, 4, "#6e4e34");
        b.ellipse(14, 31, 4, 3, "#9c7552");
        b.ellipse(26, 31, 4, 3, "#9c7552");
        b.ellipse(20, 33, 5, 3, "#876140");
        // Smooth brown cylindrical body
        b.ellipse(20, 22, 7, 10, "#8f5c3e");
        b.ellipse(19, 21, 6, 9, "#b57955");
        b.ellipse(17, 17, 3, 4, "#d49a74");
        if (!back) {
          b.rect(16, 17, 2, 4, "#1c2233"); b.px(16, 17, "#ffffff");
          b.rect(22, 17, 2, 4, "#1c2233"); b.px(22, 17, "#ffffff");
          b.ellipse(20, 23, 3, 2, "#f27999"); b.px(19, 22, "#ffb8cc"); // pink nose
        }
        break;
      }
      case "geodude": {
        const r1 = "#8c8376", r2 = "#b0a696", r3 = "#d4cbbd", r0 = "#5e574d";
        // Muscular rocky arms!
        b.ellipse(8, 20, 5, 4, r1); b.ellipse(7, 19, 3, 3, r2);
        b.rect(6, 22, 5, 6, r2);
        b.ellipse(32, 20, 5, 4, r1); b.ellipse(31, 19, 3, 3, r2);
        b.rect(29, 22, 5, 6, r2);
        // Boulder body
        b.ellipse(20, 21, 10, 9, r0);
        b.ellipse(19, 20, 9, 8, r1);
        b.ellipse(17, 17, 6, 5, r2);
        b.px(15, 14, r3); b.px(16, 14, r3);
        // Cracks
        b.line(23, 15, 26, 21, r0);
        if (!back) {
          // Stern brow & eyes
          b.line(13, 18, 18, 20, r0); b.line(26, 18, 21, 20, r0);
          b.rect(14, 20, 3, 2, "#ffffff"); b.px(15, 20, "#1c2233");
          b.rect(22, 20, 3, 2, "#ffffff"); b.px(23, 20, "#1c2233");
          b.line(16, 25, 23, 25, r0);
        }
        break;
      }

      case "spearow": {
        const br = "#9c5b3b", hi = "#c77d54", sh = "#6b3b24", wing = "#d95b5b", cr = "#f2dfb8";
        b.line(26, 26, 35, 31, br); b.line(26, 25, 35, 28, sh);
        b.ellipse(20, 24, 8, 7, sh); b.ellipse(19, 23, 7, 6, br);
        // Red-brown spiky wings
        b.ellipse(24, 21, 7, 4, wing); b.ellipse(23, 20, 5, 2, "#f08484");
        if (!back) b.ellipse(15, 25, 4, 4, cr);
        b.ellipse(15, 14, 6, 5, br); b.ellipse(14, 12, 4, 2, hi);
        b.line(16, 30, 15, 36, "#e88ca0"); b.line(22, 30, 23, 36, "#e88ca0");
        if (!back) {
          b.rect(12, 13, 3, 2, "#ffffff"); b.px(12, 13, "#1c2233");
          b.line(10, 16, 15, 16, "#f2b84b"); b.line(10, 17, 14, 17, "#d9922b"); // sharp hooked beak
        }
        break;
      }
      case "nidoranm": {
        const p = "#b569c9", hi = "#d997ed", sh = "#7c3d91", sp = "#612c75";
        b.ellipse(21, 26, 9, 7, sh); b.ellipse(20, 25, 8, 6, p);
        b.line(19, 18, 21, 13, hi); b.line(23, 18, 26, 14, hi); // back spikes
        b.rect(22, 23, 3, 2, sp);
        b.rect(13, 30, 4, 5, p); b.rect(23, 30, 4, 5, p);
        b.ellipse(14, 21, 6, 5, p);
        b.ellipse(12, 13, 3, 5, p); b.ellipse(12, 13, 2, 3, "#4ba386");
        b.ellipse(18, 13, 3, 5, p); b.ellipse(18, 13, 2, 3, "#4ba386");
        b.line(11, 19, 7, 15, "#f2f5fa"); // forehead horn
        if (!back) { b.rect(11, 20, 3, 2, "#e83b44"); b.px(11, 20, "#ffffff"); }
        break;
      }
      case "nidoranf": {
        const bl = "#7db8de", hi = "#aed9f5", sh = "#5289b0", sp = "#3e6e91";
        b.ellipse(21, 26, 9, 7, sh); b.ellipse(20, 25, 8, 6, bl);
        b.rect(22, 23, 3, 2, sp);
        b.rect(13, 30, 4, 5, bl); b.rect(23, 30, 4, 5, bl);
        b.ellipse(14, 21, 6, 5, bl);
        b.ellipse(12, 14, 3, 4, bl); b.ellipse(12, 14, 2, 2, "#8f4b78");
        b.ellipse(18, 14, 3, 4, bl); b.ellipse(18, 14, 2, 2, "#8f4b78");
        if (!back) {
          b.rect(11, 20, 3, 2, "#d93644"); b.px(11, 20, "#ffffff");
          b.px(9, 22, "#ffffff"); // cute tooth
        }
        break;
      }


      case "pidgeotto": {
        const br = "#b88454", hi = "#d9a975", sh = "#7d5431", cr = "#f7e9c8";
        b.line(26, 26, 36, 34, "#e84848"); b.line(26, 25, 36, 30, "#ffd644");
        b.ellipse(20, 24, 10, 8, sh); b.ellipse(19, 23, 9, 7, br);
        b.ellipse(23, 22, 7, 5, hi);
        if (!back) b.ellipse(15, 26, 5, 5, cr);
        b.ellipse(16, 13, 6, 6, br);
        b.line(15, 7, 25, 4, "#e84848"); b.line(16, 8, 26, 6, "#ff8a8a"); // long red crest!
        b.line(16, 31, 15, 36, "#e88ca0"); b.line(22, 31, 23, 36, "#e88ca0");
        if (!back) { b.rect(12, 12, 2, 2, "#1c2233"); b.rect(17, 12, 2, 2, "#1c2233"); b.rect(13, 15, 3, 2, "#f0b848"); }
        break;
      }
      case "ekans": {
        const p = "#9654b8", hi = "#c280e6", sh = "#663282", y = "#f2d65c";
        b.ellipse(20, 31, 12, 4, sh); b.ellipse(20, 30, 11, 3, p);
        b.ellipse(20, 26, 9, 3, p); b.ellipse(20, 25, 8, 2, y);
        b.ellipse(18, 20, 6, 5, p);
        b.ellipse(16, 13, 6, 5, p); b.ellipse(15, 11, 3, 2, hi);
        b.rect(30, 24, 4, 5, y); // tail rattle
        if (!back) { b.rect(12, 12, 2, 2, "#ffe047"); b.px(13, 12, "#1c2233"); b.rect(17, 12, 2, 2, "#ffe047"); b.px(18, 12, "#1c2233"); }
        break;
      }
      case "jigglypuff": {
        b.circle(20, 22, 12, "#ffa8c8"); b.circle(18, 20, 10, "#ffcce0"); b.circle(16, 17, 5, "#ffe6f0");
        b.line(11, 12, 8, 6, "#ffa8c8"); b.line(12, 11, 9, 6, "#ffa8c8");
        b.line(29, 12, 32, 6, "#ffa8c8"); b.line(28, 11, 31, 6, "#ffa8c8");
        b.circle(20, 11, 3, "#ffcce0"); // forehead curl
        b.rect(13, 33, 5, 3, "#ffa8c8"); b.rect(22, 33, 5, 3, "#ffa8c8");
        if (!back) {
          b.circle(15, 21, 3, "#ffffff"); b.circle(15, 21, 2, "#2ea89c"); b.px(14, 20, "#ffffff");
          b.circle(25, 21, 3, "#ffffff"); b.circle(25, 21, 2, "#2ea89c"); b.px(24, 20, "#ffffff");
          b.line(18, 26, 22, 26, "#c95b7a");
        }
        break;
      }
      case "zubat": {
        const bl = "#4c78cc", hi = "#7aa4f0", wing = "#a855b8";
        // Bat wings!
        b.line(15, 20, 3, 10, bl); b.line(3, 10, 8, 26, bl); b.ellipse(9, 18, 5, 5, wing);
        b.line(25, 20, 37, 10, bl); b.line(37, 10, 32, 26, bl); b.ellipse(31, 18, 5, 5, wing);
        b.ellipse(20, 21, 5, 7, bl); b.ellipse(19, 19, 3, 4, hi);
        b.line(17, 14, 15, 7, bl); b.line(23, 14, 25, 7, bl);
        b.line(18, 28, 16, 35, bl); b.line(22, 28, 24, 35, bl);
        if (!back) { b.rect(17, 20, 6, 4, "#3b1e3b"); b.px(17, 20, "#ffffff"); b.px(22, 20, "#ffffff"); }
        break;
      }
      case "paras": {
        const o = "#e67e38", hi = "#ffa866", m = "#e84838";
        b.ellipse(20, 26, 10, 7, o); b.ellipse(19, 25, 8, 5, hi);
        // Two iconic spotted mushrooms on back!
        b.ellipse(14, 15, 5, 4, m); b.px(13, 14, "#ffe066"); b.px(16, 15, "#ffe066");
        b.ellipse(26, 15, 5, 4, m); b.px(25, 14, "#ffe066"); b.px(28, 15, "#ffe066");
        b.rect(13, 19, 3, 3, "#f2e6c9"); b.rect(24, 19, 3, 3, "#f2e6c9");
        b.line(10, 28, 6, 34, o); b.line(30, 28, 34, 34, o);
        if (!back) {
          b.circle(15, 25, 2, "#ffffff"); b.px(15, 25, "#1c2233");
          b.circle(23, 25, 2, "#ffffff"); b.px(23, 25, "#1c2233");
        }
        break;
      }
      case "clefairy": {
        b.ellipse(20, 24, 10, 10, "#ffb8d2"); b.ellipse(18, 22, 8, 8, "#ffd9e8");
        b.line(12, 14, 9, 7, "#ffb8d2"); b.rect(8, 7, 3, 3, "#6b4432");
        b.line(28, 14, 31, 7, "#ffb8d2"); b.rect(29, 7, 3, 3, "#6b4432");
        b.circle(20, 13, 3, "#ffd9e8");
        b.ellipse(30, 26, 4, 4, "#ffb8d2"); // curled tail
        b.rect(13, 33, 5, 4, "#ffb8d2"); b.rect(22, 33, 5, 4, "#ffb8d2");
        if (!back) {
          b.rect(15, 20, 2, 3, "#1c2233"); b.rect(23, 20, 2, 3, "#1c2233");
          b.rect(12, 23, 2, 1, "#f27999"); b.rect(26, 23, 2, 1, "#f27999");
        }
        break;
      }
      case "mankey": {
        const cr = "#f2dfb8", sh = "#c7b088", br = "#8c5734";
        b.line(26, 28, 35, 20, cr); b.rect(34, 17, 3, 3, br);
        b.circle(20, 22, 10, sh); b.circle(19, 21, 9, cr);
        b.line(13, 12, 10, 7, br); b.line(27, 12, 30, 7, br);
        b.rect(12, 31, 4, 5, br); b.rect(24, 31, 4, 5, br);
        b.rect(7, 21, 4, 4, br); b.rect(29, 21, 4, 4, br);
        if (!back) {
          b.rect(14, 18, 3, 2, "#ffffff"); b.px(15, 18, "#d93644");
          b.rect(23, 18, 3, 2, "#ffffff"); b.px(24, 18, "#d93644");
          b.ellipse(20, 23, 3, 2, "#f299a8"); // pig snout
        }
        break;
      }
      case "abra": {
        const y = "#f2cf4b", hi = "#ffe985", br = "#8c5c34";
        b.line(24, 30, 34, 28, y); b.rect(31, 27, 3, 2, br);
        b.ellipse(20, 26, 8, 8, br); b.ellipse(20, 25, 6, 6, y);
        b.ellipse(20, 14, 8, 6, y); b.ellipse(18, 12, 5, 3, hi);
        b.line(13, 10, 10, 4, y); b.line(27, 10, 30, 4, y);
        if (!back) {
          b.line(14, 14, 18, 15, "#1c2233"); b.line(26, 14, 22, 15, "#1c2233"); // closed psychic eyes!
        }
        break;
      }
      case "oddish": {
        // Lush green leaves on top of cute dark-blue bulb!
        b.ellipse(20, 11, 4, 7, "#3ba84c"); b.ellipse(13, 13, 5, 4, "#4ec45a"); b.ellipse(27, 13, 5, 4, "#4ec45a");
        b.ellipse(19, 10, 2, 4, "#85e87d");
        b.circle(20, 25, 8, "#334c8c"); b.circle(19, 24, 7, "#4668b8");
        b.rect(14, 32, 4, 4, "#334c8c"); b.rect(22, 32, 4, 4, "#334c8c");
        if (!back) { b.rect(16, 23, 2, 2, "#e83b44"); b.rect(22, 23, 2, 2, "#e83b44"); b.line(18, 27, 22, 27, "#1c2233"); }
        break;
      }
      case "bellsprout": {
        b.line(20, 20, 20, 34, "#7a5c34"); b.line(20, 33, 13, 36, "#7a5c34"); b.line(20, 33, 27, 36, "#7a5c34");
        b.ellipse(13, 25, 5, 3, "#4ec45a"); b.ellipse(27, 25, 5, 3, "#4ec45a");
        b.ellipse(20, 14, 7, 6, "#f2d64b"); b.ellipse(18, 12, 4, 3, "#fff099");
        if (!back) { b.ellipse(14, 15, 3, 3, "#e87898"); b.px(19, 12, "#1c2233"); }
        break;
      }
      case "goldeen": {
        b.ellipse(20, 22, 10, 8, "#f5f7fa"); b.ellipse(19, 18, 7, 4, "#f26b38");
        b.ellipse(31, 22, 6, 8, "#ff9973"); b.ellipse(20, 12, 4, 4, "#f26b38");
        b.line(11, 18, 5, 13, "#f5f7fa"); // horn
        if (!back) { b.circle(14, 21, 2, "#1c2233"); b.px(14, 20, "#ffffff"); }
        break;
      }
      case "staryu":
      case "starmie": {
        drawStarPokemon(b, id === "starmie", back);
        break;
      }
      case "horsea": {
        const bl = "#66c2eb", hi = "#a3e2ff", cr = "#f7eab5";
        b.circle(22, 30, 5, bl); b.circle(22, 30, 2, "#141622"); // curled tail
        b.ellipse(19, 22, 6, 7, bl); if (!back) b.ellipse(16, 23, 3, 5, cr);
        b.ellipse(19, 13, 6, 5, bl); b.ellipse(18, 11, 3, 2, hi);
        b.rect(8, 13, 7, 3, bl); // snout
        if (!back) { b.rect(16, 12, 2, 2, "#e83b44"); b.px(16, 12, "#ffffff"); }
        break;
      }
      case "shellder": {
        b.ellipse(20, 22, 11, 10, "#8c54b8"); b.ellipse(19, 19, 9, 6, "#b57ee0");
        b.ellipse(20, 24, 7, 5, "#1c1a24");
        if (!back) {
          b.rect(16, 22, 2, 2, "#ffffff"); b.rect(22, 22, 2, 2, "#ffffff");
          b.ellipse(20, 29, 3, 4, "#f27999"); // pink tongue!
        }
        break;
      }
      case "krabby": {
        const o = "#f26b44", cr = "#f7e6c4";
        b.ellipse(20, 24, 10, 7, o); if (!back) b.ellipse(20, 27, 8, 4, cr);
        b.circle(8, 14, 5, o); b.circle(32, 14, 5, o); // big pincers!
        b.line(12, 20, 8, 16, cr); b.line(28, 20, 32, 16, cr);
        b.line(12, 29, 8, 35, cr); b.line(28, 29, 32, 35, cr);
        if (!back) { b.rect(15, 20, 2, 3, "#ffffff"); b.px(15, 21, "#1c2233"); b.rect(23, 20, 2, 3, "#ffffff"); b.px(23, 21, "#1c2233"); }
        break;
      }
      case "psyduck": {
        const y = "#f2cf4b", hi = "#ffe985", cr = "#f5ebcc";
        b.ellipse(20, 26, 9, 9, y); b.ellipse(18, 24, 6, 6, hi);
        b.ellipse(20, 14, 7, 6, y);
        b.line(19, 8, 18, 4, "#1c2233"); b.line(20, 8, 20, 4, "#1c2233"); b.line(21, 8, 22, 4, "#1c2233");
        b.rect(13, 34, 5, 3, cr); b.rect(22, 34, 5, 3, cr);
        if (!back) {
          b.rect(15, 13, 3, 2, "#ffffff"); b.px(16, 13, "#1c2233");
          b.rect(22, 13, 3, 2, "#ffffff"); b.px(23, 13, "#1c2233");
          b.ellipse(20, 18, 5, 3, cr); // big duck bill
        }
        break;
      }
      case "magikarp": {
        const o = "#f26438", hi = "#ff9966", gd = "#ffd43b";
        b.ellipse(20, 22, 11, 8, o); b.ellipse(18, 19, 8, 5, hi);
        b.rect(17, 10, 6, 5, gd); // crown fin!
        b.ellipse(32, 22, 5, 7, "#f5f7fa"); // tail fin
        if (!back) {
          b.circle(14, 20, 3, "#ffffff"); b.px(14, 20, "#1c2233");
          b.ellipse(10, 24, 3, 3, "#f7c89e"); // derpy open mouth
          b.line(13, 25, 17, 30, gd); // whiskers
        }
        break;
      }
      case "butterfree": {
        // Huge white-veined butterfly wings!
        b.ellipse(10, 16, 8, 9, "#f5f7fa"); b.ellipse(30, 16, 8, 9, "#f5f7fa");
        b.ellipse(12, 27, 6, 6, "#e6ecf7"); b.ellipse(28, 27, 6, 6, "#e6ecf7");
        b.ellipse(20, 22, 5, 8, "#4c3f7a");
        if (!back) { b.circle(17, 19, 2, "#e83b44"); b.circle(23, 19, 2, "#e83b44"); }
        break;
      }
      case "beedrill": {
        b.ellipse(11, 14, 7, 4, "#e6f2ff"); b.ellipse(29, 14, 7, 4, "#e6f2ff");
        b.ellipse(20, 27, 7, 8, "#f2cf4b"); b.rect(14, 25, 12, 2, "#1c2233"); b.rect(14, 29, 12, 2, "#1c2233");
        b.ellipse(20, 15, 6, 5, "#f2cf4b");
        b.line(12, 22, 5, 29, "#f5f7fa"); b.line(28, 22, 35, 29, "#f5f7fa"); // twin lances!
        if (!back) { b.rect(16, 14, 3, 2, "#e83b44"); b.rect(21, 14, 3, 2, "#e83b44"); }
        break;
      }
      case "omanyte": {
        b.circle(22, 19, 10, "#d9c7a3"); b.circle(22, 19, 7, "#b8a37d"); b.circle(22, 19, 3, "#8c7856"); // spiral ammonite shell!
        b.ellipse(14, 26, 7, 6, "#5cb8e6");
        b.line(10, 31, 8, 36, "#5cb8e6"); b.line(14, 31, 13, 36, "#5cb8e6"); b.line(18, 31, 19, 36, "#5cb8e6");
        if (!back) { b.circle(12, 24, 2, "#ffffff"); b.px(12, 24, "#1c2233"); }
        break;
      }
      case "kabuto": {
        b.ellipse(20, 22, 12, 9, "#a36e36"); b.ellipse(19, 19, 10, 6, "#c78c4a");
        b.ellipse(20, 27, 9, 4, "#36271d");
        b.line(12, 30, 10, 35, "#a36e36"); b.line(28, 30, 30, 35, "#a36e36");
        if (!back) { b.rect(15, 26, 2, 2, "#e83b44"); b.rect(23, 26, 2, 2, "#e83b44"); }
        break;
      }


      case "raichu": {
        // 80x80 crisp Lt. Surge's ace Raichu!
        const fur = { high: "#ffbe5c", light: "#f59638", base: "#e07622", shade: "#ba5816", dark: "#8c3c0e" };
        const belly = { high: "#fff9e6", light: "#f7ecc8", base: "#e6d4a3", shade: "#c9b37d", dark: "#9e8656" };
        const brn = { high: "#7a5338", light: "#613e26", base: "#4a2c1a", shade: "#361e10", dark: "#24130a" };
        const chk = { high: "#fff585", light: "#ffe147", base: "#f2c324", shade: "#c79616", dark: "#966b0d" };
        // Long whip tail with big lightning bolt tip (drawn behind body)
        for (let t = 0; t <= 40; t++) {
          const tx = Math.round(52 + t * 0.45 + Math.sin(t * 0.14) * 3);
          const ty = Math.round(56 - t * 0.95);
          b.rect(tx - 1, ty - 1, 3, 3, "#361e10");
          b.px(tx, ty, "#5c3820");
        }
        // Iconic Raichu golden lightning bolt tail tip (upper right)
        const boltPts = [[64,12],[76,10],[70,22],[77,20],[62,36],[66,24],[59,26]];
        for (let y = 9; y <= 37; y++) for (let x = 58; x <= 78; x++) {
          let hit = false;
          for (let i = 0, j = boltPts.length - 1; i < boltPts.length; j = i++) {
            const [xi, yi] = boltPts[i], [xj, yj] = boltPts[j];
            if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) hit = !hit;
          }
          if (hit) b.px(x, y, x + y < 86 ? "#fff275" : x + y < 95 ? "#f5c62a" : "#c79114");
        }
        // Curled brown-and-yellow ears
        shadedEllipse(b, 21, 17, 7, 11, brn);
        shadedEllipse(b, 15, 22, 6, 5, chk);
        shadedEllipse(b, 53, 17, 7, 11, brn);
        shadedEllipse(b, 59, 22, 6, 5, chk);
        // Feet (large tan-and-brown paws)
        shadedEllipse(b, 26, 68, 9, 5, brn);
        shadedEllipse(b, 24, 69, 5, 3, belly);
        shadedEllipse(b, 48, 68, 9, 5, brn);
        shadedEllipse(b, 50, 69, 5, 3, belly);
        // Plump body
        shadedEllipse(b, 37, 50, 17, 19, fur);
        if (!back) {
          // Cream belly patch
          shadedEllipse(b, 36, 52, 11, 14, belly);
        } else {
          // Iconic two dark brown back stripes
          b.rect(25, 44, 24, 4, "#3b2212"); b.rect(26, 44, 22, 1, "#5c3820");
          b.rect(24, 53, 26, 4, "#3b2212"); b.rect(25, 53, 24, 1, "#5c3820");
        }
        // Arms with dark brown paws
        shadedEllipse(b, 21, 46, 6, 5, fur);
        shadedEllipse(b, 17, 49, 4, 4, brn);
        shadedEllipse(b, 53, 46, 6, 5, fur);
        shadedEllipse(b, 57, 49, 4, 4, brn);
        // Head
        shadedEllipse(b, 37, 29, 15, 13, fur);
        if (!back) {
          // Bright electric yellow cheek pouches
          shadedEllipse(b, 26, 33, 4, 4, chk);
          shadedEllipse(b, 48, 33, 4, 4, chk);
          // Expressive eyes with crisp specular catchlights
          b.ellipse(31, 27, 3, 3, "#141622"); b.rect(29, 25, 2, 2, "#ffffff");
          b.ellipse(43, 27, 3, 3, "#141622"); b.rect(41, 25, 2, 2, "#ffffff");
          // Nose & confident smile
          b.rect(36, 30, 2, 1, "#141622");
          b.line(33, 34, 36, 35, "#3b2212"); b.line(37, 35, 40, 34, "#3b2212");
        }
        break;
      }
      case "voltorb": {
        // 80x80 crisp Voltorb!
        const red = { high: "#ff7373", light: "#eb4242", base: "#d1262e", shade: "#a31922", dark: "#730f18" };
        const wht = { high: "#ffffff", light: "#f4f7fc", base: "#dfe6f0", shade: "#bac5d6", dark: "#8e9bb0" };
        shadedEllipse(b, 40, 42, 27, 27, red, { clip: (x, y) => y <= 42 });
        shadedEllipse(b, 40, 42, 27, 27, wht, { clip: (x, y) => y > 42 });
        // Crisp equator band
        for (let x = 13; x <= 67; x++) {
          const dx = (x - 40) / 27;
          if (dx * dx <= 1) {
            b.px(x, 42, "#141622"); b.px(x, 43, "#141622");
          }
        }
        if (!back) {
          // Intense slanted angry eyes (signature Voltorb glare!)
          for (let i = 0; i < 10; i++) {
            b.rect(23 + i, 29 + Math.floor(i * 0.45), 2, 6 - Math.floor(i * 0.25), "#ffffff");
            b.rect(55 - i, 29 + Math.floor(i * 0.45), 2, 6 - Math.floor(i * 0.25), "#ffffff");
          }
          // Dark brow & pupils
          b.line(22, 28, 34, 34, "#141622"); b.line(22, 29, 34, 35, "#141622");
          b.line(58, 28, 46, 34, "#141622"); b.line(58, 29, 46, 35, "#141622");
          b.rect(28, 33, 3, 3, "#141622"); b.px(28, 33, "#ffffff");
          b.rect(49, 33, 3, 3, "#141622"); b.px(49, 33, "#ffffff");
        }
        // Glossy specular highlight on top-left dome
        b.ellipse(29, 23, 5, 3, "#ffb0b0"); b.rect(27, 21, 3, 2, "#ffffff");
        break;
      }
      case "magnemite": {
        // 80x80 crisp metallic Magnemite!
        const stl = { high: "#edf4fc", light: "#cedbe8", base: "#a4b5c7", shade: "#7c8fa3", dark: "#536375" };
        const red = { high: "#ff7a7a", light: "#e84848", base: "#c92c34", shade: "#991e26", dark: "#6e1218" };
        const blu = { high: "#7abfff", light: "#4a96e8", base: "#2f72c7", shade: "#205196", dark: "#14366b" };
        // Horseshoe magnets (left & right)
        const drawMagnet = (cx, dir) => {
          for (let y = 26; y <= 54; y++) {
            for (let x = cx - 10; x <= cx + 10; x++) {
              const dx = (x - cx) * dir;
              const dy = y - 40;
              const outer = Math.abs(dy) <= 13 && dx >= -9 && dx <= 9;
              const inner = Math.abs(dy) <= 6 && dx >= -2 && dx <= 10;
              if (outer && !inner) {
                let col = dy < -2 ? stl.light : dy < 4 ? stl.base : stl.shade;
                if (dx >= 4 && dy < 0) col = dy < -9 ? red.light : red.base;
                if (dx >= 4 && dy > 0) col = dy < 9 ? blu.light : blu.base;
                b.px(x, y, col);
              }
            }
          }
        };
        drawMagnet(16, -1);
        drawMagnet(64, 1);
        // Top Phillips screw & bottom screws
        b.rect(38, 12, 5, 11, stl.shade); b.rect(39, 12, 2, 11, stl.light);
        shadedEllipse(b, 40, 11, 8, 4, stl);
        b.rect(36, 10, 9, 2, "#394657");
        shadedEllipse(b, 28, 59, 4, 4, stl);
        shadedEllipse(b, 52, 59, 4, 4, stl);
        // Metallic spherical body
        shadedEllipse(b, 40, 40, 17, 17, stl);
        if (!back) {
          // Big central camera eye
          b.circle(40, 40, 8, "#141622");
          b.circle(40, 40, 7, "#ffffff");
          b.circle(40, 40, 3, "#141622");
          b.rect(38, 37, 2, 2, "#ffffff");
        }
        break;
      }
      case "magneton": {
        // 80x80 linked trio Magneton!
        const stl = { high: "#edf4fc", light: "#cedbe8", base: "#a4b5c7", shade: "#7c8fa3", dark: "#536375" };
        const drawUnit = (ux, uy, r) => {
          // Side magnets
          b.rect(ux - r - 9, uy - 7, 9, 4, "#d9343c"); b.rect(ux - r - 9, uy + 3, 9, 4, "#3578d1");
          b.rect(ux - r - 5, uy - 7, 5, 14, stl.base);
          b.rect(ux + r, uy - 7, 9, 4, "#3578d1"); b.rect(ux + r, uy + 3, 9, 4, "#d9343c");
          b.rect(ux + r, uy - 7, 5, 14, stl.shade);
          // Top screw
          b.rect(ux - 2, uy - r - 6, 4, 6, stl.base);
          shadedEllipse(b, ux, uy - r - 7, 5, 3, stl);
          // Sphere
          shadedEllipse(b, ux, uy, r, r, stl);
          if (!back) {
            b.circle(ux, uy, 5, "#141622");
            b.circle(ux, uy, 4, "#ffffff");
            b.circle(ux, uy, 2, "#141622");
            b.px(ux - 1, uy - 2, "#ffffff");
          }
        };
        drawUnit(24, 52, 12);
        drawUnit(56, 52, 12);
        drawUnit(40, 27, 13);
        // Electric sparks connecting the trio
        b.line(33, 39, 29, 43, "#ffe84d"); b.line(47, 39, 51, 43, "#ffe84d");
        break;
      }
      case "koffing": {
        // 80x80 floating toxic Koffing!
        const pur = { high: "#c796e8", light: "#a872cf", base: "#8854b0", shade: "#673a8c", dark: "#492469" };
        const smk = { high: "#f5f7cc", light: "#dce0a4", base: "#b7bd7c", shade: "#8e945c", dark: "#686e40" };
        // Toxic gas puffs around vents
        shadedEllipse(b, 17, 22, 7, 5, smk);
        shadedEllipse(b, 64, 24, 6, 5, smk);
        shadedEllipse(b, 58, 63, 7, 5, smk);
        // Crater nozzles sticking out
        for (const [vx, vy] of [[24,25],[57,26],[21,54],[54,58],[41,17]]) {
          shadedEllipse(b, vx, vy, 6, 5, pur);
          b.circle(vx, vy, 2, "#35194d");
        }
        // Main bulbous body
        shadedEllipse(b, 40, 41, 22, 22, pur);
        if (!back) {
          // Cheerful mischievous eyes & fangs
          b.ellipse(31, 35, 4, 3, "#ffffff"); b.rect(31, 34, 2, 2, "#141622");
          b.ellipse(49, 35, 4, 3, "#ffffff"); b.rect(47, 34, 2, 2, "#141622");
          b.line(27, 31, 35, 33, "#35194d"); b.line(53, 31, 45, 33, "#35194d");
          // Wide grin with two fangs
          b.ellipse(40, 44, 8, 4, "#6e2240");
          b.rect(34, 41, 2, 3, "#ffffff"); b.rect(44, 41, 2, 3, "#ffffff");
          // Iconic skull-and-crossbones emblem on belly
          b.ellipse(40, 54, 5, 4, "#f0e8c9");
          b.px(38, 53, "#492469"); b.px(42, 53, "#492469");
          b.line(33, 58, 47, 62, "#f0e8c9"); b.line(33, 62, 47, 58, "#f0e8c9");
        }
        break;
      }
      case "grimer": {
        const pur = { high: "#c28ee0", light: "#a368c7", base: "#844aa8", shade: "#643385", dark: "#462061" };
        // Oozing puddle base
        shadedEllipse(b, 20, 31, 16, 6, pur);
        shadedEllipse(b, 14, 24, 9, 10, pur);
        shadedEllipse(b, 24, 25, 9, 9, pur);
        // Reaching sludge arms
        shadedEllipse(b, 8, 22, 5, 4, pur);
        shadedEllipse(b, 32, 19, 5, 4, pur);
        // Head lump
        shadedEllipse(b, 20, 17, 9, 8, pur);
        if (!back) {
          b.rect(15, 14, 4, 3, "#ffffff"); b.px(17, 15, "#141622");
          b.rect(22, 14, 4, 3, "#ffffff"); b.px(23, 15, "#141622");
          b.line(14, 13, 19, 14, "#462061"); b.line(21, 14, 26, 13, "#462061");
          b.ellipse(20, 22, 6, 3, "#3b174f"); b.rect(16, 20, 8, 1, "#c28ee0");
        }
        break;
      }
      case "raticate": {
        const fur = { high: "#e8be7d", light: "#cf9c55", base: "#b37e3c", shade: "#8c5e27", dark: "#633f16" };
        const crm = { high: "#fff7e0", light: "#f2e2ba", base: "#d9c494", shade: "#b89f6e", dark: "#8c7449" };
        // Curled tan tail
        b.line(30, 28, 36, 22, "#d9c494"); b.line(36, 22, 34, 15, "#b89f6e");
        // Ears
        shadedEllipse(b, 13, 10, 4, 5, fur); shadedEllipse(b, 26, 10, 4, 5, fur);
        // Stout body & cream belly
        shadedEllipse(b, 20, 26, 11, 9, fur);
        if (!back) shadedEllipse(b, 19, 27, 7, 7, crm);
        // Head & cheek fur
        shadedEllipse(b, 19, 17, 9, 8, fur);
        if (!back) {
          shadedEllipse(b, 19, 20, 6, 4, crm);
          b.rect(14, 15, 3, 2, "#141622"); b.px(14, 15, "#ffffff");
          b.rect(22, 15, 3, 2, "#141622"); b.px(22, 15, "#ffffff");
          // Iconic big buck teeth & whiskers
          b.rect(17, 21, 2, 4, "#ffffff"); b.rect(20, 21, 2, 4, "#ffffff");
          b.line(9, 18, 13, 19, "#633f16"); b.line(25, 19, 29, 18, "#633f16");
        }
        // Feet
        b.rect(12, 33, 5, 3, "#d9c494"); b.rect(23, 33, 5, 3, "#d9c494");
        break;
      }
      case "vulpix": {
        const fur = { high: "#f28d52", light: "#d96b34", base: "#bd5022", shade: "#943a16", dark: "#69250c" };
        const crl = { high: "#ffba66", light: "#eb943b", base: "#cf7425", shade: "#a35518", dark: "#73390e" };
        // Six curled orange tails fan
        for (const [tx, ty] of [[28,15],[33,18],[34,24],[31,29],[25,13]]) shadedEllipse(b, tx, ty, 4, 4, crl);
        // Sleek fox body & paws
        shadedEllipse(b, 20, 26, 9, 7, fur);
        b.rect(13, 31, 3, 5, "#69250c"); b.rect(18, 32, 3, 4, "#69250c"); b.rect(24, 31, 3, 5, "#69250c");
        // Head & curled forelock
        shadedEllipse(b, 15, 17, 7, 7, fur);
        shadedEllipse(b, 15, 10, 4, 3, crl); shadedEllipse(b, 19, 11, 3, 3, crl);
        // Pointy fox ears
        b.line(10, 13, 8, 7, "#943a16"); b.line(11, 13, 10, 8, "#bd5022");
        b.line(20, 13, 22, 8, "#943a16");
        if (!back) {
          b.rect(11, 16, 2, 3, "#141622"); b.px(11, 16, "#ffffff");
          b.rect(17, 16, 2, 3, "#141622"); b.px(17, 16, "#ffffff");
          b.px(14, 20, "#3b170a");
        }
        break;
      }
      case "dugtrio": {
        // 80x80 Starmie-tier Dugtrio (front & back!) — three distinct sculpted heads + cracked rocky earth mound
        const fur = { high: "#d4986a", light: "#b87a4c", base: "#995e35", shade: "#754423", dark: "#4f2c14" };
        const nose = { high: "#ffccd8", light: "#ff99b0", base: "#eb6c88", shade: "#bf4966", dark: "#8c2c46" };
        const dirt = { high: "#e6cfa8", light: "#c9ad82", base: "#a6895e", shade: "#7d6442", dark: "#544128" };
        const rck  = { high: "#b8ae9e", light: "#968c7c", base: "#736a5c", shade: "#524a3f", dark: "#363029" };
        const OUT = "#141622";

        const drawHead = (hx, topY, botY, r, isBack) => {
          // Dark internal silhouette border so each of the 3 heads separates cleanly!
          for (let y = topY - 1; y <= botY + 1; y++) {
            for (let x = hx - r - 1; x <= hx + r + 1; x++) {
              const dy = y < topY + r ? (y - (topY + r)) : 0;
              const dist = Math.hypot(x - hx, dy);
              if (dist <= r + 1.1 && y >= topY - 1 && y <= botY) b.px(x, y, OUT);
            }
          }
          // Cylindrical + dome 5-tone top-left directional shading
          for (let y = topY; y <= botY; y++) {
            for (let x = hx - r; x <= hx + r; x++) {
              const dy = y < topY + r ? (y - (topY + r)) : 0;
              const nx = (x - hx) / r;
              const ny = dy / r;
              const r2 = nx * nx + ny * ny;
              if (r2 > 1.0) continue;
              const nz = Math.sqrt(Math.max(0, 1.0 - r2));
              const lit = -0.64 * nx - 0.56 * ny + 0.52 * nz;
              let col = fur.base;
              if (lit > 0.80) col = fur.high;
              else if (lit > 0.44) col = fur.light;
              else if (lit < -0.18) col = fur.dark;
              else if (lit < 0.08) col = fur.shade;
              // Soft ground-ambient shadow right where body emerges from mound
              if (y > botY - 3) col = lit < 0.2 ? fur.dark : fur.shade;
              b.px(x, y, col);
            }
          }
          if (!isBack) {
            // Expressive vertical oval eyes with crisp white catchlights
            b.ellipse(hx - 5, topY + 11, 2, 4, OUT);
            b.rect(hx - 6, topY + 8, 2, 2, "#ffffff");
            b.ellipse(hx + 5, topY + 11, 2, 4, OUT);
            b.rect(hx + 4, topY + 8, 2, 2, "#ffffff");
            // Glossy protruding pink nose with dark lower rim
            b.ellipse(hx, topY + 18, 6, 4, OUT);
            shadedEllipse(b, hx, topY + 18, 5, 3, nose);
            b.rect(hx - 3, topY + 16, 3, 1, "#ffffff");
          } else {
            // Subtle crown highlight + back skin contour crease
            b.ellipse(hx - 3, topY + 5, 3, 2, fur.high);
            b.line(hx - 5, topY + 18, hx + 4, topY + 19, fur.shade);
          }
        };

        // Back-most tall center head first, then left & right foreground heads
        drawHead(40, 12, 56, 12, back);
        drawHead(22, 26, 59, 11, back);
        drawHead(57, 29, 60, 11, back);

        // Cracked rocky earth mound base (multi-tone, layered pebbles & rim highlights)
        shadedEllipse(b, 40, 61, 31, 9, dirt);
        for (const [rx, ry, rrx, rry] of [
          [16,60,6,4],[27,65,7,4],[41,66,8,4],[54,64,7,4],[64,59,6,4],[34,58,6,3],[48,59,5,3]
        ]) {
          b.ellipse(rx, ry, rrx + 1, rry + 1, OUT);
          shadedEllipse(b, rx, ry, rrx, rry, (rx % 2 === 0) ? rck : dirt);
        }
        // Crisp scattered dirt clods along the base rim
        b.rect(12, 65, 3, 2, dirt.shade); b.rect(65, 64, 3, 2, dirt.shade);
        b.rect(36, 61, 4, 2, dirt.high); b.rect(22, 61, 3, 2, dirt.light);
        break;
      }
      case "growlithe": {
        const fur = { high: "#ff9e4a", light: "#f07d2b", base: "#d65e1a", shade: "#a84410", dark: "#7a2e08" };
        const crm = { high: "#fff7e0", light: "#f5e6bf", base: "#dec997", shade: "#b8a06e", dark: "#8c7548" };
        // Fluffy cream tail
        shadedEllipse(b, 32, 19, 5, 6, crm);
        // Body with tiger stripes
        shadedEllipse(b, 22, 26, 10, 7, fur);
        b.line(20, 21, 19, 27, "#241914"); b.line(25, 21, 24, 27, "#241914"); b.line(29, 22, 28, 26, "#241914");
        // Legs
        b.rect(14, 30, 3, 6, fur.base); b.rect(20, 31, 3, 5, fur.shade); b.rect(27, 30, 3, 6, fur.shade);
        // Fluffy cream chest ruff & head tuft
        shadedEllipse(b, 15, 25, 6, 5, crm);
        shadedEllipse(b, 15, 16, 7, 7, fur);
        shadedEllipse(b, 15, 9, 5, 4, crm);
        // Rounded ears
        shadedEllipse(b, 9, 13, 3, 4, fur); shadedEllipse(b, 21, 13, 3, 4, fur);
        if (!back) {
          b.rect(11, 15, 2, 3, "#141622"); b.px(11, 15, "#ffffff");
          b.rect(17, 15, 2, 3, "#141622"); b.px(17, 15, "#ffffff");
          b.rect(14, 19, 2, 1, "#141622");
        }
        break;
      }
      case "poliwag": {
        const blu = { high: "#7db8ff", light: "#5296eb", base: "#3676cc", shade: "#25579e", dark: "#173c73" };
        const wht = { high: "#ffffff", light: "#f2f6fc", base: "#dce4f0", shade: "#b8c4d6", dark: "#8e9db3" };
        // Translucent wagging tail
        shadedEllipse(b, 32, 25, 6, 3, wht); b.line(27, 25, 34, 25, "#7db8ff");
        // Round blue body
        shadedEllipse(b, 19, 22, 11, 11, blu);
        // Little feet
        shadedEllipse(b, 14, 33, 4, 3, blu); shadedEllipse(b, 24, 33, 4, 3, blu);
        if (!back) {
          // White belly with signature black swirl!
          shadedEllipse(b, 19, 24, 7, 7, wht);
          b.line(16, 21, 22, 21, "#141622"); b.line(22, 21, 22, 27, "#141622");
          b.line(22, 27, 16, 27, "#141622"); b.line(16, 27, 16, 23, "#141622");
          b.line(16, 23, 20, 23, "#141622"); b.px(20, 25, "#141622"); b.px(18, 25, "#141622");
          // Eyes & pink mouth
          b.circle(15, 15, 2, "#ffffff"); b.px(15, 15, "#141622");
          b.circle(23, 15, 2, "#ffffff"); b.px(23, 15, "#141622");
          b.ellipse(19, 17, 2, 1, "#f08ca0");
        }
        break;
      }
      case "kadabra": {
        const yel = { high: "#fff085", light: "#f5d64c", base: "#deb52e", shade: "#b88e1d", dark: "#8c6810" };
        const brn = { high: "#9c6d49", light: "#7d5232", base: "#613c21", shade: "#472914", dark: "#301a0b" };
        // Thick striped tail
        shadedEllipse(b, 30, 30, 7, 4, yel);
        b.rect(28, 27, 2, 6, brn.base); b.rect(33, 28, 2, 5, brn.base);
        // Torso with brown chest armor
        shadedEllipse(b, 19, 25, 7, 9, yel);
        shadedEllipse(b, 19, 23, 6, 5, brn);
        if (!back) {
          // Red Zener lines on belly
          b.line(16, 29, 22, 29, "#d93644"); b.line(17, 31, 21, 31, "#d93644");
        }
        // Legs
        b.rect(14, 32, 3, 5, yel.shade); b.rect(22, 32, 3, 5, yel.shade);
        // Left arm holding bent silver spoon!
        b.line(13, 22, 8, 20, yel.base);
        b.line(7, 13, 8, 24, "#cedbe8"); b.ellipse(7, 12, 3, 4, "#edf4fc"); b.px(6, 11, "#ffffff");
        // Right psychic hand raised
        b.line(25, 22, 30, 18, yel.base); b.circle(31, 17, 2, yel.light);
        // Fox-like psychic head & big pointed ears
        shadedEllipse(b, 19, 14, 7, 6, yel);
        b.line(13, 11, 10, 4, yel.base); b.line(14, 11, 12, 6, yel.light);
        b.line(25, 11, 28, 4, yel.base); b.line(24, 11, 26, 6, yel.light);
        if (!back) {
          // Red star on forehead & long mustache
          b.px(19, 10, "#e03846"); b.px(18, 11, "#e03846"); b.px(20, 11, "#e03846");
          b.rect(15, 13, 3, 1, "#141622"); b.rect(21, 13, 3, 1, "#141622");
          b.line(13, 17, 9, 19, yel.light); b.line(25, 17, 29, 19, yel.light);
        }
        break;
      }
      case "machop": {
        const gry = { high: "#b8cfd9", light: "#93b2bf", base: "#7294a3", shade: "#537282", dark: "#385261" };
        const crst = { high: "#f2e296", light: "#d9c26c", base: "#b89f4b", shade: "#8f7932", dark: "#66551f" };
        // Tail
        b.line(27, 29, 32, 31, gry.shade);
        // Muscular torso & legs
        shadedEllipse(b, 20, 24, 7, 8, gry);
        b.rect(14, 30, 4, 7, gry.base); b.rect(22, 30, 4, 7, gry.shade);
        // Flexing arms
        shadedEllipse(b, 10, 20, 4, 4, gry); shadedEllipse(b, 9, 15, 3, 3, gry);
        shadedEllipse(b, 30, 21, 4, 4, gry); shadedEllipse(b, 32, 16, 3, 3, gry);
        // Head & three iconic head crests
        shadedEllipse(b, 20, 13, 6, 6, gry);
        b.rect(15, 6, 2, 4, crst.base); b.rect(19, 5, 2, 5, crst.light); b.rect(23, 6, 2, 4, crst.base);
        if (!back) {
          b.rect(16, 12, 3, 2, "#e03846"); b.px(17, 12, "#141622");
          b.rect(21, 12, 3, 2, "#e03846"); b.px(22, 12, "#141622");
          b.line(18, 16, 22, 16, "#385261");
        }
        break;
      }
      case "tentacool": {
        const blu = { high: "#8cd9f5", light: "#5ebce3", base: "#3d9bc7", shade: "#2977a1", dark: "#195375" };
        const gem = { high: "#ff8ca8", light: "#f0486c", base: "#cc2348", shade: "#991534", dark: "#6b0b22" };
        const tnt = { high: "#a3b3cc", light: "#7f92b0", base: "#607391", shade: "#455570", dark: "#2e3b52" };
        // Two whipping tentacles
        for (let t = 0; t <= 16; t++) {
          b.rect(14 - Math.round(Math.sin(t * 0.35) * 4), 21 + t, 2, 2, tnt.base);
          b.rect(25 + Math.round(Math.sin(t * 0.35) * 4), 21 + t, 2, 2, tnt.shade);
        }
        // Lower body skirt
        shadedEllipse(b, 20, 21, 7, 5, tnt);
        // Translucent jellyfish dome
        shadedEllipse(b, 20, 14, 11, 10, blu);
        // Three signature crimson orbs!
        shadedEllipse(b, 10, 13, 4, 4, gem); b.px(9, 11, "#ffffff");
        shadedEllipse(b, 30, 13, 4, 4, gem); b.px(29, 11, "#ffffff");
        if (!back) {
          shadedEllipse(b, 20, 11, 4, 4, gem); b.px(19, 9, "#ffffff");
          b.rect(16, 17, 2, 2, "#141622"); b.px(16, 17, "#ffffff");
          b.rect(22, 17, 2, 2, "#141622"); b.px(22, 17, "#ffffff");
        }
        break;
      }
      case "ponyta": {
        const crm = { high: "#fff9e6", light: "#f7ebc8", base: "#e3d1a1", shade: "#bfa978", dark: "#968053" };
        const fir = { high: "#fff275", light: "#ffaa33", base: "#eb5e28", shade: "#c43818", dark: "#8f1f0c" };
        // Blazing flame tail & mane
        shadedEllipse(b, 31, 16, 6, 7, fir); shadedEllipse(b, 32, 12, 4, 4, { high: "#fff9b0", light: "#ffe14d", base: "#ff9d2e" });
        shadedEllipse(b, 18, 10, 5, 6, fir); shadedEllipse(b, 22, 14, 5, 4, fir);
        // Horse torso & slender legs with dark hooves
        shadedEllipse(b, 22, 23, 9, 5, crm);
        b.rect(15, 27, 2, 8, crm.base); b.rect(15, 34, 2, 2, "#2e2420");
        b.rect(20, 27, 2, 8, crm.shade); b.rect(20, 34, 2, 2, "#2e2420");
        b.rect(26, 27, 2, 8, crm.base); b.rect(26, 34, 2, 2, "#2e2420");
        b.rect(29, 27, 2, 8, crm.shade); b.rect(29, 34, 2, 2, "#2e2420");
        // Neck & head
        b.rect(13, 15, 4, 8, crm.light);
        shadedEllipse(b, 13, 14, 5, 4, crm);
        if (!back) {
          b.px(11, 13, "#141622"); b.px(10, 13, "#ffffff");
        }
        break;
      }
      case "drowzee": {
        const yel = { high: "#ffea75", light: "#f2d246", base: "#d6b029", shade: "#ad8818", dark: "#80610c" };
        const brn = { high: "#8c613e", light: "#70492b", base: "#57351c", shade: "#3d2310", dark: "#291609" };
        // Two-tone tapir body (yellow top, brown lower)
        shadedEllipse(b, 20, 27, 11, 8, brn);
        shadedEllipse(b, 20, 21, 10, 7, yel);
        // Wavy wavy border
        for (let x = 11; x <= 29; x += 3) b.rect(x, 25, 2, 2, yel.base);
        // Legs & raised hypnotic arms
        b.rect(13, 33, 5, 4, brn.shade); b.rect(22, 33, 5, 4, brn.shade);
        shadedEllipse(b, 9, 20, 4, 3, yel); shadedEllipse(b, 31, 20, 4, 3, yel);
        // Tapir head & drooping trunk
        shadedEllipse(b, 20, 13, 7, 6, yel);
        b.rect(12, 8, 3, 4, brn.base); b.rect(25, 8, 3, 4, brn.base);
        if (!back) {
          // Droopy sleepy eyes & tapir snout
          b.rect(15, 11, 3, 2, "#ffffff"); b.px(16, 12, "#141622");
          b.rect(22, 11, 3, 2, "#ffffff"); b.px(23, 12, "#141622");
          shadedEllipse(b, 20, 17, 3, 4, yel);
        }
        break;
      }


      case "vileplume": {
        // 80x80 Erika's ace Vileplume!
        const pet = { high: "#ff7a7a", light: "#e84848", base: "#c92c34", shade: "#991c24", dark: "#6b1018" };
        const blu = { high: "#738cd9", light: "#536cbf", base: "#3a509c", shade: "#283978", dark: "#192554" };
        const ctr = { high: "#ffad5c", light: "#e68536", base: "#bf611e", shade: "#8c4212", dark: "#5c2909" };
        // Compact indigo body, stubby arms & feet
        shadedEllipse(b, 30, 66, 8, 5, blu); shadedEllipse(b, 50, 66, 8, 5, blu);
        shadedEllipse(b, 40, 54, 15, 14, blu);
        shadedEllipse(b, 22, 52, 7, 4, blu); shadedEllipse(b, 58, 52, 7, 4, blu);
        if (!back) {
          b.ellipse(33, 52, 3, 3, "#e83b44"); b.px(32, 51, "#ffffff");
          b.ellipse(47, 52, 3, 3, "#e83b44"); b.px(46, 51, "#ffffff");
          b.line(37, 57, 43, 57, "#141622");
        }
        // Massive iconic 5-petal Rafflesia crimson flower cap with white spots!
        const petals = [[40,22,16,13],[20,30,15,12],[60,30,15,12],[25,42,14,11],[55,42,14,11]];
        for (const [px, py, rx, ry] of petals) {
          b.ellipse(px, py, rx + 1, ry + 1, "#141622");
          shadedEllipse(b, px, py, rx, ry, pet);
        }
        // White/cream spots on petals
        for (const [sx, sy, sr] of [[37,18,3],[45,21,2],[16,28,3],[23,33,2],[62,28,3],[55,33,2],[22,43,2],[58,43,2]]) {
          b.circle(sx, sy, sr, "#fff3d6");
        }
        // Deep orange central flower bowl
        b.ellipse(40, 33, 10, 8, "#141622");
        shadedEllipse(b, 40, 33, 9, 7, ctr);
        b.ellipse(40, 33, 5, 4, "#4a1b0a");
        break;
      }
      case "victreebel": {
        // 80x80 pitcher-plant Victreebel!
        const yel = { high: "#fff280", light: "#e8d246", base: "#c9b028", shade: "#9e8718", dark: "#705e0d" };
        const grn = { high: "#8ce063", light: "#5cb844", base: "#3e8f30", shade: "#2a6921", dark: "#1a4514" };
        const lip = { high: "#ff99b8", light: "#eb658f", base: "#c73e6a", shade: "#96284d", dark: "#661833" };
        // Long curling vine tail
        for (let t = 0; t <= 28; t++) {
          b.circle(48 + Math.round(Math.sin(t * 0.2) * 14 + t * 0.35), 24 - Math.round(t * 0.45), 2, grn.base);
        }
        // Side leaf wings
        shadedEllipse(b, 18, 42, 11, 7, grn);
        shadedEllipse(b, 62, 42, 11, 7, grn);
        // Pitcher bell body
        shadedEllipse(b, 40, 44, 18, 22, yel);
        // Green leaf spots on bell
        for (const [sx, sy] of [[31,50],[49,53],[36,58],[46,44]]) b.circle(sx, sy, 3, grn.base);
        // Large leaf lid over mouth
        shadedEllipse(b, 40, 17, 17, 9, grn);
        if (!back) {
          // Wide gaping pitcher rim & fangs
          b.ellipse(40, 32, 15, 9, "#141622");
          shadedEllipse(b, 40, 32, 14, 8, lip);
          b.ellipse(40, 33, 10, 5, "#4a1226");
          b.rect(32, 28, 3, 4, "#ffffff"); b.rect(45, 28, 3, 4, "#ffffff");
          // Fierce slanted eyes below mouth
          b.ellipse(32, 44, 4, 3, "#ffffff"); b.rect(31, 43, 2, 2, "#141622");
          b.ellipse(48, 44, 4, 3, "#ffffff"); b.rect(47, 43, 2, 2, "#141622");
        }
        break;
      }
      case "tangela": {
        // 80x80 vine-tangled Tangela!
        const vin = { high: "#6fa6e8", light: "#4a7ec7", base: "#305ca3", shade: "#20407a", dark: "#132952" };
        const red = { high: "#ff7a7a", light: "#e84848", base: "#c92c34", shade: "#961c24", dark: "#661016" };
        // Red boots
        shadedEllipse(b, 30, 66, 8, 5, red); shadedEllipse(b, 50, 66, 8, 5, red);
        // Dark core shadow inside vines
        b.circle(40, 42, 20, "#141622");
        // Layered overlapping blue vine coils!
        const coils = [
          [24,30,10,8],[56,30,10,8],[20,44,10,8],[60,44,10,8],[26,56,10,7],[54,56,10,7],
          [40,22,12,8],[40,58,12,7],[30,36,9,7],[50,36,9,7],[32,48,9,7],[48,48,9,7],[40,30,10,6]
        ];
        for (const [cx, cy, rx, ry] of coils) {
          b.ellipse(cx, cy, rx + 1, ry + 1, "#141622");
          shadedEllipse(b, cx, cy, rx, ry, vin);
        }
        if (!back) {
          // Iconic peeking white eyes in the dark void!
          b.ellipse(40, 41, 10, 6, "#141622");
          b.ellipse(35, 41, 3, 4, "#ffffff"); b.rect(35, 40, 2, 2, "#141622");
          b.ellipse(45, 41, 3, 4, "#ffffff"); b.rect(44, 40, 2, 2, "#141622");
        }
        break;
      }
      case "eevee": {
        // 80x80 fluffy Eevee!
        const fur = { high: "#e3b378", light: "#c79154", base: "#a67038", shade: "#805224", dark: "#593615" };
        const crm = { high: "#fffaf0", light: "#f7ebd2", base: "#e3d1ab", shade: "#bfa97e", dark: "#968058" };
        // Big bushy tail with cream tip
        shadedEllipse(b, 59, 44, 12, 16, fur);
        shadedEllipse(b, 62, 33, 8, 9, crm);
        // Body & paws
        shadedEllipse(b, 38, 53, 14, 12, fur);
        shadedEllipse(b, 28, 65, 5, 6, fur); shadedEllipse(b, 38, 66, 5, 5, fur); shadedEllipse(b, 48, 65, 5, 6, fur);
        // Iconic fluffy cream neck ruff
        shadedEllipse(b, 36, 44, 15, 10, crm);
        // Long rabbit-fox ears
        shadedEllipse(b, 24, 17, 6, 13, fur); b.ellipse(24, 18, 3, 8, "#4f2c14");
        shadedEllipse(b, 48, 17, 6, 13, fur); b.ellipse(48, 18, 3, 8, "#4f2c14");
        // Head
        shadedEllipse(b, 36, 31, 13, 11, fur);
        if (!back) {
          b.ellipse(30, 31, 3, 4, "#141622"); b.rect(29, 28, 2, 2, "#ffffff");
          b.ellipse(42, 31, 3, 4, "#141622"); b.rect(41, 28, 2, 2, "#ffffff");
          b.rect(35, 34, 2, 1, "#141622");
          b.line(33, 37, 39, 37, "#593615");
        }
        break;
      }
      case "gastly": {
        // 80x80 spectral Gastly!
        const gas = { high: "#b87ee8", light: "#8e52c4", base: "#673399", shade: "#471e70", dark: "#2b1047" };
        const orb = { high: "#524a63", light: "#383147", base: "#241f30", shade: "#181421", dark: "#0f0c14" };
        // Swirling purple spectral miasma cloud
        for (const [gx, gy, rx, ry] of [[40,40,28,24],[22,28,12,10],[58,28,12,10],[20,52,11,9],[60,50,12,9],[40,18,14,9],[40,60,15,8]]) {
          shadedEllipse(b, gx, gy, rx, ry, gas);
        }
        // Pitch-black core orb
        b.circle(40, 41, 18, "#141622");
        shadedEllipse(b, 40, 41, 17, 17, orb);
        if (!back) {
          // Piercing triangular white eyes & fanged grin
          for (let i = 0; i < 9; i++) {
            b.rect(28 + i, 35 + Math.floor(i * 0.4), 2, 6 - Math.floor(i * 0.3), "#ffffff");
            b.rect(50 - i, 35 + Math.floor(i * 0.4), 2, 6 - Math.floor(i * 0.3), "#ffffff");
          }
          b.rect(32, 38, 2, 2, "#141622"); b.rect(46, 38, 2, 2, "#141622");
          b.ellipse(40, 48, 8, 4, "#eb5c82");
          b.rect(34, 45, 2, 3, "#ffffff"); b.rect(44, 45, 2, 3, "#ffffff");
        }
        break;
      }
      case "haunter": {
        // 80x80 floating clawed Haunter!
        const pur = { high: "#b87ee8", light: "#8e54c4", base: "#68359c", shade: "#492075", dark: "#2e114f" };
        // Detached floating clawed hands!
        shadedEllipse(b, 14, 52, 7, 6, pur);
        b.line(8, 56, 5, 62, pur.light); b.line(13, 57, 12, 64, pur.light); b.line(18, 56, 20, 62, pur.light);
        shadedEllipse(b, 66, 52, 7, 6, pur);
        b.line(62, 56, 60, 62, pur.light); b.line(67, 57, 68, 64, pur.light); b.line(72, 56, 75, 62, pur.light);
        // Spiky ghostly crown & jagged tail
        for (const [sx, sy] of [[24,18],[56,18],[18,30],[62,30],[40,66]]) shadedEllipse(b, sx, sy, 8, 6, pur);
        shadedEllipse(b, 40, 38, 20, 19, pur);
        if (!back) {
          // Menacing white eyes & huge jagged grin
          for (let i = 0; i < 10; i++) {
            b.rect(26 + i, 31 + Math.floor(i * 0.35), 2, 6 - Math.floor(i * 0.25), "#ffffff");
            b.rect(52 - i, 31 + Math.floor(i * 0.35), 2, 6 - Math.floor(i * 0.25), "#ffffff");
          }
          b.rect(31, 35, 2, 2, "#141622"); b.rect(47, 35, 2, 2, "#141622");
          b.ellipse(40, 47, 12, 6, "#eb5c82");
          for (let x = 31; x <= 49; x += 4) b.rect(x, 42, 2, 3, pur.base);
        }
        break;
      }
      case "gyarados": {
        // 80x80 ferocious sea serpent Gyarados!
        const blu = { high: "#73c2ff", light: "#4a9be8", base: "#2c73c4", shade: "#1c5096", dark: "#103266" };
        const crm = { high: "#fff7d6", light: "#f0dfa3", base: "#d6be75", shade: "#ab9350", dark: "#7d6833" };
        // S-curved dragon body coils
        shadedEllipse(b, 56, 56, 15, 11, blu); shadedEllipse(b, 56, 59, 11, 6, crm);
        shadedEllipse(b, 26, 54, 15, 11, blu); shadedEllipse(b, 26, 57, 11, 6, crm);
        shadedEllipse(b, 42, 42, 16, 12, blu); shadedEllipse(b, 42, 45, 12, 6, crm);
        // Back dorsal fins (white/cream spikes)
        for (const [fx, fy] of [[42,27],[56,43],[26,41]]) { b.rect(fx - 3, fy, 6, 5, "#ffffff"); }
        // Fierce horned dragon head
        shadedEllipse(b, 36, 22, 14, 11, blu);
        // Iconic 3-point blue head crest
        b.rect(33, 7, 6, 8, blu.light); b.rect(25, 10, 5, 7, blu.base); b.rect(42, 10, 5, 7, blu.base);
        if (!back) {
          // Whiskers, furious eyes, roaring red jaws with fangs
          b.line(22, 24, 12, 28, "#f0dfa3"); b.line(50, 24, 60, 28, "#f0dfa3");
          b.rect(27, 18, 5, 3, "#ffffff"); b.px(29, 19, "#d93644");
          b.rect(40, 18, 5, 3, "#ffffff"); b.px(42, 19, "#d93644");
          b.ellipse(36, 28, 9, 5, "#c92c34");
          b.rect(29, 25, 2, 3, "#ffffff"); b.rect(41, 25, 2, 3, "#ffffff");
        }
        break;
      }
      case "arbok": {
        const pur = { high: "#b87ee0", light: "#965bc2", base: "#753ea1", shade: "#55287a", dark: "#381754" };
        shadedEllipse(b, 21, 31, 13, 5, pur); shadedEllipse(b, 21, 26, 11, 5, pur);
        shadedEllipse(b, 20, 16, 10, 9, pur); // cobra hood
        if (!back) {
          b.ellipse(20, 19, 7, 4, "#f2d64b"); b.px(16, 19, "#d93644"); b.px(24, 19, "#d93644");
          b.rect(16, 11, 2, 2, "#ffe047"); b.rect(22, 11, 2, 2, "#ffe047");
          b.line(18, 15, 22, 15, "#e83b44");
        }
        break;
      }
      case "sandslash": {
        const yel = { high: "#fff08a", light: "#f0d354", base: "#d4b032", shade: "#ab891d", dark: "#7d620e" };
        const brn = { high: "#c98b55", light: "#a86c39", base: "#854f24", shade: "#613615", dark: "#40210b" };
        for (const [sx, sy] of [[14,10],[20,7],[26,10],[29,17],[30,24]]) shadedEllipse(b, sx, sy, 4, 4, brn);
        shadedEllipse(b, 20, 24, 10, 9, yel);
        if (!back) {
          shadedEllipse(b, 18, 25, 6, 6, { high: "#ffffff", light: "#f5f2e6", base: "#ded9c8" });
          b.rect(14, 15, 2, 2, "#141622"); b.rect(21, 15, 2, 2, "#141622");
        }
        b.line(10, 22, 6, 25, "#ffffff"); b.line(29, 22, 33, 25, "#ffffff");
        b.rect(13, 32, 4, 4, yel.shade); b.rect(23, 32, 4, 4, yel.shade);
        break;
      }
      case "nidorina": {
        const blu = { high: "#9ed6e8", light: "#73b8d1", base: "#4f96b3", shade: "#36738f", dark: "#22526b" };
        shadedEllipse(b, 21, 25, 10, 9, blu);
        shadedEllipse(b, 18, 15, 8, 7, blu);
        shadedEllipse(b, 12, 9, 3, 5, blu); shadedEllipse(b, 24, 9, 3, 5, blu);
        if (!back) {
          b.rect(14, 14, 2, 2, "#e03846"); b.rect(21, 14, 2, 2, "#e03846");
          shadedEllipse(b, 19, 27, 6, 5, { high: "#eef7fa", light: "#d4e8f0", base: "#b5d2de" });
        }
        b.rect(13, 32, 4, 4, blu.shade); b.rect(24, 32, 4, 4, blu.shade);
        break;
      }
      case "golbat": {
        const blu = { high: "#80a8f0", light: "#5682d6", base: "#3a60b3", shade: "#26448a", dark: "#172d61" };
        shadedEllipse(b, 9, 17, 7, 10, blu); shadedEllipse(b, 31, 17, 7, 10, blu);
        shadedEllipse(b, 20, 21, 9, 10, blu);
        if (!back) {
          b.ellipse(20, 24, 7, 5, "#8c2238");
          b.rect(15, 20, 2, 3, "#ffffff"); b.rect(23, 20, 2, 3, "#ffffff");
          b.rect(15, 15, 3, 2, "#ffffff"); b.px(16, 15, "#141622");
          b.rect(22, 15, 3, 2, "#ffffff"); b.px(23, 15, "#141622");
        }
        break;
      }
      case "gloom": {
        const blu = { high: "#738cd9", light: "#536cbf", base: "#3a509c", shade: "#283978", dark: "#192554" };
        const red = { high: "#e07b55", light: "#bf5a36", base: "#993f22", shade: "#702a14", dark: "#4a190a" };
        shadedEllipse(b, 20, 25, 9, 8, blu);
        shadedEllipse(b, 14, 13, 5, 5, red); shadedEllipse(b, 26, 13, 5, 5, red); shadedEllipse(b, 20, 10, 6, 5, red);
        b.px(14, 12, "#fff0b8"); b.px(26, 12, "#fff0b8"); b.px(20, 9, "#fff0b8");
        if (!back) {
          b.line(15, 23, 18, 23, "#141622"); b.line(22, 23, 25, 23, "#141622");
          b.rect(19, 27, 2, 4, "#f0c84b"); // signature drool!
        }
        b.rect(14, 32, 4, 4, blu.shade); b.rect(22, 32, 4, 4, blu.shade);
        break;
      }
      case "venonat": {
        const pur = { high: "#9e7ad9", light: "#7b54b8", base: "#5b3896", shade: "#402370", dark: "#29144d" };
        shadedEllipse(b, 20, 22, 11, 11, pur);
        b.line(15, 11, 12, 5, "#dce5f5"); b.line(25, 11, 28, 5, "#dce5f5");
        if (!back) {
          b.circle(15, 20, 3, "#e83b44"); b.px(14, 19, "#ffffff");
          b.circle(25, 20, 3, "#e83b44"); b.px(24, 19, "#ffffff");
          b.rect(18, 24, 4, 2, "#f0d2b8");
        }
        b.rect(13, 32, 4, 4, "#a86c39"); b.rect(23, 32, 4, 4, "#a86c39");
        break;
      }
      case "meowth": {
        const crm = { high: "#fff9e6", light: "#f5e8c8", base: "#decca0", shade: "#baa475", dark: "#8f7a4f" };
        b.line(28, 28, 34, 22, "#8f7a4f"); b.circle(34, 20, 3, "#8f7a4f");
        shadedEllipse(b, 20, 26, 7, 8, crm);
        shadedEllipse(b, 20, 15, 8, 7, crm);
        b.rect(12, 7, 4, 5, "#3b2c22"); b.rect(24, 7, 4, 5, "#3b2c22");
        if (!back) {
          b.ellipse(20, 10, 2, 3, "#ffd93b"); // gold koban coin!
          b.rect(15, 14, 2, 3, "#141622"); b.px(15, 14, "#ffffff");
          b.rect(23, 14, 2, 3, "#141622"); b.px(23, 14, "#ffffff");
          b.line(10, 16, 13, 16, "#8f7a4f"); b.line(27, 16, 30, 16, "#8f7a4f");
        }
        b.rect(14, 33, 4, 3, "#8f7a4f"); b.rect(22, 33, 4, 3, "#8f7a4f");
        break;
      }
      case "poliwhirl": {
        const blu = { high: "#7db8ff", light: "#5296eb", base: "#3676cc", shade: "#25579e", dark: "#173c73" };
        shadedEllipse(b, 20, 23, 12, 11, blu);
        shadedEllipse(b, 9, 23, 4, 4, { high: "#ffffff", light: "#eef2f7", base: "#d6dde8" });
        shadedEllipse(b, 31, 23, 4, 4, { high: "#ffffff", light: "#eef2f7", base: "#d6dde8" });
        if (!back) {
          shadedEllipse(b, 20, 25, 8, 7, { high: "#ffffff", light: "#f2f6fc", base: "#dce4f0" });
          b.line(16, 22, 24, 22, "#141622"); b.line(24, 22, 24, 28, "#141622");
          b.line(24, 28, 16, 28, "#141622"); b.line(16, 28, 16, 24, "#141622");
          b.line(16, 24, 21, 24, "#141622");
          b.circle(15, 13, 3, "#ffffff"); b.px(15, 13, "#141622");
          b.circle(25, 13, 3, "#ffffff"); b.px(25, 13, "#141622");
        }
        b.rect(13, 33, 5, 3, blu.shade); b.rect(22, 33, 5, 3, blu.shade);
        break;
      }
      case "weepinbell": {
        const yel = { high: "#fff280", light: "#e8d246", base: "#c9b028", shade: "#9e8718", dark: "#705e0d" };
        const grn = { high: "#8ce063", light: "#5cb844", base: "#3e8f30", shade: "#2a6921", dark: "#1a4514" };
        shadedEllipse(b, 10, 22, 5, 4, grn); shadedEllipse(b, 30, 22, 5, 4, grn);
        shadedEllipse(b, 20, 21, 10, 11, yel);
        if (!back) {
          b.ellipse(20, 14, 8, 4, "#eb658f"); b.ellipse(20, 14, 5, 2, "#4a1226");
          b.rect(15, 21, 3, 2, "#141622"); b.px(15, 21, "#ffffff");
          b.rect(22, 21, 3, 2, "#141622"); b.px(22, 21, "#ffffff");
        }
        break;
      }
      case "graveler": {
        const rck = { high: "#d4c5ab", light: "#b5a488", base: "#918066", shade: "#6e5f49", dark: "#4a3f30" };
        shadedEllipse(b, 20, 22, 12, 11, rck);
        shadedEllipse(b, 8, 19, 5, 4, rck); shadedEllipse(b, 32, 19, 5, 4, rck);
        shadedEllipse(b, 12, 28, 4, 3, rck); shadedEllipse(b, 28, 28, 4, 3, rck);
        if (!back) {
          b.line(14, 17, 18, 19, "#362d22"); b.line(26, 17, 22, 19, "#362d22");
          b.rect(15, 19, 2, 2, "#141622"); b.rect(23, 19, 2, 2, "#141622");
          b.line(16, 25, 24, 25, "#362d22");
        }
        b.rect(13, 32, 5, 4, rck.shade); b.rect(22, 32, 5, 4, rck.shade);
        break;
      }
      case "slowpoke": {
        const pnk = { high: "#ffc2d1", light: "#f598b0", base: "#db7490", shade: "#b35470", dark: "#853850" };
        shadedEllipse(b, 31, 27, 6, 4, pnk); b.circle(35, 26, 2, "#fff5e0");
        shadedEllipse(b, 21, 26, 11, 7, pnk);
        shadedEllipse(b, 14, 18, 7, 6, pnk);
        if (!back) {
          shadedEllipse(b, 12, 20, 5, 3, { high: "#fff9eb", light: "#f0e2c2", base: "#d6c39c" });
          b.rect(10, 15, 3, 2, "#ffffff"); b.px(11, 16, "#141622");
          b.rect(16, 15, 3, 2, "#ffffff"); b.px(17, 16, "#141622");
        }
        b.rect(13, 32, 4, 4, pnk.shade); b.rect(24, 32, 4, 4, pnk.shade);
        break;
      }
      case "farfetchd": {
        const brn = { high: "#d9b08c", light: "#ba8c65", base: "#996c47", shade: "#734d30", dark: "#4f331d" };
        shadedEllipse(b, 21, 25, 8, 9, brn);
        shadedEllipse(b, 19, 14, 6, 6, brn);
        b.line(27, 26, 35, 10, "#4eb849"); b.line(28, 26, 36, 11, "#8ce063"); b.rect(26, 24, 3, 4, "#f0f5e6"); // leek!
        if (!back) {
          b.rect(12, 14, 5, 3, "#f0b840");
          b.rect(16, 12, 2, 2, "#141622"); b.px(16, 12, "#ffffff");
          b.line(15, 11, 21, 11, "#141622");
        }
        b.rect(15, 33, 4, 3, "#f0b840"); b.rect(22, 33, 4, 3, "#f0b840");
        break;
      }
      case "muk": {
        const pur = { high: "#b87ed9", light: "#9459b8", base: "#733b96", shade: "#532670", dark: "#36154d" };
        shadedEllipse(b, 20, 31, 17, 6, pur);
        shadedEllipse(b, 20, 21, 13, 11, pur);
        shadedEllipse(b, 8, 17, 5, 5, pur); shadedEllipse(b, 32, 21, 5, 4, pur);
        if (!back) {
          b.rect(14, 15, 4, 3, "#ffffff"); b.px(16, 16, "#141622");
          b.rect(22, 15, 4, 3, "#ffffff"); b.px(23, 16, "#141622");
          b.ellipse(20, 24, 8, 4, "#4a174f");
        }
        break;
      }
      case "exeggcute": {
        const egg = { high: "#ffe0e8", light: "#f5becd", base: "#db9eb0", shade: "#b3788a", dark: "#855262" };
        for (const [ex, ey] of [[12,26],[28,26],[20,28],[15,18],[25,18],[20,14]]) {
          shadedEllipse(b, ex, ey, 5, 6, egg);
          if (!back) { b.px(ex - 2, ey - 1, "#141622"); b.px(ex + 2, ey - 1, "#141622"); }
        }
        break;
      }
      case "cubone": {
        const brn = { high: "#d49b63", light: "#b57a45", base: "#945e2e", shade: "#70431d", dark: "#4d2c10" };
        const bon = { high: "#ffffff", light: "#f2efe6", base: "#d6d0c0", shade: "#afa896", dark: "#807968" };
        shadedEllipse(b, 20, 26, 8, 8, brn);
        shadedEllipse(b, 19, 15, 8, 7, bon); // skull helmet!
        b.line(28, 24, 35, 13, "#f2efe6"); b.circle(35, 13, 2, "#ffffff"); // bone club!
        if (!back) {
          b.rect(14, 15, 3, 3, "#141622"); b.px(14, 15, "#ffffff");
          b.rect(21, 15, 3, 3, "#141622"); b.px(21, 15, "#ffffff");
          shadedEllipse(b, 20, 27, 5, 5, { high: "#fff5db", light: "#eddcb8", base: "#d1bc92" });
        }
        b.rect(14, 33, 4, 3, brn.shade); b.rect(22, 33, 4, 3, brn.shade);
        break;
      }
      case "marowak": {
        const brn = { high: "#d49b63", light: "#b57a45", base: "#945e2e", shade: "#70431d", dark: "#4d2c10" };
        const bon = { high: "#ffffff", light: "#f2efe6", base: "#d6d0c0", shade: "#afa896", dark: "#807968" };
        b.line(27, 29, 34, 27, brn.base);
        shadedEllipse(b, 20, 25, 9, 9, brn);
        shadedEllipse(b, 19, 13, 9, 7, bon);
        b.line(9, 23, 4, 10, "#ffffff"); b.circle(4, 10, 2, "#ffffff"); b.circle(9, 23, 2, "#ffffff");
        if (!back) {
          b.rect(14, 13, 3, 2, "#141622"); b.px(14, 13, "#ffffff");
          b.rect(21, 13, 3, 2, "#141622"); b.px(21, 13, "#ffffff");
          shadedEllipse(b, 20, 26, 6, 6, { high: "#fff5db", light: "#eddcb8", base: "#d1bc92" });
        }
        b.rect(13, 33, 5, 4, brn.shade); b.rect(22, 33, 5, 4, brn.shade);
        break;
      }
      case "lickitung": {
        const pnk = { high: "#ffc4d6", light: "#f596b4", base: "#db6e91", shade: "#b34d6f", dark: "#85314f" };
        shadedEllipse(b, 31, 29, 6, 4, pnk);
        shadedEllipse(b, 20, 24, 11, 10, pnk);
        shadedEllipse(b, 19, 14, 8, 6, pnk);
        if (!back) {
          b.rect(15, 12, 2, 2, "#141622"); b.rect(22, 12, 2, 2, "#141622");
          // Huge rolled pink tongue!
          shadedEllipse(b, 19, 21, 4, 7, { high: "#ff99b8", light: "#f06590", base: "#cf3c6b" });
        }
        b.rect(12, 33, 5, 3, pnk.shade); b.rect(23, 33, 5, 3, pnk.shade);
        break;
      }
      case "rhyhorn": {
        const gry = { high: "#b8c2cf", light: "#94a0b0", base: "#707d8f", shade: "#505c6e", dark: "#343d4d" };
        shadedEllipse(b, 22, 23, 13, 9, gry);
        shadedEllipse(b, 11, 21, 7, 6, gry);
        b.line(6, 19, 3, 13, "#f2efe6"); b.line(7, 19, 5, 14, "#d6d0c0"); // horn!
        if (!back) { b.rect(9, 19, 2, 2, "#141622"); b.px(9, 19, "#ffffff"); }
        b.rect(11, 30, 5, 6, gry.shade); b.rect(25, 30, 5, 6, gry.shade);
        break;
      }
      case "kangaskhan": {
        const brn = { high: "#c79b6b", light: "#a87b4c", base: "#875d34", shade: "#664322", dark: "#452b13" };
        const crm = { high: "#fff5db", light: "#ebdbb2", base: "#d1be8e", shade: "#ab9768", dark: "#806e47" };
        shadedEllipse(b, 32, 30, 6, 4, brn);
        shadedEllipse(b, 20, 24, 12, 11, brn);
        shadedEllipse(b, 19, 11, 7, 6, brn);
        if (!back) {
          shadedEllipse(b, 19, 26, 7, 6, crm);
          // Baby Kangaskhan peeking from pouch!
          shadedEllipse(b, 19, 24, 4, 4, { high: "#a685bf", light: "#8662a3", base: "#674585" });
          b.px(18, 23, "#141622"); b.px(20, 23, "#141622");
          b.rect(15, 10, 2, 2, "#141622"); b.rect(21, 10, 2, 2, "#141622");
        }
        b.rect(12, 33, 5, 4, brn.shade); b.rect(23, 33, 5, 4, brn.shade);
        break;
      }


      // ---- Chapter 5 species (40x40, shaded) ----
      case "hitmonlee": {
        const tn = { high: "#e0b27a", light: "#c8925a", base: "#a8743e", shade: "#80552a", dark: "#5a3a1a" };
        // long legs
        b.rect(13, 20, 4, 12, tn.base); b.rect(13, 20, 1, 12, tn.light);
        b.rect(23, 20, 4, 12, tn.base); b.rect(23, 20, 1, 12, tn.light);
        shadedEllipse(b, 14, 34, 4, 2, tn); shadedEllipse(b, 26, 34, 4, 2, tn);
        // body
        shadedEllipse(b, 20, 16, 7, 7, tn);
        // arms
        shadedEllipse(b, 10, 17, 3, 6, tn); shadedEllipse(b, 30, 17, 3, 6, tn);
        b.circle(10, 23, 2, tn.shade); b.circle(30, 23, 2, tn.shade);
        if (!back) {
          b.rect(16, 14, 3, 2, "#141622"); b.px(17, 14, "#ffffff");
          b.rect(22, 14, 3, 2, "#141622"); b.px(23, 14, "#ffffff");
          b.line(18, 19, 22, 19, tn.dark);
        }
        break;
      }
      case "hitmonchan": {
        const tn = { high: "#d9a878", light: "#c08a58", base: "#9c6a3c", shade: "#744c28", dark: "#503218" };
        const rd = { high: "#ff8a8a", light: "#e85050", base: "#c83030", shade: "#942020", dark: "#641414" };
        const pu = { high: "#c8a0e8", light: "#a070d0", base: "#7c4cb0", shade: "#5a3486", dark: "#3c205e" };
        // legs
        b.rect(14, 26, 4, 8, tn.base); b.rect(22, 26, 4, 8, tn.base);
        shadedEllipse(b, 15, 35, 4, 2, rd); shadedEllipse(b, 25, 35, 4, 2, rd);
        // skirt
        shadedEllipse(b, 20, 26, 8, 4, pu);
        // torso
        shadedEllipse(b, 20, 18, 7, 7, tn);
        if (!back) { b.line(17, 16, 17, 22, tn.shade); b.line(23, 16, 23, 22, tn.shade); }
        // head
        shadedEllipse(b, 20, 9, 6, 5, tn);
        // gloves
        shadedEllipse(b, 8, 18, 5, 5, rd); shadedEllipse(b, 32, 18, 5, 5, rd);
        b.rect(11, 17, 4, 2, tn.base); b.rect(25, 17, 4, 2, tn.base);
        if (!back) {
          b.rect(17, 8, 2, 2, "#141622"); b.px(17, 8, "#ffffff");
          b.rect(22, 8, 2, 2, "#141622"); b.px(22, 8, "#ffffff");
        }
        break;
      }
      case "mrmime": {
        const pk = { high: "#ffd0e4", light: "#f5a8c8", base: "#e080a8", shade: "#b05880", dark: "#803858" };
        const wh = { high: "#ffffff", light: "#f4f4f8", base: "#e0e0ea", shade: "#b8b8c8", dark: "#8888a0" };
        const bl = { high: "#7aa0f0", light: "#4c78d8", base: "#3458b8", shade: "#243e8c", dark: "#162860" };
        b.rect(15, 28, 3, 7, wh.base); b.rect(22, 28, 3, 7, wh.base);
        shadedEllipse(b, 15, 36, 4, 2, bl); shadedEllipse(b, 25, 36, 4, 2, bl);
        shadedEllipse(b, 20, 23, 7, 7, wh);
        shadedEllipse(b, 20, 22, 4, 4, pk);
        // arms and hands
        b.line(13, 20, 6, 16, wh.base); b.line(27, 20, 34, 16, wh.base);
        shadedEllipse(b, 5, 15, 3, 3, wh); shadedEllipse(b, 35, 15, 3, 3, wh);
        // head
        shadedEllipse(b, 20, 11, 6, 6, wh);
        shadedEllipse(b, 12, 9, 3, 4, bl); shadedEllipse(b, 28, 9, 3, 4, bl);
        if (!back) {
          b.rect(17, 10, 2, 2, "#141622"); b.rect(22, 10, 2, 2, "#141622");
          b.circle(20, 13, 2, "#e03040");
          b.line(18, 16, 22, 16, pk.shade);
        }
        break;
      }

      case "electrode": {
        const w = { high: "#ffffff", light: "#f0f0f4", base: "#d8d8e0", shade: "#a8a8b8", dark: "#707080" };
        const r = { high: "#ff8a80", light: "#f05048", base: "#d02828", shade: "#981818", dark: "#681010" };
        b.circle(20, 21, 15, "#141622");
        b.ellipse(20, 14, 14, 8, r.base);
        b.ellipse(20, 12, 12, 6, r.light);
        b.ellipse(20, 28, 14, 8, w.base);
        b.ellipse(20, 30, 11, 5, w.light);
        b.rect(5, 20, 30, 2, "#141622");
        if (!back) {
          b.ellipse(14, 18, 3, 4, "#ffffff"); b.rect(14, 18, 2, 3, "#141622");
          b.ellipse(26, 18, 3, 4, "#ffffff"); b.rect(25, 18, 2, 3, "#141622");
          b.line(16, 26, 24, 26, "#141622");
        }
        break;
      }
      case "hypno": {
        const y = { high: "#fff0a0", light: "#f0d860", base: "#d8b838", shade: "#a88820", dark: "#786010" };
        const w = { high: "#ffffff", light: "#f2f2f6", base: "#dcdce6", shade: "#b0b0c0", dark: "#808090" };
        shadedEllipse(b, 20, 24, 8, 10, y);
        b.rect(14, 32, 4, 5, y.shade); b.rect(22, 32, 4, 5, y.shade);
        shadedEllipse(b, 20, 12, 7, 7, y);
        // ruff
        for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; shadedEllipse(b, Math.round(20 + Math.cos(a) * 7), Math.round(18 + Math.sin(a) * 4), 3, 2, w); }
        // ears
        b.line(14, 8, 10, 2, y.base); b.line(26, 8, 30, 2, y.base);
        // pendulum
        b.line(30, 20, 33, 28, "#c0c0c8");
        b.circle(33, 30, 3, "#e8e8f0"); b.circle(33, 30, 1, "#9090a0");
        if (!back) {
          b.rect(16, 11, 3, 2, "#ffffff"); b.px(17, 11, "#141622");
          b.rect(22, 11, 3, 2, "#ffffff"); b.px(23, 11, "#141622");
        }
        break;
      }
      case "machoke": {
        const g = { high: "#b8c8e8", light: "#8aa0d0", base: "#6880b8", shade: "#4a6090", dark: "#304068" };
        const belt = { high: "#f0d070", light: "#d8b040", base: "#b89028", shade: "#886818", dark: "#584010" };
        shadedEllipse(b, 20, 22, 9, 10, g);
        shadedEllipse(b, 8, 20, 5, 7, g); shadedEllipse(b, 32, 20, 5, 7, g);
        b.rect(14, 31, 5, 6, g.base); b.rect(22, 31, 5, 6, g.base);
        shadedEllipse(b, 20, 10, 6, 6, g);
        b.rect(12, 26, 16, 3, belt.base); b.rect(18, 25, 4, 5, belt.light);
        if (!back) {
          b.rect(16, 9, 3, 2, "#e03030"); b.rect(22, 9, 3, 2, "#e03030");
          b.line(17, 14, 23, 14, g.dark);
        }
        break;
      }
      case "nidoqueen": {
        const bl = { high: "#8ab0e0", light: "#5c88c8", base: "#3c68a8", shade: "#284a80", dark: "#183058" };
        const cr = { high: "#f8f0d8", light: "#e8dcb8", base: "#d0c090", shade: "#a89868", dark: "#786840" };
        shadedEllipse(b, 30, 30, 7, 4, bl);
        shadedEllipse(b, 20, 24, 11, 10, bl);
        shadedEllipse(b, 20, 26, 7, 6, cr);
        b.rect(12, 32, 5, 5, bl.shade); b.rect(23, 32, 5, 5, bl.shade);
        shadedEllipse(b, 20, 11, 8, 6, bl);
        b.line(13, 7, 10, 2, bl.light); b.line(27, 7, 30, 2, bl.light);
        if (!back) {
          b.rect(16, 10, 2, 2, "#e03030"); b.rect(23, 10, 2, 2, "#e03030");
          b.line(17, 14, 23, 14, bl.dark);
        }
        break;
      }
      case "primeape": {
        const f = { high: "#f8f0e0", light: "#e8dcc8", base: "#d0c0a4", shade: "#a89878", dark: "#786848" };
        const br = { high: "#c89060", light: "#a87040", base: "#885830", shade: "#644020", dark: "#402814" };
        shadedEllipse(b, 20, 24, 9, 9, f);
        shadedEllipse(b, 9, 24, 4, 6, f); shadedEllipse(b, 31, 24, 4, 6, f);
        b.rect(14, 32, 4, 5, f.shade); b.rect(22, 32, 4, 5, f.shade);
        shadedEllipse(b, 20, 12, 8, 7, f);
        shadedEllipse(b, 20, 13, 5, 4, br);
        if (!back) {
          b.rect(16, 11, 3, 2, "#ffffff"); b.px(17, 11, "#e02020");
          b.rect(22, 11, 3, 2, "#ffffff"); b.px(23, 11, "#e02020");
          b.line(17, 16, 23, 16, br.dark);
        }
        break;
      }
      case "slowbro": {
        const pk = { high: "#ffc0d0", light: "#f098b0", base: "#d87898", shade: "#a85878", dark: "#783850" };
        const sh = { high: "#d0d0d8", light: "#a8a8b4", base: "#888894", shade: "#60606c", dark: "#404048" };
        shadedEllipse(b, 20, 24, 10, 10, pk);
        shadedEllipse(b, 20, 26, 6, 6, { high: "#fff4e0", light: "#f0e0c0", base: "#dcc8a0", shade: "#b0a078", dark: "#887850" });
        b.rect(13, 32, 5, 5, pk.shade); b.rect(23, 32, 5, 5, pk.shade);
        shadedEllipse(b, 20, 11, 7, 6, pk);
        // shellder on tail side
        shadedEllipse(b, 33, 28, 5, 4, sh);
        if (!back) {
          b.rect(16, 10, 2, 3, "#141622"); b.px(16, 10, "#ffffff");
          b.rect(23, 10, 2, 3, "#141622"); b.px(23, 10, "#ffffff");
          b.line(18, 15, 22, 15, pk.dark);
        }
        break;
      }
      case "venomoth": {
        const pu = { high: "#e0c0f0", light: "#c090e0", base: "#9868c0", shade: "#704898", dark: "#4c2c70" };
        const wg = { high: "#f0e8ff", light: "#d8c8f0", base: "#b8a0d8", shade: "#8870b0", dark: "#584880" };
        shadedEllipse(b, 8, 18, 8, 10, wg); shadedEllipse(b, 32, 18, 8, 10, wg);
        shadedEllipse(b, 10, 28, 6, 6, wg); shadedEllipse(b, 30, 28, 6, 6, wg);
        b.circle(8, 16, 2, pu.shade); b.circle(32, 16, 2, pu.shade);
        shadedEllipse(b, 20, 22, 5, 9, pu);
        shadedEllipse(b, 20, 12, 5, 5, pu);
        b.line(17, 8, 13, 3, pu.light); b.line(23, 8, 27, 3, pu.light);
        if (!back) {
          b.ellipse(17, 12, 2, 3, "#f04060"); b.ellipse(23, 12, 2, 3, "#f04060");
        }
        break;
      }
      case "pidgeot": {
        const br = { high: "#e0b070", light: "#c89050", base: "#a87038", shade: "#805028", dark: "#583418" };
        const cr = { high: "#fff4d8", light: "#f0e0b0", base: "#dcc890", shade: "#b0a068", dark: "#807040" };
        const rd = { high: "#ff9080", light: "#e85848", base: "#c83830", shade: "#982020", dark: "#681414" };
        const yl = { high: "#fff080", light: "#f0d040", base: "#d0b020", shade: "#a08010", dark: "#705808" };
        shadedEllipse(b, 7, 22, 7, 10, br); shadedEllipse(b, 33, 22, 7, 10, br);
        shadedEllipse(b, 20, 24, 8, 9, br);
        shadedEllipse(b, 20, 26, 5, 6, cr);
        shadedEllipse(b, 20, 12, 6, 6, br);
        // crest
        b.line(18, 7, 14, 1, rd.base); b.line(20, 6, 20, 0, yl.base); b.line(22, 7, 26, 1, rd.base);
        if (!back) {
          b.rect(16, 11, 2, 2, "#141622"); b.px(16, 11, "#ffffff");
          b.rect(22, 11, 2, 2, "#141622"); b.px(22, 11, "#ffffff");
          b.line(18, 15, 22, 16, "#e0a020");
        }
        break;
      }
      case "charizard": {
        drawDetailedCharizard(b, back, 0);
        break;
      }
      case "blastoise": {
        const bl = { high: "#90c0f0", light: "#6098d8", base: "#4078b8", shade: "#2c5890", dark: "#1c3c68" };
        const sh = { high: "#c89060", light: "#a87040", base: "#885830", shade: "#644020", dark: "#402814" };
        const cr = { high: "#f8f0d0", light: "#e8dcb0", base: "#d0c090", shade: "#a89868", dark: "#786840" };
        shadedEllipse(b, 20, 24, 12, 10, sh);
        b.rect(8, 12, 4, 10, "#b0b8c8"); b.rect(28, 12, 4, 10, "#b0b8c8");
        b.rect(9, 11, 2, 2, "#e8eef8"); b.rect(29, 11, 2, 2, "#e8eef8");
        shadedEllipse(b, 20, 26, 8, 7, cr);
        b.rect(12, 32, 5, 5, bl.shade); b.rect(23, 32, 5, 5, bl.shade);
        shadedEllipse(b, 20, 12, 7, 6, bl);
        if (!back) {
          b.rect(16, 11, 2, 2, "#e03030"); b.rect(22, 11, 2, 2, "#e03030");
          b.line(17, 15, 23, 15, bl.dark);
        }
        break;
      }
      case "venusaur": {
        const gr = { high: "#80d0c0", light: "#58b0a0", base: "#3c9080", shade: "#286858", dark: "#184838" };
        const fl = { high: "#ffb0c8", light: "#f080a8", base: "#d05888", shade: "#a03868", dark: "#702048" };
        const lf = { high: "#90e070", light: "#60c048", base: "#409830", shade: "#287020", dark: "#184c14" };
        shadedEllipse(b, 20, 18, 14, 8, fl);
        shadedEllipse(b, 20, 16, 8, 5, { high: "#ffe080", light: "#f0c040", base: "#d0a020", shade: "#a07810", dark: "#705008" });
        shadedEllipse(b, 8, 24, 6, 4, lf); shadedEllipse(b, 32, 24, 6, 4, lf);
        shadedEllipse(b, 20, 28, 12, 7, gr);
        b.rect(10, 32, 5, 5, gr.shade); b.rect(25, 32, 5, 5, gr.shade);
        shadedEllipse(b, 20, 22, 7, 5, gr);
        if (!back) {
          b.rect(16, 21, 2, 2, "#e03030"); b.rect(22, 21, 2, 2, "#e03030");
          b.line(17, 25, 23, 25, gr.dark);
        }
        break;
      }
      case "ninetales": {
        const yl = { high: "#fff4c0", light: "#f0e090", base: "#e0c868", shade: "#b8a040", dark: "#887020" };
        for (let i = 0; i < 5; i++) shadedEllipse(b, 28 + (i % 3) * 2, 16 + i * 3, 4, 7, yl);
        shadedEllipse(b, 18, 26, 8, 7, yl);
        b.rect(12, 31, 3, 6, yl.shade); b.rect(20, 31, 3, 6, yl.shade);
        shadedEllipse(b, 16, 14, 6, 5, yl);
        b.line(12, 10, 10, 4, yl.base); b.line(20, 10, 22, 4, yl.base);
        if (!back) {
          b.rect(13, 13, 2, 2, "#c03030"); b.rect(18, 13, 2, 2, "#c03030");
        }
        break;
      }
      case "wigglytuff": {
        const pk = { high: "#ffd0e0", light: "#f8b0c8", base: "#e890b0", shade: "#c06890", dark: "#904868" };
        shadedEllipse(b, 20, 22, 12, 13, pk);
        shadedEllipse(b, 8, 24, 4, 5, pk); shadedEllipse(b, 32, 24, 4, 5, pk);
        b.ellipse(14, 35, 4, 2, pk.shade); b.ellipse(26, 35, 4, 2, pk.shade);
        b.line(14, 10, 10, 2, pk.base); b.line(26, 10, 30, 2, pk.base);
        shadedEllipse(b, 20, 24, 6, 6, { high: "#ffffff", light: "#f4f4f8", base: "#e4e4ee", shade: "#c0c0d0", dark: "#9090a8" });
        if (!back) {
          b.ellipse(15, 18, 3, 4, "#40a0e0"); b.ellipse(25, 18, 3, 4, "#40a0e0");
          b.px(15, 17, "#ffffff"); b.px(25, 17, "#ffffff");
          b.line(18, 24, 22, 24, pk.dark);
        }
        break;
      }
      case "seaking": {
        const or = { high: "#ffb070", light: "#f08848", base: "#d86830", shade: "#a84820", dark: "#783014" };
        const wh = { high: "#ffffff", light: "#f0f0f4", base: "#dcdce4", shade: "#b0b0bc", dark: "#80808c" };
        shadedEllipse(b, 32, 22, 6, 8, or);
        shadedEllipse(b, 18, 22, 12, 9, or);
        shadedEllipse(b, 16, 24, 7, 5, wh);
        b.line(16, 14, 18, 6, or.light);
        if (!back) {
          b.circle(10, 20, 2, "#141622"); b.px(10, 19, "#ffffff");
          b.line(8, 25, 14, 25, or.dark);
        }
        break;
      }
      case "seadra": {
        const bl = { high: "#90c8f0", light: "#60a0d8", base: "#4080b8", shade: "#2c6090", dark: "#1c4068" };
        const cr = { high: "#f8f0d0", light: "#e8dcb0", base: "#d0c090", shade: "#a89868", dark: "#786840" };
        shadedEllipse(b, 22, 24, 7, 10, bl);
        shadedEllipse(b, 22, 26, 4, 6, cr);
        shadedEllipse(b, 16, 12, 6, 5, bl);
        b.line(12, 12, 4, 10, bl.light);
        for (const y of [16, 20, 24, 28]) b.line(28, y, 33, y - 1, bl.light);
        shadedEllipse(b, 24, 34, 5, 3, bl);
        if (!back) {
          b.rect(14, 11, 2, 2, "#141622"); b.px(14, 11, "#ffffff");
        }
        break;
      }
      case "kingler": {
        const rd = { high: "#ff9070", light: "#f06040", base: "#d04028", shade: "#a02818", dark: "#701810" };
        const cr = { high: "#fff0d0", light: "#f0dcb0", base: "#dcc490", shade: "#b09c68", dark: "#807040" };
        shadedEllipse(b, 22, 24, 10, 7, rd);
        shadedEllipse(b, 22, 26, 6, 4, cr);
        shadedEllipse(b, 8, 16, 7, 8, rd);
        b.line(6, 10, 4, 4, rd.light); b.line(10, 10, 12, 4, rd.light);
        shadedEllipse(b, 34, 22, 4, 4, rd);
        for (const x of [16, 20, 26, 30]) b.line(x, 30, x - 1, 36, rd.shade);
        if (!back) {
          b.rect(18, 20, 2, 3, "#141622"); b.rect(25, 20, 2, 3, "#141622");
        }
        break;
      }
      case "dewgong": {
        const wh = { high: "#ffffff", light: "#f2f6fa", base: "#dce6f0", shade: "#b0c0d0", dark: "#8090a4" };
        shadedEllipse(b, 22, 26, 12, 8, wh);
        shadedEllipse(b, 32, 30, 6, 3, wh);
        shadedEllipse(b, 14, 14, 6, 6, wh);
        b.line(14, 10, 14, 2, "#e8eef4");
        shadedEllipse(b, 10, 28, 5, 3, wh);
        if (!back) {
          b.rect(11, 13, 2, 2, "#141622"); b.px(11, 13, "#ffffff");
          b.line(8, 17, 12, 17, wh.dark);
        }
        break;
      }
      case "cloyster": {
        const pu = { high: "#d0b0e8", light: "#a880d0", base: "#8860b0", shade: "#604088", dark: "#402860" };
        const sp = { high: "#f0e8ff", light: "#d8d0f0", base: "#b8b0d8", shade: "#8880b0", dark: "#585080" };
        for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; b.line(20, 20, Math.round(20 + Math.cos(a) * 16), Math.round(20 + Math.sin(a) * 16), sp.base); }
        shadedEllipse(b, 20, 20, 11, 11, pu);
        if (!back) {
          b.ellipse(20, 22, 6, 4, "#141622");
          b.circle(20, 22, 2, "#f0f0f8");
        }
        break;
      }
      case "jynx": {
        const rd = { high: "#ff8090", light: "#e84860", base: "#c83048", shade: "#982038", dark: "#681428" };
        const yl = { high: "#fff4a0", light: "#f0e060", base: "#d8c030", shade: "#a89020", dark: "#786810" };
        const pu = { high: "#c0a0e0", light: "#9870c8", base: "#7850a8", shade: "#583880", dark: "#382058" };
        shadedEllipse(b, 20, 26, 9, 10, rd);
        shadedEllipse(b, 20, 12, 8, 7, pu);
        shadedEllipse(b, 20, 8, 10, 5, yl);
        b.line(12, 8, 8, 16, yl.base); b.line(28, 8, 32, 16, yl.base);
        shadedEllipse(b, 8, 22, 3, 4, pu); shadedEllipse(b, 32, 22, 3, 4, pu);
        if (!back) {
          b.ellipse(16, 12, 2, 2, "#f0e060"); b.ellipse(24, 12, 2, 2, "#f0e060");
          b.ellipse(20, 16, 3, 2, "#f07090");
        }
        break;
      }

      case "snorlax": {
        // 80x80 High-Quality Snorlax (Front & Back)
        const tl = { high: "#7aa8cc", light: "#5282a8", base: "#345978", shade: "#223b52", dark: "#162638" };
        const cr = { high: "#fffaf0", light: "#f7ebd0", base: "#e6d2a8", shade: "#bfa678", dark: "#8c744c" };
        // Massive seated body
        shadedEllipse(b, 40, 50, 28, 22, tl);
        // Cream belly (front) or broad shaded back
        if (!back) {
          shadedEllipse(b, 40, 52, 20, 16, cr);
          b.ellipse(35, 46, 8, 5, cr.high);
        } else {
          shadedEllipse(b, 40, 48, 22, 16, { high: tl.light, light: tl.base, base: tl.shade, shade: tl.dark, dark: tl.dark });
        }
        // Arms
        shadedEllipse(b, 14, 48, 9, 12, tl);
        shadedEllipse(b, 66, 48, 9, 12, tl);
        // Claws on hands
        if (!back) {
          for (const [cx, cy] of [[11,57],[14,59],[17,58],[63,58],[66,59],[69,57]]) {
            b.rect(cx, cy, 2, 3, "#ffffff"); b.px(cx, cy + 2, "#c2c9d6");
          }
        }
        // Head + pointed ears
        shadedEllipse(b, 40, 24, 15, 12, tl);
        // Left & right ears
        for (let i = 0; i < 9; i++) {
          b.rect(25 + Math.floor(i * 0.5), 16 - i, 7 - Math.floor(i * 0.6), 2, tl.base);
          b.rect(48 + Math.floor(i * 0.1), 16 - i, 7 - Math.floor(i * 0.6), 2, tl.shade);
        }
        b.px(27, 11, tl.high); b.px(52, 11, tl.light);
        if (!back) {
          // Cream face mask with widow's peak
          shadedEllipse(b, 40, 26, 11, 8, cr);
          b.rect(38, 17, 4, 4, tl.base); b.px(39, 21, tl.base); b.px(40, 21, tl.base);
          // Peaceful closed eyes
          b.rect(31, 24, 6, 2, "#141622"); b.rect(43, 24, 6, 2, "#141622");
          // Wide content mouth with two tiny fangs
          b.rect(34, 30, 12, 2, "#8c504c");
          b.rect(35, 29, 2, 2, "#ffffff"); b.rect(43, 29, 2, 2, "#ffffff");
        }
        // Big cream feet with brown pads & claws
        shadedEllipse(b, 20, 66, 11, 8, cr);
        shadedEllipse(b, 60, 66, 11, 8, cr);
        if (!back) {
          b.ellipse(20, 68, 6, 4, "#9c7048"); b.ellipse(60, 68, 6, 4, "#9c7048");
          for (const [fx, fy] of [[13,59],[18,57],[23,58],[57,58],[62,57],[67,59]]) {
            b.rect(fx, fy, 3, 4, "#ffffff"); b.px(fx + 1, fy, "#e8edf5");
          }
        }
        break;
      }
      case "weezing": {
        const pu = { high: "#e8b8f8", light: "#c484e6", base: "#9858c0", shade: "#6e3894", dark: "#482066" };
        const sm = { high: "#fff8c4", light: "#f0e284", base: "#d6c45c", shade: "#a89638", dark: "#756620" };
        // Toxic gas puffs
        shadedEllipse(b, 14, 20, 7, 5, sm); shadedEllipse(b, 64, 54, 7, 5, sm);
        // Connecting tube
        b.rect(34, 36, 18, 8, pu.shade); b.rect(34, 37, 18, 3, pu.base);
        // Large left head & smaller right head
        shadedEllipse(b, 28, 44, 20, 20, pu);
        shadedEllipse(b, 56, 32, 14, 14, pu);
        // Craters / vents
        for (const [vx, vy] of [[14,34],[26,24],[16,56],[52,18],[68,32]]) {
          b.circle(vx, vy, 4, pu.base); b.circle(vx, vy, 2, "#381c4d");
        }
        if (!back) {
          // Skull & crossbones emblem on big head
          b.ellipse(28, 55, 5, 3, "#f2e6a8");
          b.line(21, 58, 35, 62, "#f2e6a8"); b.line(21, 62, 35, 58, "#f2e6a8");
          // Fierce eyes & grimacing fangs
          b.rect(18, 38, 6, 4, "#ffffff"); b.rect(20, 39, 3, 3, "#141622");
          b.rect(32, 38, 6, 4, "#ffffff"); b.rect(33, 39, 3, 3, "#141622");
          b.rect(20, 46, 16, 4, "#4a1c38"); b.rect(22, 46, 3, 3, "#ffffff"); b.rect(31, 46, 3, 3, "#ffffff");
          // Right head eyes
          b.rect(49, 28, 5, 3, "#ffffff"); b.rect(50, 29, 2, 2, "#141622");
          b.rect(58, 28, 5, 3, "#ffffff"); b.rect(59, 29, 2, 2, "#141622");
          b.rect(51, 35, 10, 3, "#4a1c38"); b.rect(52, 35, 2, 2, "#ffffff"); b.rect(58, 35, 2, 2, "#ffffff");
        }
        break;
      }
      case "scyther": {
        const gn = { high: "#c8f590", light: "#8fd45a", base: "#62ab38", shade: "#3f7a22", dark: "#244d12" };
        const cr = { high: "#ffffff", light: "#f4f2dc", base: "#ded9b4", shade: "#b5ae84", dark: "#807a58" };
        // Translucent folded wings
        shadedEllipse(b, 22, 34, 14, 7, cr); shadedEllipse(b, 58, 34, 14, 7, cr);
        // Segmented mantis abdomen & thorax
        shadedEllipse(b, 40, 56, 12, 14, gn);
        shadedEllipse(b, 40, 38, 10, 11, gn);
        if (!back) { shadedEllipse(b, 40, 42, 6, 8, cr); }
        // Fierce crested head
        shadedEllipse(b, 40, 20, 10, 9, gn);
        b.line(34, 14, 30, 6, gn.light); b.line(40, 12, 40, 4, gn.high); b.line(46, 14, 50, 6, gn.light);
        // Razor scythes!
        for (let i = 0; i < 20; i++) {
          b.rect(28 - i, 34 - Math.floor(i * 0.7), 4, 6, cr.light);
          b.rect(50 + i, 34 - Math.floor(i * 0.7), 4, 6, cr.base);
        }
        // Legs
        b.rect(30, 64, 6, 12, gn.shade); b.rect(44, 64, 6, 12, gn.shade);
        if (!back) {
          b.rect(33, 18, 5, 4, "#fff275"); b.rect(35, 19, 2, 2, "#141622");
          b.rect(42, 18, 5, 4, "#fff275"); b.rect(43, 19, 2, 2, "#141622");
        }
        break;
      }
      case "lapras": {
        const bl = { high: "#9ee0ff", light: "#5cb8f0", base: "#388fd4", shade: "#2464a3", dark: "#16406e" };
        const cr = { high: "#fffce8", light: "#f5ecc4", base: "#dfd09b", shade: "#b8a66e", dark: "#857446" };
        const sh = { high: "#d4dce8", light: "#a6b2c7", base: "#7d8aa3", shade: "#58647a", dark: "#384052" };
        // Flippers
        shadedEllipse(b, 20, 62, 12, 6, bl); shadedEllipse(b, 60, 62, 12, 6, bl);
        // Body + bumpy armored shell
        shadedEllipse(b, 44, 52, 22, 14, bl);
        shadedEllipse(b, 48, 44, 18, 13, sh);
        for (const [sx, sy] of [[42,34],[52,32],[58,40],[46,42]]) shadedEllipse(b, sx, sy, 4, 4, sh);
        // Long graceful neck & head
        shadedEllipse(b, 24, 34, 8, 18, bl);
        if (!back) shadedEllipse(b, 22, 38, 5, 14, cr);
        shadedEllipse(b, 22, 16, 10, 8, bl);
        // Horn & curled ears
        b.rect(20, 6, 4, 6, cr.light); b.px(21, 5, "#ffffff");
        shadedEllipse(b, 31, 16, 4, 5, bl);
        if (!back) {
          b.rect(16, 14, 4, 4, "#141622"); b.px(16, 14, "#ffffff");
          b.line(13, 20, 21, 20, bl.dark);
        }
        break;
      }
      case "alakazam": {
        drawDetailedAlakazam(b, back, 0);
        break;
      }
      case "rhydon": {
        const gy = { high: "#dce0eb", light: "#b5bcc9", base: "#8e95a6", shade: "#646b7a", dark: "#404552" };
        const cr = { high: "#fff6e0", light: "#ebdbb8", base: "#ccb78e", shade: "#9e8b64", dark: "#6e5f40" };
        // Heavy armored tail
        shadedEllipse(b, 64, 58, 12, 8, gy);
        // Massive armored body + ribbed belly
        shadedEllipse(b, 40, 48, 20, 20, gy);
        if (!back) {
          shadedEllipse(b, 40, 52, 13, 13, cr);
          for (const y of [45, 51, 57]) b.line(29, y, 51, y, cr.shade);
        }
        // Thick legs & arms
        shadedEllipse(b, 26, 68, 8, 8, gy); shadedEllipse(b, 54, 68, 8, 8, gy);
        shadedEllipse(b, 18, 44, 7, 8, gy); shadedEllipse(b, 62, 44, 7, 8, gy);
        // Armored head + iconic drill horn!
        shadedEllipse(b, 40, 22, 14, 12, gy);
        for (let i = 0; i < 14; i++) {
          b.rect(37 + Math.floor(i * 0.2), 14 - i, Math.max(2, 7 - Math.floor(i * 0.45)), 2, i % 3 === 0 ? cr.high : cr.base);
        }
        if (!back) {
          b.rect(31, 20, 5, 4, "#ffffff"); b.rect(33, 21, 3, 3, "#c93842");
          b.rect(44, 20, 5, 4, "#ffffff"); b.rect(44, 21, 3, 3, "#c93842");
          b.rect(32, 29, 16, 3, gy.dark);
        }
        break;
      }
      case "dratini": {
        const bl = { high: "#c2e2ff", light: "#82b8f5", base: "#4d8ee0", shade: "#2f64ad", dark: "#1b4075" };
        const wh = { high: "#ffffff", light: "#f0f4fa", base: "#d6dfed", shade: "#a8b5cc", dark: "#76849e" };
        // Coiled serpentine body
        shadedEllipse(b, 44, 62, 22, 10, bl);
        shadedEllipse(b, 34, 50, 16, 10, bl);
        if (!back) shadedEllipse(b, 42, 65, 16, 5, wh);
        // Upright neck & rounded dragon head
        shadedEllipse(b, 36, 34, 9, 14, bl);
        if (!back) shadedEllipse(b, 36, 36, 5, 12, wh);
        shadedEllipse(b, 38, 20, 12, 11, bl);
        // White wing-ears & pearl nose
        shadedEllipse(b, 23, 18, 6, 4, wh); shadedEllipse(b, 53, 18, 6, 4, wh);
        if (!back) {
          shadedEllipse(b, 38, 24, 5, 4, wh);
          b.ellipse(32, 19, 3, 4, "#141622"); b.px(31, 17, "#ffffff");
          b.ellipse(44, 19, 3, 4, "#141622"); b.px(43, 17, "#ffffff");
        }
        break;
      }
      case "porygon": {
        const pk = { high: "#ffbfd4", light: "#f28cb0", base: "#d95f8a", shade: "#a63d64", dark: "#6e2240" };
        const bl = { high: "#9ee2ff", light: "#64bff2", base: "#3894d4", shade: "#2167a3", dark: "#124270" };
        // Crisp faceted polygonal body
        b.rect(24, 34, 32, 22, pk.base);
        b.rect(24, 34, 16, 11, pk.light);
        b.rect(40, 45, 16, 11, pk.shade);
        b.rect(28, 38, 24, 14, bl.base);
        b.rect(28, 38, 12, 7, bl.light);
        // Polygonal head & beak
        b.rect(26, 12, 26, 20, pk.light);
        b.rect(38, 12, 14, 20, pk.base);
        b.rect(14, 18, 14, 10, bl.light);
        b.rect(14, 24, 14, 4, bl.shade);
        // Tail & feet
        b.rect(54, 44, 16, 8, bl.base); b.rect(54, 44, 16, 3, bl.high);
        b.rect(26, 56, 10, 14, bl.shade); b.rect(44, 56, 10, 14, bl.shade);
        if (!back) {
          b.rect(30, 17, 6, 5, "#ffffff"); b.rect(31, 18, 3, 3, "#141622");
        }
        break;
      }
      case "exeggutor": {
        const tr = { high: "#ebd098", light: "#cfb072", base: "#ad8c4e", shade: "#826430", dark: "#57401a" };
        const hd = { high: "#fff6b0", light: "#f5de6c", base: "#dbc03d", shade: "#ad921f", dark: "#78620c" };
        const lf = { high: "#9ef078", light: "#64cc4c", base: "#3fa332", shade: "#267520", dark: "#164c14" };
        // Thick palm trunk & stubby legs
        b.rect(32, 34, 16, 34, tr.base); b.rect(32, 34, 6, 34, tr.light); b.rect(44, 34, 4, 34, tr.shade);
        for (const y of [42, 50, 58]) b.line(32, y, 48, y, tr.dark);
        shadedEllipse(b, 26, 68, 10, 6, tr); shadedEllipse(b, 54, 68, 10, 6, tr);
        // Lush palm fronds on top
        shadedEllipse(b, 40, 10, 22, 6, lf);
        shadedEllipse(b, 20, 14, 12, 5, lf); shadedEllipse(b, 60, 14, 12, 5, lf);
        // Three expressive coconut heads!
        shadedEllipse(b, 22, 28, 11, 11, hd);
        shadedEllipse(b, 58, 28, 11, 11, hd);
        shadedEllipse(b, 40, 24, 12, 12, hd);
        if (!back) {
          for (const [hx, hy] of [[22,28],[40,24],[58,28]]) {
            b.rect(hx - 5, hy - 2, 4, 3, "#ffffff"); b.px(hx - 4, hy - 1, "#141622");
            b.rect(hx + 1, hy - 2, 4, 3, "#ffffff"); b.px(hx + 2, hy - 1, "#141622");
            b.rect(hx - 4, hy + 4, 8, 3, "#c93842");
          }
        }
        break;
      }


      case "articuno": {
        const bl = { high: "#b8ebff", light: "#6ec8f5", base: "#3a94d9", shade: "#2260a3", dark: "#133a6b" };
        const ic = { high: "#ffffff", light: "#e3f6ff", base: "#b5e0f7", shade: "#82b8d9", dark: "#5282a8" };
        // Sweeping ice-ribbon tail!
        for (let i = 0; i < 24; i++) {
          const tx = 44 + Math.floor(i * 1.1), ty = 52 + Math.floor(Math.sin(i * 0.25) * 6);
          b.rect(tx, ty, 5, 5, i < 12 ? bl.base : bl.light);
        }
        // Majestic wide ice-blue wings!
        for (let i = 0; i < 24; i++) {
          b.rect(28 - i, 34 - Math.floor(i * 0.65), 6, 12 - Math.floor(i * 0.25), i % 3 === 0 ? ic.light : bl.light);
          b.rect(48 + i, 34 - Math.floor(i * 0.65), 6, 12 - Math.floor(i * 0.25), i % 3 === 0 ? ic.base : bl.base);
        }
        // Regal avian body & icy chest crest
        shadedEllipse(b, 40, 46, 12, 16, bl);
        if (!back) shadedEllipse(b, 40, 48, 8, 10, ic);
        // Head + 3-feathered ice crown!
        shadedEllipse(b, 40, 22, 9, 8, bl);
        b.rect(34, 8, 3, 10, bl.high); b.rect(39, 5, 3, 12, ic.high); b.rect(44, 8, 3, 10, bl.light);
        if (!back) {
          b.rect(33, 21, 4, 3, "#c93842"); b.px(34, 21, "#ffffff");
          b.rect(43, 21, 4, 3, "#c93842"); b.px(44, 21, "#ffffff");
          b.rect(38, 24, 4, 5, "#9ea8b8"); // beak
        }
        // Talons
        b.rect(33, 62, 4, 8, "#8c96a8"); b.rect(43, 62, 4, 8, "#8c96a8");
        break;
      }
      case "zapdos": {
        const yl = { high: "#fff8a6", light: "#ffe44d", base: "#e6b81e", shade: "#b5850c", dark: "#785305" };
        const dk = { high: "#52586b", light: "#363b4a", base: "#222633", shade: "#161922", dark: "#0d0f17" };
        // Jagged lightning wings!
        for (let i = 0; i < 26; i++) {
          const j = (i % 6 < 3) ? -3 : 3;
          b.rect(30 - i, 30 - Math.floor(i * 0.5) + j, 5, 11, i % 4 === 0 ? dk.base : yl.light);
          b.rect(46 + i, 30 - Math.floor(i * 0.5) + j, 5, 11, i % 4 === 0 ? dk.base : yl.base);
        }
        // Spiky tail feathers
        for (let i = 0; i < 5; i++) b.line(40, 56, 26 + i * 7, 72, i % 2 ? dk.base : yl.base);
        // Body & spiky crest head
        shadedEllipse(b, 40, 44, 13, 14, yl);
        shadedEllipse(b, 40, 24, 10, 9, yl);
        for (let i = 0; i < 5; i++) b.line(40, 18, 26 + i * 7, 6 + (i % 2) * 4, yl.high);
        if (!back) {
          b.rect(32, 22, 5, 3, "#141622"); b.px(33, 22, "#ffffff");
          b.rect(43, 22, 5, 3, "#141622"); b.px(44, 22, "#ffffff");
          b.line(40, 26, 40, 36, "#d97a2b"); b.rect(38, 26, 4, 5, "#f09638"); // long sharp beak
        }
        b.rect(33, 58, 4, 9, "#d97a2b"); b.rect(43, 58, 4, 9, "#d97a2b");
        break;
      }
      case "moltres": {
        const fl = { high: "#fff6a6", light: "#ffcc38", base: "#f28524", shade: "#c93b1c", dark: "#7d1c0d" };
        const yl = { high: "#fff0b8", light: "#f2cc6b", base: "#d9a43b", shade: "#a8741e", dark: "#6e460d" };
        // Blazing flame wings & tail!
        for (let i = 0; i < 24; i++) {
          const w = Math.sin(i * 0.4) * 4;
          b.rect(28 - i, 32 - Math.floor(i * 0.6) + w, 6, 12, i % 3 === 0 ? fl.high : i % 2 === 0 ? fl.base : fl.shade);
          b.rect(48 + i, 32 - Math.floor(i * 0.6) + w, 6, 12, i % 3 === 0 ? fl.light : i % 2 === 0 ? fl.base : fl.shade);
        }
        shadedEllipse(b, 56, 62, 14, 7, fl);
        // Golden phoenix body & flaming head crest
        shadedEllipse(b, 40, 46, 12, 15, yl);
        shadedEllipse(b, 40, 22, 9, 8, yl);
        shadedEllipse(b, 40, 10, 10, 7, fl);
        if (!back) {
          b.rect(34, 21, 4, 3, "#141622"); b.px(35, 21, "#ffffff");
          b.rect(42, 21, 4, 3, "#141622"); b.px(43, 21, "#ffffff");
          b.rect(38, 25, 4, 6, "#e84a2b");
        }
        b.rect(33, 61, 4, 9, "#d94a2b"); b.rect(43, 61, 4, 9, "#d94a2b");
        break;
      }
      case "mewtwo": {
        const lv = { high: "#f4f2fa", light: "#ddd8eb", base: "#bfb8d4", shade: "#928aa8", dark: "#625b78" };
        const pu = { high: "#c78ef2", light: "#9e5cd4", base: "#7a3ab0", shade: "#552280", dark: "#361254" };
        // Long sweeping purple psychic tail!
        for (let i = 0; i < 24; i++) {
          const tx = 44 + Math.floor(Math.sin(i * 0.2) * 18);
          const ty = 58 - Math.floor(i * 0.9);
          b.circle(tx, ty, 4, i < 12 ? pu.base : pu.light);
        }
        // Sculpted legs & thighs
        shadedEllipse(b, 28, 56, 8, 12, lv); shadedEllipse(b, 52, 56, 8, 12, lv);
        b.rect(25, 66, 6, 9, lv.shade); b.rect(49, 66, 6, 9, lv.shade);
        // Lean torso + purple belly
        shadedEllipse(b, 40, 44, 11, 14, lv);
        shadedEllipse(b, 40, 50, 9, 9, pu);
        // Arms with 3-fingered psychic hands
        b.line(29, 36, 16, 46, lv.light); b.circle(15, 47, 4, lv.high);
        b.line(51, 36, 64, 46, lv.base); b.circle(65, 47, 4, lv.base);
        // Iconic feline psychic head + neck tube
        b.line(44, 24, 52, 34, lv.shade);
        shadedEllipse(b, 40, 20, 10, 10, lv);
        b.rect(31, 8, 4, 8, lv.light); b.rect(45, 8, 4, 8, lv.base);
        if (!back) {
          b.rect(33, 18, 5, 3, "#ffffff"); b.rect(35, 19, 3, 2, "#7a3ab0");
          b.rect(42, 18, 5, 3, "#ffffff"); b.rect(42, 19, 3, 2, "#7a3ab0");
          b.line(36, 25, 44, 25, lv.dark);
        }
        break;
      }
      case "dragonite": {
        const or = { high: "#ffe09e", light: "#f5b856", base: "#d98e2b", shade: "#a86416", dark: "#6e3d0a" };
        const cr = { high: "#fffce8", light: "#f5ebc4", base: "#dfd09e", shade: "#b5a472", dark: "#807046" };
        const tl = { high: "#62b5a8", light: "#3d8f82", base: "#266b60", shade: "#184a42", dark: "#0e2e29" };
        // Teal-lined dragon wings
        shadedEllipse(b, 18, 30, 14, 10, tl); shadedEllipse(b, 62, 30, 14, 10, tl);
        // Thick tail
        shadedEllipse(b, 60, 62, 14, 8, or);
        // Friendly round dragon body + ribbed cream belly
        shadedEllipse(b, 38, 50, 18, 18, or);
        if (!back) {
          shadedEllipse(b, 38, 52, 12, 13, cr);
          for (const y of [45, 51, 57]) b.line(28, y, 48, y, cr.shade);
        }
        // Arms & legs
        shadedEllipse(b, 20, 44, 6, 7, or); shadedEllipse(b, 56, 44, 6, 7, or);
        shadedEllipse(b, 26, 68, 7, 7, or); shadedEllipse(b, 50, 68, 7, 7, or);
        // Head + curved antennae + small horn
        shadedEllipse(b, 38, 22, 12, 11, or);
        b.line(31, 13, 24, 4, or.high); b.line(45, 13, 52, 4, or.light);
        b.rect(37, 8, 3, 6, cr.high);
        if (!back) {
          b.ellipse(32, 20, 3, 4, "#ffffff"); b.px(32, 20, "#141622");
          b.ellipse(44, 20, 3, 4, "#ffffff"); b.px(44, 20, "#141622");
          b.line(33, 27, 43, 27, or.dark);
        }
        break;
      }
      case "dragonair": {
        const bl = { high: "#b8e0ff", light: "#70b4f5", base: "#3d85d6", shade: "#255ca3", dark: "#163a6e" };
        const wh = { high: "#ffffff", light: "#f0f6ff", base: "#d4e0f0", shade: "#a3b5cc", dark: "#70829e" };
        shadedEllipse(b, 46, 62, 22, 10, bl);
        shadedEllipse(b, 34, 48, 16, 10, bl);
        shadedEllipse(b, 38, 32, 8, 16, bl);
        shadedEllipse(b, 38, 18, 10, 9, bl);
        shadedEllipse(b, 24, 16, 6, 4, wh); shadedEllipse(b, 52, 16, 6, 4, wh);
        b.circle(38, 30, 4, "#4aa8ff"); b.px(37, 29, "#ffffff");
        b.circle(64, 62, 4, "#4aa8ff");
        if (!back) {
          b.rect(33, 17, 3, 3, "#141622"); b.rect(42, 17, 3, 3, "#141622");
        }
        break;
      }
      case "arcanine": {
        const or = { high: "#ffc478", light: "#f59238", base: "#d96a1c", shade: "#a6480e", dark: "#6e2c06" };
        const cr = { high: "#ffffff", light: "#fff4d6", base: "#ebd8a6", shade: "#bfa872", dark: "#877246" };
        // Fluffy cream tail & mane
        shadedEllipse(b, 64, 38, 12, 14, cr);
        // Tiger-striped body
        shadedEllipse(b, 42, 48, 20, 14, or);
        for (const x of [36, 44, 52]) b.rect(x, 38, 3, 12, "#242836");
        // Muscular legs
        b.rect(24, 56, 7, 16, or.base); b.rect(36, 58, 7, 14, or.shade);
        b.rect(50, 56, 7, 16, or.base); b.rect(58, 58, 7, 14, or.shade);
        // Majestic cream mane & fierce head
        shadedEllipse(b, 28, 34, 15, 14, cr);
        shadedEllipse(b, 26, 24, 11, 10, or);
        shadedEllipse(b, 26, 15, 10, 6, cr);
        if (!back) {
          b.rect(20, 22, 4, 3, "#141622"); b.px(21, 22, "#ffffff");
          b.rect(29, 22, 4, 3, "#141622"); b.px(30, 22, "#ffffff");
          b.rect(23, 27, 6, 3, "#141622");
        }
        break;
      }
      case "rapidash": {
        const cr = { high: "#ffffff", light: "#fff6dc", base: "#ebd9ad", shade: "#bfa878", dark: "#87734c" };
        const fl = { high: "#fff6a6", light: "#ffcc38", base: "#f27424", shade: "#c9321c", dark: "#7d180c" };
        // Blazing flame mane & tail!
        shadedEllipse(b, 62, 44, 14, 12, fl);
        shadedEllipse(b, 38, 22, 14, 12, fl);
        // Sleek horse body & long legs
        shadedEllipse(b, 42, 46, 18, 11, cr);
        b.rect(26, 54, 5, 18, cr.base); b.rect(35, 56, 5, 16, cr.shade);
        b.rect(48, 54, 5, 18, cr.base); b.rect(56, 56, 5, 16, cr.shade);
        // Neck, head & unicorn horn!
        shadedEllipse(b, 26, 30, 8, 14, cr);
        shadedEllipse(b, 22, 18, 9, 7, cr);
        b.line(20, 12, 14, 2, "#e8edf5"); b.line(21, 12, 15, 3, "#ffffff");
        if (!back) {
          b.rect(17, 17, 3, 3, "#c93842"); b.px(17, 17, "#ffffff");
        }
        break;
      }
      case "magmar": {
        const rd = { high: "#ff9e78", light: "#f25b38", base: "#d4321c", shade: "#9e1c10", dark: "#660e08" };
        const yl = { high: "#fff69e", light: "#ffe047", base: "#e6b41e", shade: "#b5820c", dark: "#754f05" };
        shadedEllipse(b, 60, 56, 12, 8, rd);
        shadedEllipse(b, 40, 48, 18, 18, rd);
        if (!back) shadedEllipse(b, 40, 50, 12, 12, yl);
        shadedEllipse(b, 20, 44, 7, 8, rd); shadedEllipse(b, 60, 44, 7, 8, rd);
        shadedEllipse(b, 28, 68, 7, 7, rd); shadedEllipse(b, 52, 68, 7, 7, rd);
        shadedEllipse(b, 40, 22, 12, 11, rd);
        shadedEllipse(b, 35, 10, 6, 6, rd); shadedEllipse(b, 45, 10, 6, 6, rd);
        if (!back) {
          b.rect(34, 26, 12, 5, yl.light); // duck-like flame bill
          b.rect(33, 20, 4, 3, "#141622"); b.rect(43, 20, 4, 3, "#141622");
        }
        break;
      }
      case "aerodactyl": {
        const gy = { high: "#d4cee6", light: "#ada6c7", base: "#877fa3", shade: "#5e5778", dark: "#3a354d" };
        const pu = { high: "#b884e6", light: "#8f59c4", base: "#6b389e", shade: "#4a2273", dark: "#2e124a" };
        // Huge bat-like prehistoric wings
        for (let i = 0; i < 26; i++) {
          b.rect(30 - i, 32 - Math.floor(i * 0.5), 5, 14, i % 3 === 0 ? gy.light : pu.base);
          b.rect(46 + i, 32 - Math.floor(i * 0.5), 5, 14, i % 3 === 0 ? gy.base : pu.shade);
        }
        // Spiked tail & torso
        b.line(40, 54, 58, 72, gy.base); b.circle(58, 72, 4, gy.light);
        shadedEllipse(b, 40, 44, 11, 14, gy);
        // Fierce horned pterosaur head & serrated jaw
        shadedEllipse(b, 40, 22, 12, 9, gy);
        b.line(31, 15, 24, 6, gy.high); b.line(49, 15, 56, 6, gy.base);
        if (!back) {
          b.rect(33, 20, 4, 3, "#ffe047"); b.px(34, 21, "#141622");
          b.rect(43, 20, 4, 3, "#ffe047"); b.px(44, 21, "#141622");
          b.rect(33, 26, 14, 4, "#361824");
          for (let x = 34; x <= 44; x += 3) b.px(x, 26, "#ffffff");
        }
        break;
      }
      case "omastar": {
        const sh = { high: "#fff0d0", light: "#e6cfa0", base: "#c2a674", shade: "#91784a", dark: "#5e4b2a" };
        const bl = { high: "#9ee2ff", light: "#5cb8f0", base: "#368fd4", shade: "#21629e", dark: "#123c69" };
        shadedEllipse(b, 44, 36, 22, 20, sh);
        for (const [sx, sy] of [[30,18],[44,14],[58,20],[64,34]]) b.circle(sx, sy, 4, sh.high);
        shadedEllipse(b, 32, 46, 14, 12, bl);
        for (let i = 0; i < 6; i++) b.line(22 + i * 6, 54, 18 + i * 7, 70, bl.base);
        if (!back) {
          b.rect(24, 42, 5, 4, "#ffe047"); b.px(26, 43, "#141622");
          b.rect(34, 42, 5, 4, "#ffe047"); b.px(35, 43, "#141622");
        }
        break;
      }
      case "kabutops": {
        const br = { high: "#e0be8e", light: "#bd9662", base: "#966f3e", shade: "#6b4c24", dark: "#452e12" };
        const wh = { high: "#ffffff", light: "#f0f4fa", base: "#d0d8e6", shade: "#9ea8ba", dark: "#6b7587" };
        shadedEllipse(b, 40, 46, 12, 16, br);
        shadedEllipse(b, 40, 20, 16, 10, br); // scythe-helmet head
        // Twin razor-blade arms!
        b.line(28, 38, 10, 56, wh.high); b.line(26, 38, 8, 54, wh.base);
        b.line(52, 38, 70, 56, wh.light); b.line(54, 38, 72, 54, wh.base);
        b.rect(30, 60, 6, 14, br.shade); b.rect(44, 60, 6, 14, br.shade);
        if (!back) {
          b.rect(33, 22, 4, 3, "#e83b44"); b.rect(43, 22, 4, 3, "#e83b44");
        }
        break;
      }
      case "nidoking": {
        const pu = { high: "#d69ef2", light: "#ae68d6", base: "#8642b0", shade: "#5e2882", dark: "#3b1457" };
        const cr = { high: "#fff6e0", light: "#ebdbb8", base: "#ccb78e", shade: "#9e8b64", dark: "#6e5f40" };
        shadedEllipse(b, 62, 58, 14, 8, pu);
        shadedEllipse(b, 40, 48, 20, 20, pu);
        if (!back) { shadedEllipse(b, 40, 52, 12, 13, cr); }
        shadedEllipse(b, 20, 44, 8, 8, pu); shadedEllipse(b, 60, 44, 8, 8, pu);
        shadedEllipse(b, 26, 68, 8, 8, pu); shadedEllipse(b, 54, 68, 8, 8, pu);
        shadedEllipse(b, 40, 22, 14, 12, pu);
        b.line(40, 14, 40, 2, cr.high); b.line(28, 14, 20, 4, pu.light); b.line(52, 14, 60, 4, pu.base);
        if (!back) {
          b.rect(31, 20, 5, 4, "#ffffff"); b.px(33, 21, "#141622");
          b.rect(44, 20, 5, 4, "#ffffff"); b.px(45, 21, "#141622");
        }
        break;
      }
      case "gengar": {
        const pu = { high: "#9e78c9", light: "#7852a6", base: "#553480", shade: "#3a205c", dark: "#22103b" };
        // Spiky shadow body
        shadedEllipse(b, 40, 44, 24, 22, pu);
        // Pointed ears & back spikes
        b.line(22, 26, 14, 10, pu.light); b.line(58, 26, 66, 10, pu.base);
        for (const x of [32, 38, 44, 48]) b.rect(x, 16, 3, 8, pu.light);
        shadedEllipse(b, 24, 64, 7, 6, pu); shadedEllipse(b, 56, 64, 7, 6, pu);
        if (!back) {
          // Iconic glowing crimson eyes & wide sinister white grin!
          b.rect(24, 34, 10, 6, "#e83b44"); b.px(28, 36, "#ffffff");
          b.rect(46, 34, 10, 6, "#e83b44"); b.px(50, 36, "#ffffff");
          b.ellipse(40, 50, 15, 6, "#ffffff");
          for (const x of [30, 35, 40, 45, 50]) b.line(x, 45, x, 55, "#141622");
        }
        break;
      }
      case "machamp": {
        const bl = { high: "#b8cce0", light: "#8fa6bf", base: "#6c829c", shade: "#4a5d75", dark: "#2d3a4d" };
        // Four muscular arms!
        shadedEllipse(b, 14, 28, 9, 6, bl); shadedEllipse(b, 66, 28, 9, 6, bl);
        shadedEllipse(b, 14, 46, 9, 6, bl); shadedEllipse(b, 66, 46, 9, 6, bl);
        shadedEllipse(b, 40, 44, 16, 18, bl);
        // Champion belt!
        b.rect(26, 54, 28, 6, "#242836"); b.rect(36, 54, 8, 6, "#ffe047");
        shadedEllipse(b, 30, 68, 7, 8, bl); shadedEllipse(b, 50, 68, 7, 8, bl);
        shadedEllipse(b, 40, 20, 11, 10, bl);
        for (const x of [34, 39, 44]) b.rect(x, 8, 3, 7, "#ffe047"); // head crests
        if (!back) {
          b.rect(33, 18, 5, 3, "#e83b44"); b.rect(42, 18, 5, 3, "#e83b44");
          b.rect(35, 24, 10, 3, "#f2b89b");
        }
        break;
      }
      case "vaporeon": {
        const bl = { high: "#a6ecff", light: "#5ec4eb", base: "#3294c9", shade: "#1d6394", dark: "#103b5e" };
        const cr = { high: "#ffffff", light: "#f7f4dc", base: "#ded8b4", shade: "#b3ab80", dark: "#7d7652" };
        shadedEllipse(b, 60, 56, 16, 8, bl);
        shadedEllipse(b, 38, 48, 16, 13, bl);
        shadedEllipse(b, 30, 34, 14, 8, cr); // neck frill
        shadedEllipse(b, 28, 22, 11, 10, bl);
        b.rect(14, 16, 6, 8, cr.high); b.rect(38, 16, 6, 8, cr.light); // ear fins
        b.rect(24, 58, 6, 14, bl.base); b.rect(44, 58, 6, 14, bl.shade);
        if (!back) { b.rect(22, 21, 3, 3, "#141622"); b.rect(31, 21, 3, 3, "#141622"); }
        break;
      }
      case "jolteon": {
        const yl = { high: "#fff8a6", light: "#ffe047", base: "#e6b41e", shade: "#b5820c", dark: "#754f05" };
        const wh = { high: "#ffffff", light: "#f2f5fa", base: "#d6dfed", shade: "#a3b0c7", dark: "#707c94" };
        shadedEllipse(b, 42, 48, 18, 13, yl);
        shadedEllipse(b, 30, 34, 15, 9, wh); // spiky collar
        shadedEllipse(b, 28, 22, 11, 10, yl);
        b.line(22, 14, 16, 2, yl.high); b.line(34, 14, 40, 2, yl.light);
        b.rect(26, 58, 5, 14, yl.base); b.rect(48, 58, 5, 14, yl.shade);
        if (!back) { b.rect(22, 21, 3, 3, "#141622"); b.rect(31, 21, 3, 3, "#141622"); }
        break;
      }
      case "flareon": {
        const or = { high: "#ffc478", light: "#f28538", base: "#d4551c", shade: "#9e340e", dark: "#661c06" };
        const cr = { high: "#fff8c4", light: "#f5e084", base: "#dbbe52", shade: "#ad8e2b", dark: "#785e14" };
        shadedEllipse(b, 62, 42, 14, 14, cr); // fluffy tail
        shadedEllipse(b, 40, 48, 17, 13, or);
        shadedEllipse(b, 30, 34, 15, 10, cr); // fluffy mane
        shadedEllipse(b, 28, 22, 11, 10, or);
        shadedEllipse(b, 28, 11, 8, 5, cr);
        b.rect(26, 58, 6, 14, or.base); b.rect(46, 58, 6, 14, or.shade);
        if (!back) { b.rect(22, 21, 3, 3, "#141622"); b.rect(31, 21, 3, 3, "#141622"); }
        break;
      }
      case "tentacruel": {
        const bl = { high: "#9ee2ff", light: "#5cb8eb", base: "#3688c4", shade: "#205d91", dark: "#123a5e" };
        const rd = { high: "#ff8c96", light: "#f24957", base: "#c92435", shade: "#8f1422", dark: "#5c0913" };
        for (let i = 0; i < 8; i++) b.line(18 + i * 6, 44, 12 + i * 8, 74, bl.base);
        shadedEllipse(b, 40, 28, 22, 18, bl);
        shadedEllipse(b, 26, 26, 7, 7, rd); shadedEllipse(b, 54, 26, 7, 7, rd);
        shadedEllipse(b, 40, 18, 6, 6, rd);
        if (!back) { b.rect(32, 34, 4, 3, "#141622"); b.rect(44, 34, 4, 3, "#141622"); }
        break;
      }
      case "golduck": {
        const bl = { high: "#9ee0ff", light: "#58b0eb", base: "#307ec4", shade: "#1d5691", dark: "#10345e" };
        shadedEllipse(b, 40, 48, 14, 18, bl);
        shadedEllipse(b, 22, 44, 7, 6, bl); shadedEllipse(b, 58, 44, 7, 6, bl);
        b.rect(30, 64, 6, 10, bl.shade); b.rect(44, 64, 6, 10, bl.shade);
        shadedEllipse(b, 40, 22, 11, 10, bl);
        b.circle(40, 18, 3, "#e83b44"); // forehead gem
        if (!back) {
          b.rect(34, 25, 12, 4, "#f2e2b8");
          b.rect(33, 20, 4, 3, "#141622"); b.rect(43, 20, 4, 3, "#141622");
        }
        break;
      }
      case "golem": {
        const rk = { high: "#d4c7ad", light: "#ad9e82", base: "#87775c", shade: "#5e513b", dark: "#3b3222" };
        shadedEllipse(b, 40, 42, 24, 22, rk);
        for (const [x, y] of [[28,32],[42,28],[52,38],[34,48],[48,50]]) b.rect(x, y, 8, 6, rk.shade);
        shadedEllipse(b, 40, 26, 9, 8, { high: "#e0e4eb", light: "#b5bcc9", base: "#8e96a6", shade: "#646b7a", dark: "#404652" });
        shadedEllipse(b, 14, 46, 7, 7, rk); shadedEllipse(b, 66, 46, 7, 7, rk);
        shadedEllipse(b, 26, 66, 8, 7, rk); shadedEllipse(b, 54, 66, 8, 7, rk);
        if (!back) { b.rect(35, 24, 3, 3, "#e83b44"); b.rect(42, 24, 3, 3, "#e83b44"); }
        break;
      }
      case "poliwrath": {
        const bl = { high: "#8cc2ff", light: "#5292e6", base: "#2e68bd", shade: "#1b4487", dark: "#0f2857" };
        const wh = { high: "#ffffff", light: "#f2f5fa", base: "#d6dfed", shade: "#a8b4c9", dark: "#768299" };
        shadedEllipse(b, 40, 44, 22, 20, bl);
        if (!back) {
          shadedEllipse(b, 40, 46, 13, 12, wh);
          b.circle(40, 46, 7, "#141622"); b.circle(40, 46, 5, "#ffffff"); b.circle(40, 46, 2, "#141622");
        }
        shadedEllipse(b, 14, 42, 9, 9, wh); shadedEllipse(b, 66, 42, 9, 9, wh);
        shadedEllipse(b, 28, 66, 8, 6, bl); shadedEllipse(b, 52, 66, 8, 6, bl);
        if (!back) { b.rect(28, 28, 6, 4, "#ffffff"); b.px(30, 29, "#141622"); b.rect(46, 28, 6, 4, "#ffffff"); b.px(48, 29, "#141622"); }
        break;
      }
      case "electabuzz": {
        const yl = { high: "#fff8a6", light: "#ffe047", base: "#e6b41e", shade: "#b5820c", dark: "#754f05" };
        shadedEllipse(b, 40, 46, 18, 18, yl);
        for (const y of [38, 46, 54]) b.rect(26, y, 28, 3, "#1c202c");
        shadedEllipse(b, 18, 42, 7, 8, yl); shadedEllipse(b, 62, 42, 7, 8, yl);
        shadedEllipse(b, 28, 68, 7, 7, yl); shadedEllipse(b, 52, 68, 7, 7, yl);
        shadedEllipse(b, 40, 22, 12, 10, yl);
        b.line(34, 12, 30, 4, "#1c202c"); b.line(46, 12, 50, 4, "#1c202c");
        if (!back) { b.rect(33, 20, 4, 3, "#141622"); b.rect(43, 20, 4, 3, "#141622"); }
        break;
      }
      case "tauros": {
        const br = { high: "#e0be8c", light: "#bd935c", base: "#946b38", shade: "#6b4920", dark: "#452c10" };
        const dk = { high: "#8c6d4f", light: "#6b4f35", base: "#4d3622", shade: "#332214", dark: "#1f140b" };
        for (let i = 0; i < 3; i++) b.line(58, 44, 72, 24 + i * 10, br.shade); // 3 tails
        shadedEllipse(b, 44, 48, 20, 14, br);
        shadedEllipse(b, 28, 38, 16, 14, dk); // mane
        shadedEllipse(b, 24, 30, 11, 9, br);
        b.line(18, 22, 10, 10, "#e8edf5"); b.line(30, 22, 36, 10, "#e8edf5"); // bull horns
        b.rect(24, 56, 6, 16, br.base); b.rect(48, 56, 6, 16, br.shade);
        if (!back) { b.rect(19, 29, 3, 3, "#141622"); b.rect(27, 29, 3, 3, "#141622"); }
        break;
      }
      case "pinsir": {
        const br = { high: "#debda0", light: "#ba9474", base: "#946e4e", shade: "#6b4c32", dark: "#452e1c" };
        const wh = { high: "#ffffff", light: "#f0f2f7", base: "#d0d4de", shade: "#9ea4b3", dark: "#6b7080" };
        // Giant serrated pincers!
        b.line(28, 24, 18, 4, wh.high); b.line(32, 24, 24, 6, wh.base);
        b.line(52, 24, 62, 4, wh.light); b.line(48, 24, 56, 6, wh.base);
        shadedEllipse(b, 40, 44, 18, 20, br);
        shadedEllipse(b, 18, 46, 7, 6, br); shadedEllipse(b, 62, 46, 7, 6, br);
        shadedEllipse(b, 28, 68, 7, 7, br); shadedEllipse(b, 52, 68, 7, 7, br);
        if (!back) {
          b.rect(31, 34, 5, 4, "#ffffff"); b.px(33, 35, "#141622");
          b.rect(44, 34, 5, 4, "#ffffff"); b.px(46, 35, "#141622");
          b.rect(34, 42, 12, 10, "#141622");
          for (let y = 43; y <= 50; y += 2) { b.rect(35, y, 4, 1, "#ffffff"); b.rect(41, y, 4, 1, "#ffffff"); }
        }
        break;
      }
      case "chansey": {
        const pk = { high: "#ffe0ec", light: "#ffbad4", base: "#f08eb4", shade: "#c7638a", dark: "#8f3b5c" };
        const wh = { high: "#ffffff", light: "#f7f4eb", base: "#e3dec8", shade: "#bab39a", dark: "#857f68" };
        shadedEllipse(b, 40, 44, 24, 24, pk);
        for (let i = 0; i < 3; i++) {
          shadedEllipse(b, 14, 24 + i * 7, 7, 3, pk);
          shadedEllipse(b, 66, 24 + i * 7, 7, 3, pk);
        }
        if (!back) {
          shadedEllipse(b, 40, 52, 11, 10, pk.shade ? { high: pk.base, light: pk.base, base: pk.shade, shade: pk.dark, dark: pk.dark } : pk);
          shadedEllipse(b, 40, 48, 7, 9, wh); // lucky egg in pouch!
          b.rect(31, 30, 3, 4, "#141622"); b.rect(46, 30, 3, 4, "#141622");
          b.line(36, 36, 44, 36, pk.dark);
        }
        break;
      }
      case "ditto": {
        const pu = { high: "#f0b8ff", light: "#d684f0", base: "#b45cd4", shade: "#8738a6", dark: "#571d70" };
        shadedEllipse(b, 40, 48, 24, 16, pu);
        shadedEllipse(b, 26, 36, 12, 10, pu); shadedEllipse(b, 54, 38, 12, 10, pu);
        shadedEllipse(b, 40, 32, 14, 10, pu);
        if (!back) {
          b.rect(31, 38, 3, 3, "#141622"); b.rect(46, 38, 3, 3, "#141622");
          b.line(32, 46, 48, 46, "#141622");
        }
        break;
      }
      case "fearow": {
        const br = { high: "#deb88c", light: "#ba8e5c", base: "#916638", shade: "#664320", dark: "#402810" };
        const rd = { high: "#ff8c8c", light: "#e84a4a", base: "#c22424", shade: "#8c1414", dark: "#590909" };
        for (let i = 0; i < 24; i++) {
          b.rect(28 - i, 30 - Math.floor(i * 0.5), 6, 10, br.light);
          b.rect(48 + i, 30 - Math.floor(i * 0.5), 6, 10, br.base);
        }
        shadedEllipse(b, 40, 46, 13, 15, br);
        shadedEllipse(b, 40, 22, 10, 8, br);
        shadedEllipse(b, 40, 12, 8, 5, rd);
        if (!back) {
          b.rect(34, 21, 3, 3, "#141622"); b.rect(43, 21, 3, 3, "#141622");
          b.line(40, 24, 40, 38, "#f0d484");
        }
        break;
      }
      case "clefable": {
        const pk = { high: "#ffe6f0", light: "#ffc4dc", base: "#f096bc", shade: "#c76c94", dark: "#8f4264" };
        shadedEllipse(b, 40, 44, 20, 22, pk);
        shadedEllipse(b, 20, 22, 8, 12, pk); shadedEllipse(b, 60, 22, 8, 12, pk);
        shadedEllipse(b, 18, 44, 7, 6, pk); shadedEllipse(b, 62, 44, 7, 6, pk);
        if (!back) { b.rect(32, 36, 3, 4, "#141622"); b.rect(45, 36, 3, 4, "#141622"); b.line(37, 44, 43, 44, pk.dark); }
        break;
      }
      case "parasect": {
        const rd = { high: "#ff8c78", light: "#f24e38", base: "#c92b1c", shade: "#8f1910", dark: "#5c0c06" };
        const or = { high: "#ffd69e", light: "#f0ac5c", base: "#cc8232", shade: "#995c1c", dark: "#663a0e" };
        shadedEllipse(b, 40, 34, 24, 20, rd);
        for (const [x, y] of [[28,28],[44,24],[52,36],[34,40]]) b.circle(x, y, 4, "#ffe066");
        shadedEllipse(b, 40, 56, 16, 10, or);
        if (!back) { b.circle(32, 54, 4, "#ffffff"); b.circle(48, 54, 4, "#ffffff"); }
        break;
      }
      case "persian": {
        const cr = { high: "#ffffff", light: "#fff6dc", base: "#ebd8ad", shade: "#bfa878", dark: "#87724c" };
        shadedEllipse(b, 42, 48, 18, 12, cr);
        shadedEllipse(b, 26, 26, 11, 10, cr);
        b.circle(26, 21, 3, "#e83b44");
        b.rect(24, 56, 5, 16, cr.base); b.rect(48, 56, 5, 16, cr.shade);
        if (!back) { b.rect(21, 25, 3, 3, "#141622"); b.rect(29, 25, 3, 3, "#141622"); }
        break;
      }
      case "doduo": {
        const br = { high: "#deb88c", light: "#ba8e5c", base: "#916638", shade: "#664320", dark: "#402810" };
        shadedEllipse(b, 40, 50, 16, 12, br);
        b.rect(32, 60, 4, 14, br.shade); b.rect(44, 60, 4, 14, br.shade);
        b.rect(28, 28, 5, 18, br.base); b.rect(46, 28, 5, 18, br.base);
        shadedEllipse(b, 30, 22, 9, 8, br); shadedEllipse(b, 48, 22, 9, 8, br);
        if (!back) { b.rect(26, 21, 3, 3, "#141622"); b.rect(44, 21, 3, 3, "#141622"); }
        break;
      }
      case "dodrio": {
        const br = { high: "#deb88c", light: "#ba8e5c", base: "#916638", shade: "#664320", dark: "#402810" };
        shadedEllipse(b, 40, 52, 18, 13, br);
        b.rect(32, 62, 5, 14, br.shade); b.rect(44, 62, 5, 14, br.shade);
        for (const [hx, hy] of [[22,22],[40,16],[58,22]]) {
          b.line(40, 44, hx, hy + 6, br.base);
          shadedEllipse(b, hx, hy, 9, 8, br);
          if (!back) b.rect(hx - 3, hy - 1, 3, 3, "#141622");
        }
        break;
      }
      case "seel": {
        const wh = { high: "#ffffff", light: "#f2f6fa", base: "#dce6f0", shade: "#b0c0d0", dark: "#8090a4" };
        shadedEllipse(b, 44, 52, 22, 14, wh);
        shadedEllipse(b, 28, 30, 12, 12, wh);
        b.rect(26, 12, 4, 9, "#e8edf5");
        if (!back) { b.rect(22, 28, 3, 3, "#141622"); b.rect(31, 28, 3, 3, "#141622"); b.rect(24, 34, 6, 3, "#ff788c"); }
        break;
      }

      case "onix": {
        const r0 = "#525763", r1 = "#7c8394", r2 = "#a5adc2", r3 = "#d2d9eb";
        // Giant coiling rock snake segments!
        const segs = [
          [32, 32, 4], [29, 30, 5], [24, 31, 5], [17, 32, 6],
          [11, 29, 6], [10, 22, 6], [14, 16, 7], [21, 13, 8]
        ];
        for (const [sx, sy, sr] of segs) {
          b.circle(sx, sy, sr, r0);
          b.circle(sx - 1, sy - 1, sr - 1, r1);
          b.circle(sx - 2, sy - 2, Math.max(1, sr - 3), r2);
          b.px(sx - 2, sy - 2, r3);
        }
        // Iconic head horn!
        b.line(21, 6, 24, 1, r2); b.line(22, 6, 24, 2, r3); b.line(20, 6, 23, 2, r1);
        if (!back) {
          // Fierce eyes & jaw
          b.rect(16, 12, 3, 2, "#ffffff"); b.px(17, 12, "#1c2233");
          b.rect(23, 12, 3, 2, "#ffffff"); b.px(24, 12, "#1c2233");
          b.line(15, 17, 26, 17, r0);
          b.px(17, 18, "#ffffff"); b.px(23, 18, "#ffffff");
        }
        break;
      }
    }
    if (id !== "charizard" && id !== "alakazam") b.outline("#141622");
  }


  // === 80x80 HIGH-DETAIL PIXEL ART SPRITE SUITE (Multi-tone top-left shaded, crisp 1px dark outlines) ===
  const HD_PAL = (hi, lt, base, sh, dk) => ({ hi, lt, base, sh, dk });

  function hdFillPoly(b, pts, pal) {
    let minX = 80, minY = 80, maxX = 0, maxY = 0;
    for (const [x, y] of pts) {
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
    }
    const cx = (minX + maxX) * 0.5, cy = (minY + maxY) * 0.5;
    const rx = Math.max(1, (maxX - minX) * 0.5), ry = Math.max(1, (maxY - minY) * 0.5);
    for (let y = Math.max(1, Math.floor(minY)); y <= Math.min(78, Math.ceil(maxY)); y++) {
      for (let x = Math.max(1, Math.floor(minX)); x <= Math.min(78, Math.ceil(maxX)); x++) {
        let hit = false;
        for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
          const [xi, yi] = pts[i], [xj, yj] = pts[j];
          if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) hit = !hit;
        }
        if (!hit) continue;
        const nx = (x - cx) / rx, ny = (y - cy) / ry;
        const lit = -0.68 * nx - 0.72 * ny;
        const col = lit > 0.62 ? pal.hi : lit > 0.18 ? pal.lt : lit > -0.25 ? pal.base : lit > -0.62 ? pal.sh : pal.dk;
        b.px(x, y, col);
      }
    }
  }

  function hdEllipse(b, cx, cy, rx, ry, pal) {
    for (let dy = -ry; dy <= ry; dy++) {
      for (let dx = -rx; dx <= rx; dx++) {
        const d = (dx * dx) / (rx * rx + 0.01) + (dy * dy) / (ry * ry + 0.01);
        if (d > 1.0) continue;
        const nx = dx / Math.max(1, rx), ny = dy / Math.max(1, ry);
        const lit = -0.68 * nx - 0.72 * ny;
        const col = lit > 0.62 ? pal.hi : lit > 0.18 ? pal.lt : lit > -0.25 ? pal.base : lit > -0.62 ? pal.sh : pal.dk;
        b.px(cx + dx, cy + dy, col);
      }
    }
  }

  function hdTube(b, pts, rStart, rEnd, pal) {
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
      const steps = Math.max(4, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.4));
      for (let s = 0; s <= steps; s++) {
        const u = (i + s / steps) / (pts.length - 1);
        const t = s / steps;
        const x = Math.round(x0 + (x1 - x0) * t);
        const y = Math.round(y0 + (y1 - y0) * t);
        const r = Math.max(1, Math.round(rStart + (rEnd - rStart) * u));
        hdEllipse(b, x, y, r, r, pal);
      }
    }
  }

  function hdEye(b, x, y, irisCol, angry = false) {
    b.rect(x, y, 5, 6, "#141622");
    b.rect(x + 1, y + 1, 3, 4, "#ffffff");
    b.rect(x + 2, y + 2, 2, 3, irisCol);
    b.px(x + 1, y + 1, "#ffffff");
    if (angry) b.rect(x, y, 5, 2, "#141622");
  }

  function hdFlame(b, cx, cy, sc = 1) {
    hdEllipse(b, cx, cy, Math.round(7 * sc), Math.round(9 * sc), HD_PAL("#ffaa33", "#ff6622", "#e8381c", "#b81d14", "#7a100c"));
    hdFillPoly(b, [[cx - 5*sc, cy - 2*sc], [cx, cy - 14*sc], [cx + 5*sc, cy - 2*sc]], HD_PAL("#ffbb33", "#ff6e24", "#e8381c", "#b81d14", "#7a100c"));
    hdEllipse(b, cx, cy + Math.round(2 * sc), Math.round(4 * sc), Math.round(5 * sc), HD_PAL("#ffffff", "#fff7a8", "#ffe042", "#ffb824", "#e88a14"));
  }

  const HD_SPRITES = {
    bulbasaur(b, back) {
      const teal = HD_PAL("#9ef0dc", "#6ed4be", "#4cb5a2", "#328a7d", "#1e5c54");
      const spot = HD_PAL("#3a8a7a", "#2b6e62", "#1f544c", "#163d38", "#0e2926");
      const bulb = HD_PAL("#a8f078", "#74cc4e", "#4da336", "#317524", "#1d4a16");
      // Legs
      hdEllipse(b, 22, 62, 6, 8, teal); hdEllipse(b, 56, 62, 6, 8, teal);
      hdEllipse(b, 30, 64, 6, 8, teal); hdEllipse(b, 48, 64, 6, 8, teal);
      // Body
      hdEllipse(b, 40, 50, 22, 16, teal);
      // Giant leafy bulb on back!
      hdEllipse(b, 44, 30, 17, 15, bulb);
      hdFillPoly(b, [[34,18],[44,10],[54,18],[48,26],[40,26]], bulb);
      b.line(36, 22, 44, 36, "#1d4a16"); b.line(52, 22, 44, 36, "#1d4a16");
      // Spots
      hdEllipse(b, 52, 48, 4, 3, spot); hdEllipse(b, 42, 54, 3, 2, spot);
      if (!back) {
        // Head & ears
        hdFillPoly(b, [[18,36],[22,28],[28,35]], teal);
        hdFillPoly(b, [[38,34],[42,27],[46,35]], teal);
        hdEllipse(b, 30, 44, 15, 13, teal);
        hdEllipse(b, 27, 36, 3, 2, spot);
        hdEye(b, 20, 40, "#d92b3a", false);
        hdEye(b, 32, 40, "#d92b3a", false);
        b.rect(22, 50, 14, 2, "#1e5c54");
        b.px(23, 51, "#ffffff"); b.px(34, 51, "#ffffff");
        // Claws
        b.rect(19, 68, 3, 2, "#f5f5eb"); b.rect(28, 70, 3, 2, "#f5f5eb"); b.rect(47, 70, 3, 2, "#f5f5eb");
      } else {
        hdEllipse(b, 30, 42, 12, 11, teal);
        hdEllipse(b, 42, 32, 18, 16, bulb);
        b.line(34, 24, 42, 40, "#1d4a16"); b.line(50, 24, 42, 40, "#1d4a16");
      }
    },

    ivysaur(b, back) {
      const teal = HD_PAL("#8ee8d8", "#5ec4b6", "#3da398", "#277a73", "#164f4c");
      const leaf = HD_PAL("#8cf068", "#58c443", "#38992b", "#226b1c", "#134210");
      const bud  = HD_PAL("#ffb3cf", "#f06e9c", "#d94177", "#9e2452", "#691234");
      // Broad splayed leaves
      hdFillPoly(b, [[18,36],[34,26],[36,38]], leaf);
      hdFillPoly(b, [[64,36],[46,26],[44,38]], leaf);
      hdFillPoly(b, [[24,22],[40,28],[32,36]], leaf);
      hdFillPoly(b, [[58,22],[42,28],[50,36]], leaf);
      // Blooming pink flower bud
      hdEllipse(b, 42, 22, 11, 11, bud);
      hdFillPoly(b, [[34,16],[42,8],[50,16]], bud);
      b.line(38, 14, 42, 26, "#9e2452"); b.line(46, 14, 42, 26, "#9e2452");
      // Legs & body
      hdEllipse(b, 20, 62, 7, 9, teal); hdEllipse(b, 58, 62, 7, 9, teal);
      hdEllipse(b, 30, 65, 7, 8, teal); hdEllipse(b, 48, 65, 7, 8, teal);
      hdEllipse(b, 40, 50, 23, 15, teal);
      if (!back) {
        hdFillPoly(b, [[16,36],[20,27],[26,35]], teal);
        hdFillPoly(b, [[38,34],[42,26],[46,35]], teal);
        hdEllipse(b, 30, 44, 15, 13, teal);
        hdEye(b, 20, 40, "#d92b3a", true);
        hdEye(b, 32, 40, "#d92b3a", true);
        b.rect(21, 50, 16, 2, "#164f4c");
        b.px(22, 51, "#ffffff"); b.px(35, 51, "#ffffff");
      } else {
        hdEllipse(b, 40, 46, 22, 15, teal);
      }
    },

    venusaur(b, back) {
      const teal = HD_PAL("#7fe0ce", "#52b8a8", "#359488", "#226e66", "#134742");
      const leaf = HD_PAL("#8cf068", "#58c443", "#38992b", "#226b1c", "#134210");
      const petal= HD_PAL("#ff9eb8", "#eb5982", "#cf3261", "#991c44", "#630e2a");
      const trunk= HD_PAL("#c9986b", "#9e6e44", "#784e2c", "#54341c", "#361f0e");
      // Massive palm leaves
      hdFillPoly(b, [[8,38],[34,26],[30,42]], leaf);
      hdFillPoly(b, [[72,38],[46,26],[50,42]], leaf);
      hdFillPoly(b, [[16,24],[36,28],[28,38]], leaf);
      hdFillPoly(b, [[64,24],[44,28],[52,38]], leaf);
      // Trunk & huge tropical rafflesia flower!
      hdEllipse(b, 40, 28, 7, 9, trunk);
      hdEllipse(b, 26, 18, 12, 7, petal); hdEllipse(b, 54, 18, 12, 7, petal);
      hdEllipse(b, 40, 13, 14, 7, petal); hdEllipse(b, 40, 22, 14, 7, petal);
      // White spots on petals + yellow center
      for (const [sx, sy] of [[22,17],[30,14],[48,14],[56,18],[36,21],[45,21]]) b.rect(sx, sy, 3, 2, "#fff5e6");
      hdEllipse(b, 40, 17, 6, 5, HD_PAL("#fff080", "#f0c83c", "#c9961c", "#8f640d", "#5c3d06"));
      // Heavy legs & wide body
      hdEllipse(b, 18, 62, 8, 10, teal); hdEllipse(b, 62, 62, 8, 10, teal);
      hdEllipse(b, 30, 65, 8, 9, teal); hdEllipse(b, 50, 65, 8, 9, teal);
      hdEllipse(b, 40, 50, 26, 16, teal);
      if (!back) {
        hdEllipse(b, 38, 48, 19, 13, teal);
        hdFillPoly(b, [[20,38],[24,30],[30,37]], teal);
        hdFillPoly(b, [[48,37],[54,30],[58,38]], teal);
        hdEye(b, 26, 44, "#d92b3a", true);
        hdEye(b, 44, 44, "#d92b3a", true);
        // Wide mouth with fangs
        b.rect(26, 54, 24, 4, "#8a2238");
        b.rect(28, 54, 3, 3, "#ffffff"); b.rect(45, 54, 3, 3, "#ffffff");
        // Claws
        for (const cx of [14, 26, 46, 58]) { b.rect(cx, 70, 3, 3, "#f7f5eb"); b.rect(cx + 4, 70, 3, 3, "#f7f5eb"); }
      }
    },

    charmander(b, back) {
      const org = HD_PAL("#ffb866", "#ff8e38", "#e86820", "#b84414", "#7a260a");
      const crm = HD_PAL("#fff8d6", "#f5e3a8", "#d9c07c", "#b09654", "#7d6734");
      // Tail + glowing flame
      hdTube(b, [[44,58],[56,56],[64,46]], 6, 3, org);
      hdFlame(b, 65, 38, 0.9);
      // Legs & body
      hdEllipse(b, 30, 64, 6, 8, org); hdEllipse(b, 46, 64, 6, 8, org);
      hdEllipse(b, 38, 52, 13, 15, org);
      if (!back) hdEllipse(b, 37, 54, 9, 12, crm);
      // Arms
      hdTube(b, [[28,46],[20,52]], 4, 3, org);
      hdTube(b, [[48,46],[54,52]], 4, 3, org);
      // Round dino head
      hdEllipse(b, 36, 30, 13, 12, org);
      if (!back) {
        hdEllipse(b, 30, 33, 8, 6, org);
        hdEye(b, 26, 26, "#28848c", false);
        hdEye(b, 38, 26, "#28848c", false);
        b.line(25, 36, 36, 37, "#7a260a");
        b.px(27, 37, "#ffffff"); b.px(34, 37, "#ffffff");
      }
    },

    charmeleon(b, back) {
      const red = HD_PAL("#ff8070", "#eb4d3d", "#c92b24", "#941816", "#5e0c0c");
      const crm = HD_PAL("#fff5cc", "#edd99a", "#cfb56e", "#a38a4a", "#705c2c");
      hdTube(b, [[46,58],[60,56],[68,44]], 6, 3, red);
      hdFlame(b, 69, 34, 1.0);
      hdEllipse(b, 29, 64, 7, 9, red); hdEllipse(b, 47, 64, 7, 9, red);
      hdEllipse(b, 38, 50, 14, 16, red);
      if (!back) hdEllipse(b, 37, 53, 9, 12, crm);
      hdTube(b, [[26,44],[16,48]], 4, 3, red);
      hdTube(b, [[50,44],[58,48]], 4, 3, red);
      // Head + iconic swept horn!
      hdFillPoly(b, [[38,20],[52,10],[48,26]], red);
      hdEllipse(b, 36, 28, 13, 11, red);
      if (!back) {
        hdEllipse(b, 28, 30, 8, 6, red);
        hdEye(b, 26, 24, "#248c7a", true);
        hdEye(b, 37, 24, "#248c7a", true);
        b.rect(23, 34, 13, 2, "#5e0c0c");
        b.px(25, 35, "#ffffff"); b.px(34, 35, "#ffffff");
      }
    },

    squirtle(b, back) {
      const blu = HD_PAL("#9ce0ff", "#6bc4f5", "#459cd9", "#2a6ea8", "#184673");
      const shl = HD_PAL("#d99a64", "#b5743e", "#8f5426", "#663917", "#42220b");
      const bly = HD_PAL("#fff5cc", "#ebd894", "#cfb86b", "#a38c46", "#705d28");
      // Curly tail!
      hdEllipse(b, 60, 56, 10, 9, blu);
      b.circle(62, 56, 3, "#2a6ea8");
      // Shell
      hdEllipse(b, 43, 50, 16, 18, shl);
      if (!back) {
        // White shell rim + segmented cream belly
        hdEllipse(b, 36, 51, 13, 15, HD_PAL("#ffffff","#eef2f7","#d0d8e6","#a8b2c4","#7c8699"));
        hdEllipse(b, 35, 51, 11, 13, bly);
        b.line(35, 40, 35, 63, "#a38c46"); b.line(26, 51, 44, 51, "#a38c46");
      } else {
        // Shell hexagonal pattern on back
        b.line(34, 42, 52, 42, "#42220b"); b.line(32, 54, 54, 54, "#42220b");
        b.line(43, 34, 43, 66, "#42220b");
      }
      // Legs & arms
      hdEllipse(b, 27, 65, 6, 7, blu); hdEllipse(b, 45, 65, 6, 7, blu);
      hdTube(b, [[25,46],[16,52]], 4, 3, blu); hdTube(b, [[48,46],[56,52]], 4, 3, blu);
      // Round head
      hdEllipse(b, 35, 29, 13, 12, blu);
      if (!back) {
        hdEye(b, 26, 25, "#9e3424", false);
        hdEye(b, 38, 25, "#9e3424", false);
        b.line(28, 35, 40, 35, "#184673");
      }
    },

    wartortle(b, back) {
      const blu = HD_PAL("#8cc4ff", "#5c9be8", "#3a73c4", "#244d94", "#142f63");
      const shl = HD_PAL("#cf8d58", "#a86634", "#82491f", "#5c3012", "#3b1c08");
      const bly = HD_PAL("#fff5cc", "#ebd894", "#cfb86b", "#a38c46", "#705d28");
      const wht = HD_PAL("#ffffff", "#eef5ff", "#d2e2f5", "#a3b8d4", "#7085a3");
      // Billowing white foamy tail!
      hdEllipse(b, 62, 52, 12, 13, wht); hdEllipse(b, 56, 60, 8, 8, wht);
      // Wing-like white ears!
      hdFillPoly(b, [[22,22],[10,12],[18,30]], wht);
      hdFillPoly(b, [[48,22],[60,12],[52,30]], wht);
      // Shell
      hdEllipse(b, 42, 50, 17, 18, shl);
      if (!back) {
        hdEllipse(b, 35, 51, 12, 14, bly);
        b.line(35, 39, 35, 64, "#a38c46"); b.line(25, 51, 45, 51, "#a38c46");
      } else {
        b.line(32, 44, 52, 44, "#3b1c08"); b.line(32, 56, 52, 56, "#3b1c08"); b.line(42, 34, 42, 66, "#3b1c08");
      }
      hdEllipse(b, 27, 65, 6, 8, blu); hdEllipse(b, 46, 65, 6, 8, blu);
      hdTube(b, [[24,45],[14,50]], 4, 3, blu); hdTube(b, [[49,45],[57,50]], 4, 3, blu);
      hdEllipse(b, 35, 28, 13, 12, blu);
      if (!back) {
        hdEye(b, 26, 24, "#9e3424", true); hdEye(b, 38, 24, "#9e3424", true);
        b.line(28, 34, 40, 34, "#142f63");
      }
    },

    blastoise(b, back) {
      const blu = HD_PAL("#7ab8f5", "#4c8cd4", "#2f68b0", "#1e4782", "#112b54");
      const shl = HD_PAL("#c98952", "#9e6230", "#78451c", "#542d0f", "#361a06");
      const bly = HD_PAL("#fff4c4", "#e8d289", "#c9b060", "#9e843e", "#6b5724");
      const stl = HD_PAL("#eef5ff", "#c4d0e0", "#8f9eb3", "#5c697d", "#363f4d");
      const rim = HD_PAL("#ffffff", "#eef2f7", "#d0d8e6", "#9ea8ba", "#6e788a");
      // Twin metallic hydro-cannons!
      hdTube(b, [[24,28],[14,14]], 6, 5, stl); b.circle(13, 13, 3, "#141622");
      hdTube(b, [[54,28],[64,14]], 6, 5, stl); b.circle(65, 13, 3, "#141622");
      // Massive armored brown shell
      hdEllipse(b, 40, 46, 24, 22, shl);
      if (!back) {
        // White shell collar rim + thick segmented belly
        hdEllipse(b, 39, 49, 19, 19, rim);
        hdEllipse(b, 39, 50, 16, 17, bly);
        b.line(39, 35, 39, 65, "#9e843e"); b.line(25, 45, 53, 45, "#9e843e"); b.line(26, 55, 52, 55, "#9e843e");
      } else {
        b.line(24, 38, 56, 38, "#361a06"); b.line(22, 50, 58, 50, "#361a06");
        b.line(40, 26, 40, 66, "#361a06");
        hdEllipse(b, 40, 64, 8, 5, blu); // tail
      }
      // Powerful legs & arms
      hdEllipse(b, 22, 66, 9, 9, blu); hdEllipse(b, 58, 66, 9, 9, blu);
      for (const cx of [16, 22, 54, 60]) b.rect(cx, 72, 4, 3, "#f7f5eb");
      hdTube(b, [[20,44],[10,54]], 7, 6, blu); hdTube(b, [[60,44],[70,54]], 7, 6, blu);
      // Fierce armored head with pointed ears & lower jaw
      hdFillPoly(b, [[26,22],[22,12],[32,19]], blu);
      hdFillPoly(b, [[52,22],[56,12],[46,19]], blu);
      hdEllipse(b, 39, 26, 14, 12, blu);
      if (!back) {
        hdEllipse(b, 39, 32, 11, 5, bly);
        hdEye(b, 29, 22, "#9e2c24", true); hdEye(b, 43, 22, "#9e2c24", true);
        b.rect(31, 31, 16, 2, "#112b54");
      }
    },

    pikachu(b, back) {
      const yel = HD_PAL("#fff480", "#ffe03b", "#f0c21a", "#c4940e", "#8a6206");
      const brn = HD_PAL("#a86e38", "#855226", "#633a18", "#45260e", "#2b1606");
      const blk = HD_PAL("#4a4f63", "#2e3242", "#1c1f2b", "#11131c", "#08090e");
      // Iconic lightning-bolt tail!
      hdFillPoly(b, [[48,54],[58,46],[54,42],[68,26],[73,36],[60,46],[64,50],[50,58]], yel);
      hdFillPoly(b, [[48,54],[55,49],[57,54],[50,58]], brn);
      // Tall pointed ears with black tips!
      hdFillPoly(b, [[26,24],[14,6],[24,10],[32,20]], yel);
      hdFillPoly(b, [[14,6],[21,9],[18,16]], blk);
      hdFillPoly(b, [[46,24],[58,8],[50,14],[42,22]], yel);
      hdFillPoly(b, [[58,8],[52,13],[55,17]], blk);
      // Plump body & feet
      hdEllipse(b, 30, 68, 6, 4, yel); hdEllipse(b, 46, 68, 6, 4, yel);
      hdEllipse(b, 38, 52, 15, 16, yel);
      if (back) {
        // Iconic brown back stripes!
        b.rect(28, 46, 20, 4, "#633a18"); b.rect(29, 54, 18, 4, "#633a18");
      }
      // Cute arms
      hdEllipse(b, 26, 48, 5, 4, yel); hdEllipse(b, 50, 48, 5, 4, yel);
      // Head
      hdEllipse(b, 37, 30, 14, 13, yel);
      if (!back) {
        // Shiny black eyes + rosy red electric cheeks!
        b.circle(30, 28, 3, "#141622"); b.px(29, 27, "#ffffff");
        b.circle(44, 28, 3, "#141622"); b.px(43, 27, "#ffffff");
        hdEllipse(b, 25, 34, 4, 4, HD_PAL("#ff8088","#f0424e","#d92635","#9e1522","#690a14"));
        hdEllipse(b, 48, 34, 4, 4, HD_PAL("#ff8088","#f0424e","#d92635","#9e1522","#690a14"));
        b.px(37, 31, "#141622");
        b.line(34, 34, 37, 36, "#8a6206"); b.line(37, 36, 40, 34, "#8a6206");
      }
    },

    gengar(b, back) {
      const pur = HD_PAL("#9e78d4", "#7a52b5", "#5a368f", "#3e2269", "#261245");
      // Pointy ears & spiky back ridge!
      hdFillPoly(b, [[18,32],[12,10],[32,22]], pur);
      hdFillPoly(b, [[62,32],[68,10],[48,22]], pur);
      hdFillPoly(b, [[32,20],[36,11],[40,19],[44,12],[48,20]], pur);
      // Wide menacing round shadow body + stubby legs & arms
      hdEllipse(b, 24, 65, 8, 8, pur); hdEllipse(b, 56, 65, 8, 8, pur);
      hdEllipse(b, 14, 48, 8, 7, pur); hdEllipse(b, 66, 48, 8, 7, pur);
      hdEllipse(b, 40, 44, 24, 23, pur);
      if (!back) {
        // Sinister glowing crimson slanted eyes!
        hdFillPoly(b, [[22,30],[35,36],[26,40]], HD_PAL("#ff8890","#f03e4a","#c91e2c","#8a101b","#54070e"));
        hdFillPoly(b, [[58,30],[45,36],[54,40]], HD_PAL("#ff8890","#f03e4a","#c91e2c","#8a101b","#54070e"));
        b.px(29, 36, "#ffffff"); b.px(51, 36, "#ffffff");
        // Iconic wide crescent grin with vertical tooth lines!
        hdFillPoly(b, [[20,46],[40,51],[60,46],[52,58],[40,61],[28,58]], HD_PAL("#ffffff","#f5f5fa","#dfe3ed","#b8c0d4","#8e97ad"));
        for (const tx of [28, 34, 40, 46, 52]) b.line(tx, 48, tx, 59, "#141622");
      } else {
        // Back spikes
        hdFillPoly(b, [[34,26],[40,16],[46,26]], pur);
        hdFillPoly(b, [[32,38],[40,28],[48,38]], pur);
      }
    },

    mewtwo(b, back) {
      const lav = HD_PAL("#ffffff", "#ebe3f7", "#cfc2e0", "#a392bd", "#72618c");
      const pur = HD_PAL("#c88cff", "#9e5ce0", "#7a3bb8", "#542287", "#341259");
      // Sweeping thick purple psychic tail!
      hdTube(b, [[40,58],[58,64],[68,52],[66,34],[58,24]], 6, 4, pur);
      // Long powerful legs & 3-toed feet
      hdTube(b, [[32,52],[26,64],[24,72]], 6, 4, lav);
      hdTube(b, [[48,52],[54,64],[56,72]], 6, 4, lav);
      // Sleek torso + purple lower abdomen + breastplate
      hdEllipse(b, 40, 52, 11, 11, pur);
      hdEllipse(b, 40, 38, 10, 11, lav);
      // Slender arms + psychic fingertips
      hdTube(b, [[31,34],[18,40],[14,34]], 3, 3, lav);
      hdTube(b, [[49,34],[60,40],[64,34]], 3, 3, lav);
      // Neck tube + feline horned head!
      b.line(35, 24, 34, 32, "#a392bd"); b.line(45, 24, 46, 32, "#a392bd");
      hdFillPoly(b, [[32,16],[28,6],[36,13]], lav);
      hdFillPoly(b, [[48,16],[52,6],[44,13]], lav);
      hdEllipse(b, 40, 19, 10, 9, lav);
      if (!back) {
        hdEye(b, 33, 17, "#7a3bb8", true);
        hdEye(b, 43, 17, "#7a3bb8", true);
        // Subtle psychic aura glints
        b.px(12, 28, "#e09cff"); b.px(66, 28, "#e09cff");
      }
    },

    dragonite(b, back) {
      const org = HD_PAL("#ffd480", "#f5a94c", "#db842c", "#ad5c18", "#75380a");
      const crm = HD_PAL("#fff8d6", "#f2e2a6", "#d4bf7b", "#a89352", "#756330");
      const wng = HD_PAL("#6ee0c8", "#3db8a2", "#248c7d", "#166159", "#0c3d38");
      // Spread emerald-lined wings!
      hdFillPoly(b, [[28,36],[8,18],[12,44],[26,48]], wng);
      hdFillPoly(b, [[52,36],[72,18],[68,44],[54,48]], wng);
      b.line(28, 36, 8, 18, "#db842c"); b.line(52, 36, 72, 18, "#db842c");
      // Thick sweeping dragon tail
      hdTube(b, [[48,60],[64,62],[72,50]], 8, 3, org);
      // Sturdy body & cream striped belly
      hdEllipse(b, 30, 68, 8, 7, org); hdEllipse(b, 50, 68, 8, 7, org);
      hdEllipse(b, 40, 50, 17, 19, org);
      if (!back) {
        hdEllipse(b, 40, 52, 12, 15, crm);
        for (const by of [44, 50, 56, 62]) b.line(30, by, 50, by, "#a89352");
      }
      hdTube(b, [[26,44],[18,52]], 5, 4, org); hdTube(b, [[54,44],[62,52]], 5, 4, org);
      // Friendly dragon head, horn & curving antennae
      b.line(34, 18, 28, 8, "#f5a94c"); b.line(46, 18, 52, 8, "#f5a94c");
      hdFillPoly(b, [[38,17],[40,10],[42,17]], crm);
      hdEllipse(b, 40, 24, 12, 11, org);
      if (!back) {
        hdEllipse(b, 40, 29, 10, 6, org);
        hdEye(b, 32, 21, "#1c2233", false); hdEye(b, 44, 21, "#1c2233", false);
        b.line(34, 31, 46, 31, "#75380a");
      }
    },

    gyarados(b, back) {
      const blu = HD_PAL("#7cc8ff", "#489ce8", "#2a72c4", "#1b4d94", "#0f2e63");
      const crm = HD_PAL("#fff8cc", "#ebd98c", "#cfb65e", "#a38a3b", "#6e5a20");
      const red = HD_PAL("#ff8088", "#e83b44", "#b81d28", "#800f18", "#4d060b");
      // Coiling S-curve sea serpent body!
      hdTube(b, [[16,64],[28,70],[54,66],[66,52],[56,38],[34,42],[24,28],[38,22]], 9, 8, blu);
      hdTube(b, [[20,65],[30,69],[52,65],[62,52]], 5, 4, crm);
      // Back dorsal fins
      hdFillPoly(b, [[58,36],[68,26],[64,42]], crm);
      hdFillPoly(b, [[14,62],[8,52],[20,58]], crm);
      // Fierce horned dragon head!
      hdFillPoly(b, [[28,16],[24,4],[34,14]], blu);
      hdFillPoly(b, [[38,14],[40,3],[44,14]], blu);
      hdFillPoly(b, [[48,16],[54,5],[44,16]], blu);
      hdEllipse(b, 40, 22, 13, 11, blu);
      if (!back) {
        // Long whiskers
        b.line(26, 24, 12, 28, "#f0c83c"); b.line(54, 24, 68, 28, "#f0c83c");
        // Gaping crimson mouth + 4 sharp fangs!
        hdEllipse(b, 40, 27, 9, 6, red);
        b.rect(34, 23, 2, 4, "#ffffff"); b.rect(44, 23, 2, 4, "#ffffff");
        b.rect(36, 28, 2, 3, "#ffffff"); b.rect(42, 28, 2, 3, "#ffffff");
        hdEye(b, 30, 17, "#e83b44", true); hdEye(b, 45, 17, "#e83b44", true);
      }
    },

    lapras(b, back) {
      const blu = HD_PAL("#9ce0ff", "#64b8f0", "#3d8fd4", "#2664a3", "#163f6e");
      const crm = HD_PAL("#fff8d6", "#f0e2a8", "#d4bf7a", "#a89352", "#756330");
      const shl = HD_PAL("#dce0eb", "#b5bcc9", "#8c95a6", "#626a7a", "#3d424f");
      // Sweeping flippers
      hdEllipse(b, 20, 62, 13, 6, blu); hdEllipse(b, 60, 62, 13, 6, blu);
      // Body & bumpy gray shell
      hdEllipse(b, 42, 54, 22, 14, blu);
      hdEllipse(b, 48, 44, 18, 15, shl);
      for (const [bx, by] of [[42,36],[52,34],[58,42],[46,44],[54,48]]) hdEllipse(b, bx, by, 4, 4, shl);
      // Graceful long neck & head
      hdTube(b, [[28,50],[24,34],[26,20]], 7, 6, blu);
      if (!back) hdTube(b, [[25,52],[22,36],[23,24]], 4, 3, crm);
      hdEllipse(b, 25, 18, 10, 8, blu);
      hdFillPoly(b, [[24,11],[26,5],[29,11]], crm); // horn
      hdEllipse(b, 33, 18, 4, 4, blu); // curled ear
      if (!back) {
        hdEye(b, 18, 15, "#1c2233", false);
        b.line(16, 22, 24, 22, "#163f6e");
      }
    },

    onix(b, back) {
      const rck = HD_PAL("#e0e5f2", "#b3bac9", "#858d9e", "#5a6170", "#353945");
      const segs = [[62,62,7],[56,58,8],[46,60,9],[34,62,10],[22,56,10],[18,42,11],[26,28,12],[40,22,14]];
      for (const [sx, sy, sr] of segs) hdEllipse(b, sx, sy, sr, sr, rck);
      // Giant rock horn!
      hdFillPoly(b, [[36,12],[44,2],[46,14]], rck);
      if (!back) {
        hdEye(b, 31, 18, "#141622", true); hdEye(b, 43, 18, "#141622", true);
        b.rect(30, 28, 20, 3, "#353945");
        b.rect(33, 29, 3, 2, "#ffffff"); b.rect(44, 29, 3, 2, "#ffffff");
      }
    },

    articuno(b, back) {
      const ice = HD_PAL("#b8eeff", "#78c8f5", "#4898de", "#2a66ad", "#163d73");
      const bel = HD_PAL("#ffffff", "#eef7ff", "#cde4f7", "#99bce0", "#698cb3");
      const crst= HD_PAL("#64a6ff", "#3472d4", "#1f4da3", "#12306e", "#081a42");
      // Long flowing icy ribbon tail!
      hdTube(b, [[40,56],[54,66],[68,62],[74,48]], 5, 2, crst);
      // Wide majestic spread frost wings!
      hdFillPoly(b, [[34,36],[6,14],[10,36],[20,46],[32,46]], ice);
      hdFillPoly(b, [[46,36],[74,14],[70,36],[60,46],[48,46]], ice);
      // Body & fluffy ice-white chest
      hdEllipse(b, 40, 44, 12, 16, ice);
      if (!back) hdEllipse(b, 40, 44, 8, 12, bel);
      // 3-feather sapphire crest & head
      hdFillPoly(b, [[34,18],[28,6],[38,16]], crst);
      hdFillPoly(b, [[38,16],[40,4],[42,16]], crst);
      hdFillPoly(b, [[42,18],[52,6],[46,16]], crst);
      hdEllipse(b, 40, 22, 9, 9, ice);
      if (!back) {
        hdEye(b, 33, 20, "#b8283e", true); hdEye(b, 43, 20, "#b8283e", true);
        hdFillPoly(b, [[37,25],[43,25],[40,30]], HD_PAL("#d0d8e6","#9aa4b5","#6e788a","#495061","#2a2f3b"));
      }
      // Talons
      b.line(34, 60, 32, 68, "#6e788a"); b.line(46, 60, 48, 68, "#6e788a");
    },

    zapdos(b, back) {
      const yel = HD_PAL("#fff78c", "#ffe033", "#e8b814", "#b88609", "#7d5604");
      const blk = HD_PAL("#52576b", "#343847", "#1f222e", "#12141c", "#08090e");
      // Jagged thunder wings (black underlayer + gold spiky overlayer)!
      hdFillPoly(b, [[32,38],[4,16],[16,28],[6,38],[20,44],[12,52],[34,48]], blk);
      hdFillPoly(b, [[34,36],[8,14],[18,26],[10,34],[22,40],[34,44]], yel);
      hdFillPoly(b, [[48,38],[76,16],[64,28],[74,38],[60,44],[68,52],[46,48]], blk);
      hdFillPoly(b, [[46,36],[72,14],[62,26],[70,34],[58,40],[46,44]], yel);
      // Spiky tail
      hdFillPoly(b, [[34,54],[40,72],[46,54]], yel);
      // Body & spiky crown head
      hdEllipse(b, 40, 44, 13, 14, yel);
      hdFillPoly(b, [[30,22],[26,10],[35,18],[40,6],[45,18],[54,10],[50,22]], yel);
      hdEllipse(b, 40, 24, 9, 8, yel);
      if (!back) {
        hdEye(b, 33, 21, "#141622", true); hdEye(b, 43, 21, "#141622", true);
        hdFillPoly(b, [[37,26],[43,26],[40,36]], HD_PAL("#f5c26b","#d99538","#ad6c1c","#7a480d","#4d2a05"));
      }
      b.line(35, 58, 33, 68, "#ad6c1c"); b.line(45, 58, 47, 68, "#ad6c1c");
    },

    moltres(b, back) {
      const gld = HD_PAL("#fff08a", "#ffd042", "#e8a020", "#b87010", "#7d4506");
      const flm = HD_PAL("#fff480", "#ff9e2c", "#e8481c", "#b81d14", "#750d08");
      // Blazing phoenix flame wings!
      hdFillPoly(b, [[32,38],[6,12],[14,28],[4,36],[18,46],[32,48]], flm);
      hdFillPoly(b, [[48,38],[74,12],[66,28],[76,36],[62,46],[48,48]], flm);
      // Flaming tail
      hdFillPoly(b, [[34,54],[28,72],[40,66],[52,72],[46,54]], flm);
      // Golden body & long neck
      hdEllipse(b, 40, 46, 12, 14, gld);
      hdTube(b, [[40,34],[40,22]], 6, 5, gld);
      // Flaming head crest!
      hdFillPoly(b, [[34,18],[32,4],[40,12],[48,4],[46,18]], flm);
      hdEllipse(b, 40, 22, 8, 8, gld);
      if (!back) {
        hdEye(b, 34, 20, "#141622", true); hdEye(b, 43, 20, "#141622", true);
        hdFillPoly(b, [[37,24],[43,24],[40,34]], HD_PAL("#ff9e66","#e86838","#b8441c","#82280c","#4d1404"));
      }
    },

    persian(b, back) {
      const crm = HD_PAL("#fffdf0", "#f5ebd0", "#decfa8", "#b8a57a", "#85724c");
      const dk  = HD_PAL("#6e5e46", "#4d4130", "#332a1e", "#1f1912", "#120e0a");
      // Long graceful curled feline tail!
      hdTube(b, [[52,54],[66,46],[70,32],[62,24]], 4, 3, crm);
      // Sleek seated cat body, graceful neck & slender paws
      hdEllipse(b, 44, 54, 16, 13, crm);
      hdTube(b, [[34,35],[40,46]], 5, 6, crm);
      hdTube(b, [[32,54],[26,68]], 5, 4, crm); hdTube(b, [[42,56],[40,69]], 5, 4, crm);
      hdEllipse(b, 54, 64, 7, 6, crm);
      // Cat ears (dark rim) & sleek feline head!
      hdFillPoly(b, [[22,22],[18,10],[30,18]], dk); hdFillPoly(b, [[23,20],[20,13],[28,18]], crm);
      hdFillPoly(b, [[46,22],[50,10],[38,18]], dk); hdFillPoly(b, [[45,20],[48,13],[40,18]], crm);
      hdEllipse(b, 34, 28, 13, 11, crm);
      if (!back) {
        // Iconic ruby forehead gem!
        hdEllipse(b, 34, 21, 3, 4, HD_PAL("#ffb3be","#f04258","#c91e36","#8a0f22","#540612"));
        hdEye(b, 25, 25, "#3a4254", true); hdEye(b, 39, 25, "#3a4254", true);
        // Whiskers!
        b.line(21, 30, 12, 28, "#85724c"); b.line(21, 33, 12, 34, "#85724c");
        b.line(47, 30, 56, 28, "#85724c"); b.line(47, 33, 56, 34, "#85724c");
        b.px(34, 31, "#d97a88"); b.line(31, 34, 37, 34, "#85724c");
      }
    },

    pidgeot(b, back) {
      const brn = HD_PAL("#d9a878", "#b88252", "#8f5f36", "#664020", "#422710");
      const crm = HD_PAL("#fff8e0", "#f2e3bc", "#d6c190", "#ad9768", "#7a6640");
      const red = HD_PAL("#ff8890", "#eb4654", "#c42434", "#8c1422", "#590912");
      const gld = HD_PAL("#fff48c", "#f5d242", "#d4a61c", "#9e750c", "#664804");
      // Majestic spread feathered wings!
      hdFillPoly(b, [[32,38],[6,18],[8,40],[24,52],[34,48]], brn);
      hdFillPoly(b, [[10,36],[26,48],[30,42]], crm);
      hdFillPoly(b, [[48,38],[74,18],[72,40],[56,52],[46,48]], brn);
      hdFillPoly(b, [[70,36],[54,48],[50,42]], crm);
      // Crimson tail feathers
      hdFillPoly(b, [[34,54],[28,72],[40,68],[52,72],[46,54]], red);
      // Proud chest & body
      hdEllipse(b, 40, 46, 13, 15, brn);
      if (!back) hdEllipse(b, 40, 46, 10, 12, crm);
      // Long flowing crimson-and-gold head crest!
      hdFillPoly(b, [[34,18],[46,6],[64,12],[54,22]], red);
      hdFillPoly(b, [[36,16],[48,10],[58,15],[48,20]], gld);
      hdEllipse(b, 38, 24, 10, 9, brn);
      if (!back) {
        hdEye(b, 31, 21, "#141622", true); hdEye(b, 42, 21, "#141622", true);
        hdFillPoly(b, [[35,26],[41,26],[38,32]], HD_PAL("#ffe0b8","#e8b080","#c48252","#945a32","#5e3418"));
      }
      b.line(35, 60, 33, 68, "#c48252"); b.line(45, 60, 47, 68, "#c48252");
    },
  };

  function getSprite(id, back = false) {
    const key = id + (back ? "_back" : "_front");
    if (cache.has(key)) return cache.get(key);
    const HI_RES = new Set(["charizard","articuno","zapdos","moltres","mewtwo","dragonite","dragonair","arcanine","rapidash","magmar","aerodactyl","omastar","kabutops","nidoking","gengar","machamp","vaporeon","jolteon","flareon","tentacruel","golduck","golem","poliwrath","electabuzz","tauros","pinsir","chansey","ditto","fearow","clefable","parasect","persian","doduo","dodrio","seel","starmie","staryu","raichu","voltorb","magnemite","magneton","koffing","dugtrio","vileplume","victreebel","tangela","eevee","gastly","haunter","gyarados","snorlax","weezing","scyther","lapras","alakazam","rhydon","dratini","porygon","exeggutor"]);
    const size = (HD_SPRITES[id] || HI_RES.has(id)) ? 80 : 40;
    const b = Pixel.createBuffer(size, size);
    if (HD_SPRITES[id]) { HD_SPRITES[id](b, back); b.outline("#141622"); }
    else drawSpecies(b, id, back);
    if (b.renderEffect) redrawAnimations.set(key, b.renderEffect);
    cache.set(key, b.canvas);
    return b.canvas;
  }

  // Subtle glint on Starmie's central gem; only the front has a visible core.
  function getBattleSprite(id, back, time) {
    const base = getSprite(id, back);
    if (id === "charizard" || id === "alakazam") {
      const frame = Math.floor(Math.max(0, time || 0) / (id === "charizard" ? 0.13 : 0.4)) % 4;
      if (!frame) return base;
      const key = id + (back ? "_back_anim_" : "_front_anim_") + frame;
      if (!cache.has(key)) {
        const b = Pixel.createBuffer(80, 80);
        redrawAnimations.get(id + (back ? "_back" : "_front"))(b, frame);
        cache.set(key, b.canvas);
      }
      return cache.get(key);
    }
    if (id !== "starmie" || back) return base;
    const phase = ((time || 0) % 2.4) / 2.4;
    const frame = phase > 0.70 && phase < 0.76 ? 1 : phase >= 0.76 && phase < 0.84 ? 2 : phase >= 0.84 && phase < 0.90 ? 1 : 0;
    if (!frame) return base;
    const key = "starmie_glint_" + frame;
    if (cache.has(key)) return cache.get(key);
    const b = Pixel.createBuffer(base.width, base.height);
    const c = Math.floor((base.width - 1) / 2);
    b.ctx.drawImage(base, 0, 0);
    const put=(x,y,col)=>b.px(c+x,c+y,col);
    for(const [x,y] of [[-2,-4],[-3,-3],[-4,-2],[-2,-5]]) put(x,y,"#ffb3d2");
    for(const [x,y] of [[0,0],[1,0],[0,1],[1,1],[-1,0],[0,-1]]) put(x,y,"#ff6fa5");
    if(frame===2) {
      for(let i=-6;i<=-1;i++)put(i,-4,"#ffffff");
      for(let i=-6;i<=-1;i++)put(-4,i,"#ffffff");
      put(-2,-4,"#ffe6f3");
      put(-4,-1,"#ffe6f3");
      for(const [x,y] of [[-1,-1],[-1,1],[1,-1],[1,1],[2,0],[0,2]])put(x,y,"#ff83b0");
      put(0,0,"#ffb6d5");
    }
    cache.set(key,b.canvas);
    return b.canvas;
  }

  function getPokeball(frame = 0) {
    const key = "pball_" + frame;
    if (cache.has(key)) return cache.get(key);
    const b = Pixel.createBuffer(16, 16);
    const ox = frame === 1 ? -1 : frame === 2 ? 1 : 0;
    b.circle(8 + ox, 8, 6, "#141622");
    b.circle(8 + ox, 8, 5, "#f2f5fa");
    b.rect(3 + ox, 3, 10, 5, "#e83b44");
    b.px(6 + ox, 4, "#ff99a0"); b.px(5 + ox, 5, "#ff99a0");
    b.rect(2 + ox, 7, 12, 2, "#141622");
    b.circle(8 + ox, 8, 2, "#141622");
    b.rect(7 + ox, 7, 2, 2, frame === 3 ? "#ffe047" : "#ffffff");
    cache.set(key, b.canvas);
    return b.canvas;
  }

  function getBoulderBadge() {
    if (cache.has("badge_boulder")) return cache.get("badge_boulder");
    const b = Pixel.createBuffer(16, 16);
    // Octagonal silver-stone Boulder Badge!
    b.rect(5, 2, 6, 12, "#8c95a6");
    b.rect(2, 5, 12, 6, "#8c95a6");
    b.rect(4, 3, 8, 10, "#b8c1d4");
    b.rect(3, 4, 10, 8, "#b8c1d4");
    b.rect(5, 4, 6, 8, "#e6ecf7");
    b.rect(4, 5, 8, 6, "#e6ecf7");
    b.rect(6, 5, 4, 4, "#ffffff");
    b.outline("#1c2233");
    cache.set("badge_boulder", b.canvas);
    return b.canvas;
  }

  function getCascadeBadge() {
    if (cache.has("badge_cascade")) return cache.get("badge_cascade");
    const b = Pixel.createBuffer(16, 16);
    // Teardrop sapphire Cascade Badge!
    b.ellipse(8, 10, 5, 5, "#2b70d6");
    b.ellipse(8, 9, 4, 4, "#4ea8ff");
    b.line(8, 2, 5, 8, "#4ea8ff"); b.line(8, 2, 11, 8, "#4ea8ff");
    b.rect(7, 4, 2, 5, "#a3e0ff"); b.px(7, 6, "#ffffff");
    b.outline("#141a2e");
    cache.set("badge_cascade", b.canvas);
    return b.canvas;
  }


  function getThunderBadge() {
    if (cache.has("badge_thunder")) return cache.get("badge_thunder");
    const b = Pixel.createBuffer(16, 16);
    // 8-point golden sunburst Thunder Badge!
    b.circle(8, 8, 5, "#d99b1e");
    b.circle(8, 8, 4, "#ffd93b");
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      b.line(8, 8, Math.round(8 + Math.cos(a) * 6), Math.round(8 + Math.sin(a) * 6), "#ffe866");
    }
    b.circle(8, 8, 2, "#fff8c4");
    b.px(7, 7, "#ffffff");
    b.outline("#2e1e08");
    cache.set("badge_thunder", b.canvas);
    return b.canvas;
  }


  function getRainbowBadge() {
    if (cache.has("badge_rainbow")) return cache.get("badge_rainbow");
    const b = Pixel.createBuffer(16, 16);
    // 8-petal flower Rainbow Badge!
    const cols = ["#e84848","#f29638","#ffe047","#59bd59","#4ea8ff","#7746b8","#eb659e","#52c7b8"];
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      b.circle(Math.round(8 + Math.cos(a) * 4), Math.round(8 + Math.sin(a) * 4), 2, cols[i]);
    }
    b.circle(8, 8, 3, "#ffd93b");
    b.px(7, 7, "#ffffff");
    b.outline("#1c2233");
    cache.set("badge_rainbow", b.canvas);
    return b.canvas;
  }


  function getSoulBadge() {
    if (cache.has("badge_soul")) return cache.get("badge_soul");
    const b = Pixel.createBuffer(16, 16);
    // Magenta-crimson faceted heart Soul Badge!
    b.circle(5, 6, 3, "#b82468"); b.circle(11, 6, 3, "#b82468");
    for (let y = 7; y <= 13; y++) {
      const w = Math.max(1, 13 - y);
      b.rect(8 - w, y, w * 2, 1, "#d93b84");
    }
    b.circle(5, 6, 2, "#ff69b4"); b.circle(11, 6, 2, "#e84a94");
    b.rect(6, 8, 4, 3, "#ff8ac5");
    b.px(4, 5, "#ffffff"); b.px(5, 4, "#ffd6eb");
    b.outline("#141622");
    cache.set("badge_soul", b.canvas);
    return b.canvas;
  }

  function getMarshBadge() {
    if (cache.has("badge_marsh")) return cache.get("badge_marsh");
    const b = Pixel.createBuffer(16, 16);
    // Golden concentric psychic emblem Marsh Badge!
    b.circle(8, 8, 6, "#b88414");
    b.circle(8, 8, 5, "#e6b830");
    b.circle(8, 8, 4, "#ffe066");
    b.circle(8, 8, 3, "#b88414");
    b.circle(8, 8, 2, "#fff2a8");
    b.px(6, 5, "#ffffff"); b.px(8, 8, "#d99b1e");
    b.outline("#141622");
    cache.set("badge_marsh", b.canvas);
    return b.canvas;
  }

  function getVolcanoBadge() {
    if (cache.has("badge_volcano")) return cache.get("badge_volcano");
    const b = Pixel.createBuffer(16, 16);
    // Fiery crimson-orange flame Volcano Badge!
    b.ellipse(8, 10, 5, 4, "#b81d24");
    b.ellipse(8, 9, 4, 4, "#e83b2b");
    b.rect(6, 3, 4, 6, "#ff6e2b");
    b.rect(7, 2, 2, 3, "#ffd94a");
    b.ellipse(8, 10, 2, 2, "#ffe066");
    b.px(7, 8, "#ffffff");
    b.outline("#141622");
    cache.set("badge_volcano", b.canvas);
    return b.canvas;
  }

  function getEarthBadge() {
    if (cache.has("badge_earth")) return cache.get("badge_earth");
    const b = Pixel.createBuffer(16, 16);
    // Emerald green feathered leaf Earth Badge!
    for (let y = 2; y <= 13; y++) {
      const half = y < 5 ? y - 1 : y < 11 ? 4 : 14 - y;
      b.rect(8 - half, y, half * 2 + 1, 1, "#267339");
      if (half > 1) b.rect(8 - half + 1, y, half * 2 - 1, 1, "#45b058");
    }
    b.line(8, 3, 8, 14, "#1a4f27");
    b.line(6, 5, 8, 7, "#8ee898");
    b.line(5, 8, 8, 10, "#8ee898");
    b.px(6, 4, "#d4ffda");
    b.outline("#141622");
    cache.set("badge_earth", b.canvas);
    return b.canvas;
  }

  
  function getItemIcon(itemId) {
    const key = "item_icon_" + itemId;
    if (cache.has(key)) return cache.get(key);
    const b = Pixel.createBuffer(16, 16);
    const id = String(itemId || "").toLowerCase();

    if (id.includes("ball")) {
      const top = id.includes("master") ? "#7d3cb5" : id.includes("ultra") ? "#2d3242" : id.includes("great") ? "#3474d4" : id.includes("safari") ? "#5c8c48" : "#e0343e";
      const hi  = id.includes("master") ? "#b878f0" : id.includes("ultra") ? "#f0c83c" : id.includes("great") ? "#78b4ff" : id.includes("safari") ? "#8ec474" : "#ff7880";
      b.circle(8, 8, 5, "#f5f4eb");
      for (let y = 3; y <= 7; y++) for (let x = 3; x <= 13; x++) {
        if ((x - 8) * (x - 8) + (y - 8) * (y - 8) <= 25) b.px(x, y, top);
      }
      b.rect(5, 4, 3, 2, hi);
      if (id.includes("great")) { b.px(4, 5, "#e0343e"); b.px(11, 5, "#e0343e"); }
      if (id.includes("master")) { b.px(5, 5, "#ff70b8"); b.px(11, 5, "#ff70b8"); }
      if (id.includes("ultra")) { b.rect(7, 3, 2, 4, "#f0c83c"); }
      b.rect(3, 8, 11, 1, "#141622");
      b.rect(7, 7, 3, 3, "#141622"); b.px(8, 8, "#ffffff");
    } else if (id.includes("potion") || id.includes("restore") || id.includes("elixir")) {
      const col = id.includes("full") ? "#42b878" : id.includes("max") ? "#3b82e0" : id.includes("hyper") ? "#e85490" : id.includes("super") ? "#e86842" : "#9654d4";
      const hi  = id.includes("full") ? "#8cf0b4" : id.includes("max") ? "#8cc4ff" : id.includes("hyper") ? "#ff9ec4" : id.includes("super") ? "#ffad8a" : "#c896ff";
      b.rect(6, 2, 4, 2, "#8c96a8"); // spray nozzle
      b.rect(5, 4, 6, 2, "#d8e0ed");
      b.rect(4, 6, 8, 8, col);
      b.rect(5, 7, 2, 6, hi);
      b.rect(6, 9, 4, 3, "#f7f5eb"); // label
    } else if (id.includes("antidote") || id.includes("paralyze") || id.includes("burn") || id.includes("awaken") || id.includes("ice_heal") || id.includes("full_heal")) {
      const col = id.includes("anti") ? "#a048c4" : id.includes("para") ? "#e6b830" : id.includes("burn") ? "#48a8e0" : id.includes("awaken") ? "#48c4b8" : "#e85d75";
      b.rect(6, 2, 4, 3, "#e8edf5");
      b.ellipse(8, 10, 4, 4, col);
      b.px(6, 8, "#ffffff"); b.px(7, 8, "#ffffff");
    } else if (id.includes("revive")) {
      // Golden crystal star
      b.line(8, 2, 8, 13, "#ffe066"); b.line(3, 8, 13, 8, "#ffe066");
      b.circle(8, 8, 3, "#f0b824"); b.px(7, 7, "#ffffff");
    } else if (id.startsWith("tm") || id.startsWith("hm")) {
      const col = id.startsWith("hm") ? "#3b88e0" : "#d95b5b";
      const hi  = id.startsWith("hm") ? "#8cd4ff" : "#ff9ea6";
      b.circle(8, 8, 5, col);
      b.rect(5, 5, 3, 2, hi);
      b.circle(8, 8, 2, "#e8edf5"); b.px(8, 8, "#1c2233");
    } else if (id.includes("stone")) {
      const col = id.includes("fire") ? "#e85432" : id.includes("water") ? "#3b92e8" : id.includes("thunder") ? "#e8c42c" : id.includes("leaf") ? "#48b054" : "#8e7cc4";
      b.ellipse(8, 8, 4, 5, col);
      b.rect(6, 5, 2, 3, "#ffffff");
    } else if (id.includes("bike") || id.includes("bicycle")) {
      b.circle(4, 11, 2, "#384254"); b.circle(12, 11, 2, "#384254");
      b.line(4, 11, 8, 7, "#e0343e"); b.line(8, 7, 12, 11, "#e0343e");
      b.line(7, 5, 10, 5, "#ffe066");
    } else if (id.includes("flute")) {
      b.line(3, 12, 12, 3, "#e8c454"); b.line(4, 12, 13, 3, "#fff0a8");
      b.px(6, 9, "#1c2233"); b.px(8, 7, "#1c2233"); b.px(10, 5, "#1c2233");
    } else if (id.includes("rod")) {
      b.line(3, 13, 12, 3, "#9e6b3b"); b.line(12, 3, 13, 11, "#c4e4ff");
      b.px(13, 11, "#e0343e");
    } else if (id.includes("rope")) {
      b.ellipse(8, 8, 5, 4, "#c99b5e"); b.ellipse(8, 8, 2, 2, "#7a5832");
      b.px(6, 6, "#f0d49c");
    } else if (id.includes("key") || id.includes("ticket") || id.includes("voucher") || id.includes("card")) {
      b.rect(3, 5, 10, 7, "#f0c83c"); b.rect(4, 6, 8, 2, "#fff2a8");
      b.rect(5, 9, 5, 1, "#9e6e14");
    } else if (id.includes("fossil") || id.includes("amber")) {
      b.ellipse(8, 8, 5, 5, id.includes("amber") ? "#e89e2c" : "#b8a890");
      b.ellipse(7, 7, 3, 3, id.includes("amber") ? "#ffe066" : "#dfd4c0");
    } else if (id.includes("water") || id.includes("soda") || id.includes("lemonade")) {
      const col = id.includes("soda") ? "#e04854" : id.includes("lemon") ? "#f0d040" : "#5cb8f0";
      b.rect(5, 3, 6, 10, col); b.rect(6, 4, 2, 8, "#ffffff"); b.rect(5, 2, 6, 1, "#c4ccd9");
    } else if (id.includes("candy")) {
      b.circle(8, 8, 4, "#4aa8f0"); b.px(6, 6, "#ffffff");
      b.rect(2, 7, 2, 3, "#7cc8ff"); b.rect(12, 7, 2, 3, "#7cc8ff");
    } else {
      // Default key/misc item satchel icon
      b.rect(4, 5, 8, 8, "#c98b4a"); b.rect(5, 6, 6, 2, "#f0be7a");
      b.rect(7, 8, 2, 2, "#ffe066");
    }
    b.outline("#141622");
    cache.set(key, b.canvas);
    return b.canvas;
  }

  function registerHDSprites(map) {
    Object.assign(HD_SPRITES, map);
    for (const k of Object.keys(map)) { cache.delete(k + "_front"); cache.delete(k + "_back"); }
  }
  const hdHelpers = { HD_PAL, hdFillPoly, hdEllipse, hdTube, hdEye, hdFlame };
  return { getSprite, getBattleSprite, getPokeball, getItemIcon, getBoulderBadge, getCascadeBadge, getThunderBadge, getRainbowBadge, getSoulBadge, getMarshBadge, getVolcanoBadge, getEarthBadge, registerHDSprites, hdHelpers };
})();
