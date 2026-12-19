// Kerstprenten als beloning: zelf getekend in SVG (werkt offline, geen auteursrecht).
// Elke prent is 400 x 300 en vult zijn vak (slice).
(function(){
  let seed = 7;
  const r = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const sneeuw = (n, kleur='#fff') => { seed = 11; let s=''; for(let i=0;i<n;i++) s += `<circle cx="${(r()*400).toFixed(0)}" cy="${(r()*300).toFixed(0)}" r="${(1+r()*2.5).toFixed(1)}" fill="${kleur}" opacity="${(.5+r()*.5).toFixed(2)}"/>`; return s; };
  const sterren = n => { seed = 3; let s=''; for(let i=0;i<n;i++) s += `<circle cx="${(r()*400).toFixed(0)}" cy="${(r()*170).toFixed(0)}" r="${(.6+r()*1.4).toFixed(1)}" fill="#fff8d0"/>`; return s; };
  const ster5 = (cx, cy, R, kleur) => { let p=''; for(let i=0;i<10;i++){ const a=Math.PI/5*i-Math.PI/2, rr=i%2?R*.45:R; p+=`${(cx+rr*Math.cos(a)).toFixed(1)},${(cy+rr*Math.sin(a)).toFixed(1)} `; } return `<polygon points="${p}" fill="${kleur}"/>`; };
  const cadeau = (x, y, w, h, kl, lint) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${kl}"/><rect x="${x+w/2-4}" y="${y}" width="8" height="${h}" fill="${lint}"/><rect x="${x}" y="${y+h/3}" width="${w}" height="7" fill="${lint}"/><path d="M${x+w/2} ${y} q-14 -16 -18 -2 q4 6 18 2 q14 -16 18 -2 q-4 6 -18 2" fill="${lint}"/>`;
  const svg = (inhoud, defs='') => `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inhoud}</svg>`;

  const P = [];

  // 1. Kerstboom met lichtjes en cadeautjes
  P.push({naam:'De kerstboom', svg: () => {
    const lampjes = [[200,92],[184,112],[214,118],[170,142],[198,150],[228,146],[156,180],[186,188],[218,184],[246,178],[146,218],[176,226],[208,228],[240,222],[262,214]]
      .map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="6" fill="${['#ff4d4d','#ffd54a','#5ab0ff','#ff8ad8','#7dff8a'][i%5]}"/><circle cx="${x}" cy="${y}" r="11" fill="${['#ff4d4d','#ffd54a','#5ab0ff','#ff8ad8','#7dff8a'][i%5]}" opacity=".25"/>`).join('');
    return svg(`<rect width="400" height="300" fill="url(#lucht1)"/>${sterren(40)}
      <path d="M0 250 Q100 230 200 245 T400 240 V300 H0Z" fill="#eef6ff"/>
      <rect x="188" y="240" width="24" height="26" fill="#7a4a24"/>
      <polygon points="200,70 262,150 138,150" fill="#1f8a45"/><polygon points="200,105 282,200 118,200" fill="#1b7a3d"/><polygon points="200,145 300,248 100,248" fill="#176a35"/>
      <path d="M150 150 Q200 170 250 150 M132 200 Q200 225 268 200" stroke="#ffd54a" stroke-width="3" fill="none"/>
      ${lampjes}${ster5(200,66,20,'#ffd54a')}
      ${cadeau(106,244,50,36,'#e53935','#ffd54a')}${cadeau(250,250,44,30,'#3f7fe0','#ffffff')}${cadeau(162,256,36,26,'#8e44ad','#7dff8a')}
      ${sneeuw(60)}`,
      `<linearGradient id="lucht1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1d4a"/><stop offset="1" stop-color="#3b5ba8"/></linearGradient>`);
  }});

  // 2. Sneeuwman
  P.push({naam:'De sneeuwman', svg: () => svg(`<rect width="400" height="300" fill="url(#lucht2)"/>${sterren(30)}
    <circle cx="330" cy="60" r="28" fill="#fff6c8"/><circle cx="342" cy="52" r="26" fill="url(#lucht2)"/>
    <path d="M0 220 Q120 190 220 215 T400 205 V300 H0Z" fill="#f4f9ff"/><path d="M0 250 Q140 235 260 255 T400 250 V300 H0Z" fill="#e2edf9"/>
    <circle cx="200" cy="232" r="52" fill="#fff"/><circle cx="200" cy="160" r="38" fill="#fff"/><circle cx="200" cy="102" r="28" fill="#fff"/>
    <rect x="172" y="52" width="56" height="10" rx="3" fill="#222"/><rect x="180" y="18" width="40" height="38" rx="4" fill="#222"/><rect x="180" y="44" width="40" height="8" fill="#e53935"/>
    <circle cx="190" cy="96" r="4" fill="#222"/><circle cx="210" cy="96" r="4" fill="#222"/><polygon points="200,104 232,112 200,113" fill="#ff8c1a"/>
    <path d="M186 116 q14 8 28 0" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M172 128 Q200 142 228 128 L230 138 Q200 152 170 138Z" fill="#e53935"/><rect x="214" y="134" width="14" height="38" rx="4" fill="#e53935"/>
    <circle cx="200" cy="152" r="4" fill="#222"/><circle cx="200" cy="170" r="4" fill="#222"/><circle cx="200" cy="222" r="5" fill="#222"/><circle cx="200" cy="244" r="5" fill="#222"/>
    <path d="M164 150 L118 118 M128 125 l-10 -14 M236 150 L284 120 M272 127 l12 -12" stroke="#6b4423" stroke-width="5" stroke-linecap="round"/>
    ${sneeuw(70)}`,
    `<linearGradient id="lucht2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2a5e"/><stop offset="1" stop-color="#7b8fe0"/></linearGradient>`)});

  // 3. De kerstman
  P.push({naam:'De kerstman', svg: () => svg(`<rect width="400" height="300" fill="#c62828"/>${sneeuw(50,'#ffcdd2')}
    <path d="M110 120 Q200 -20 300 110 Q330 70 340 40" fill="none"/>
    <path d="M118 128 Q170 10 290 70 Q330 90 336 120 L300 124 Q200 60 140 132Z" fill="#e53935"/>
    <circle cx="340" cy="128" r="20" fill="#fff"/>
    <ellipse cx="200" cy="168" rx="70" ry="64" fill="#ffd3b0"/>
    <path d="M110 170 Q120 300 200 290 Q280 300 290 170 Q270 220 200 222 Q130 220 110 170Z" fill="#fff"/>
    <circle cx="125" cy="196" r="22" fill="#fff"/><circle cx="275" cy="196" r="22" fill="#fff"/><circle cx="150" cy="250" r="26" fill="#fff"/><circle cx="250" cy="250" r="26" fill="#fff"/><circle cx="200" cy="268" r="28" fill="#fff"/>
    <rect x="108" y="118" width="184" height="34" rx="17" fill="#fff"/>
    <circle cx="176" cy="172" r="7" fill="#2d2d2d"/><circle cx="224" cy="172" r="7" fill="#2d2d2d"/><circle cx="178" cy="170" r="2.5" fill="#fff"/><circle cx="226" cy="170" r="2.5" fill="#fff"/>
    <path d="M160 156 q16 -10 30 -2 M210 154 q14 -8 30 2" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"/>
    <circle cx="160" cy="192" r="10" fill="#ff9e9e" opacity=".7"/><circle cx="240" cy="192" r="10" fill="#ff9e9e" opacity=".7"/>
    <ellipse cx="200" cy="192" rx="13" ry="11" fill="#ff8a80"/>
    <path d="M200 205 Q178 200 160 214 Q182 222 200 212 Q218 222 240 214 Q222 200 200 205Z" fill="#fff"/>
    <path d="M186 226 q14 10 28 0" stroke="#b71c1c" stroke-width="4" fill="none" stroke-linecap="round"/>`)});

  // 4. Peperkoekhuisje
  P.push({naam:'Het peperkoekhuisje', svg: () => svg(`<rect width="400" height="300" fill="url(#lucht4)"/>${sneeuw(40)}
    <path d="M0 250 Q200 232 400 250 V300 H0Z" fill="#fff"/>
    <rect x="110" y="140" width="180" height="120" fill="#c47a3a"/>
    <polygon points="90,150 200,60 310,150" fill="#8a4b1f"/>
    <path d="M90 150 q12 14 24 0 q12 14 24 0 q12 14 24 0 q12 14 24 0 q12 14 24 0 q12 14 24 0 q12 14 24 0 q12 14 24 0 q12 14 24 0 L310 150" fill="#fff"/>
    <path d="M200 60 L90 150 M200 60 L310 150" stroke="#fff" stroke-width="8" stroke-linecap="round"/>
    <rect x="178" y="196" width="44" height="64" rx="22" fill="#6b3410"/><circle cx="212" cy="230" r="4" fill="#ffd54a"/>
    <rect x="126" y="170" width="38" height="34" rx="4" fill="#ffe08a" stroke="#fff" stroke-width="5"/><rect x="236" y="170" width="38" height="34" rx="4" fill="#ffe08a" stroke="#fff" stroke-width="5"/>
    ${[[130,236,'#e53935'],[156,244,'#43a047'],[250,236,'#3f7fe0'],[276,244,'#e53935'],[200,110,'#e53935'],[170,132,'#ffd54a'],[230,132,'#43a047']].map(([x,y,k])=>`<circle cx="${x}" cy="${y}" r="8" fill="${k}" stroke="#fff" stroke-width="3"/>`).join('')}
    <g transform="translate(320 200)"><rect x="-4" y="0" width="8" height="60" fill="#fff"/><path d="M-4 0 a14 14 0 0 1 28 0 v8 h-8 v-8 a6 6 0 0 0 -12 0Z" fill="#fff"/><path d="M-4 10 l8 -6 M-4 26 l8 -6 M-4 42 l8 -6" stroke="#e53935" stroke-width="4"/></g>
    <g transform="translate(60 210)"><rect x="-4" y="0" width="8" height="50" fill="#fff"/><path d="M-4 0 a14 14 0 0 1 28 0 v8 h-8 v-8 a6 6 0 0 0 -12 0Z" fill="#fff"/><path d="M-4 10 l8 -6 M-4 26 l8 -6" stroke="#43a047" stroke-width="4"/></g>`,
    `<linearGradient id="lucht4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8bbd0"/><stop offset="1" stop-color="#fff3e0"/></linearGradient>`)});

  // 5. Open haard met kousen
  P.push({naam:'De open haard', svg: () => {
    let stenen=''; for(let y=0;y<300;y+=24) for(let x=(y/24%2)*30-30;x<400;x+=60) stenen+=`<rect x="${x+2}" y="${y+2}" width="56" height="20" rx="2" fill="#a83c32"/>`;
    const kous=(x,k)=>`<path d="M${x} 112 h28 v44 q0 14 -14 18 l-22 6 q-12 2 -12 -10 q0 -10 10 -12 l10 -4Z" fill="${k}"/><rect x="${x-4}" y="104" width="36" height="14" rx="5" fill="#fff"/>`;
    return svg(`<rect width="400" height="300" fill="#7e2a22"/>${stenen}
      <rect x="40" y="86" width="320" height="22" rx="4" fill="#5d3a1a"/>
      <rect x="70" y="108" width="260" height="192" fill="#3e2723"/><path d="M110 300 V190 Q200 120 290 190 V300Z" fill="#1a1a1a"/>
      <path d="M150 290 Q140 240 175 210 Q170 245 195 250 Q190 200 225 180 Q222 230 245 240 Q262 220 255 200 Q290 245 250 290Z" fill="#ff7a1a"/>
      <path d="M175 290 Q170 255 195 238 Q195 262 210 262 Q208 232 230 220 Q236 260 248 290Z" fill="#ffd54a"/>
      <rect x="140" y="284" width="120" height="14" rx="6" fill="#6b4423"/>
      ${kous(96,'#e53935')}${kous(156,'#43a047')}${kous(276,'#3f7fe0')}
      <path d="M40 86 Q120 104 200 86 Q280 104 360 86" stroke="#2e7d32" stroke-width="10" fill="none"/>
      ${[70,130,200,270,330].map((x,i)=>`<circle cx="${x}" cy="${i%2?96:92}" r="6" fill="${['#ffd54a','#e53935','#ffd54a','#e53935','#ffd54a'][i]}"/>`).join('')}
      ${cadeau(300,250,48,40,'#ffd54a','#e53935')}`);
  }});

  // 6. Kerstballen
  P.push({naam:'De kerstballen', svg: () => {
    const bal=(x,y,R,k1,k2)=>`<line x1="${x}" y1="0" x2="${x}" y2="${y-R-8}" stroke="#d4af37" stroke-width="2"/><rect x="${x-9}" y="${y-R-10}" width="18" height="12" rx="2" fill="#d4af37"/>
      <circle cx="${x}" cy="${y}" r="${R}" fill="${k1}"/><path d="M${x-R} ${y} q${R} ${R*.4} ${2*R} 0" stroke="${k2}" stroke-width="5" fill="none"/><path d="M${x-R*.9} ${y+R*.3} q${R*.9} ${R*.4} ${R*1.8} 0" stroke="${k2}" stroke-width="3" fill="none" stroke-dasharray="4 6"/>
      <ellipse cx="${x-R*.38}" cy="${y-R*.42}" rx="${R*.22}" ry="${R*.13}" fill="#fff" opacity=".7" transform="rotate(-35 ${x-R*.38} ${y-R*.42})"/>`;
    return svg(`<rect width="400" height="300" fill="#0f3d2a"/>
      ${[...Array(18)].map((_,i)=>`<path d="M${i*24-20} 0 L${i*24+30} 60" stroke="#1d6b45" stroke-width="7" stroke-linecap="round"/><path d="M${i*24+10} 0 L${i*24-30} 50" stroke="#24804f" stroke-width="5" stroke-linecap="round"/>`).join('')}
      ${bal(90,170,52,'#e53935','#ffd54a')}${bal(210,210,62,'#3f7fe0','#ffffff')}${bal(325,150,46,'#ffd54a','#e53935')}
      ${ster5(150,70,10,'#ffd54a')}${ster5(270,250,12,'#ffd54a')}${ster5(360,250,8,'#fff')}${ster5(40,260,9,'#fff')}
      ${sneeuw(40)}`);
  }});

  // 7. Kerstdorp
  P.push({naam:'Het kerstdorp', svg: () => {
    const huis=(x,w,h,k)=>`<rect x="${x}" y="${250-h}" width="${w}" height="${h}" fill="${k}"/><polygon points="${x-8},${250-h} ${x+w/2},${250-h-w*.6} ${x+w+8},${250-h}" fill="#fff"/>
      <rect x="${x+w*.18}" y="${250-h+14}" width="${w*.24}" height="${w*.24}" fill="#ffd54a"/><rect x="${x+w*.58}" y="${250-h+14}" width="${w*.24}" height="${w*.24}" fill="#ffd54a"/><rect x="${x+w*.38}" y="${250-h*.45}" width="${w*.24}" height="${h*.45}" fill="#5d3a1a"/>`;
    return svg(`<rect width="400" height="300" fill="url(#lucht7)"/>${sterren(50)}
      <circle cx="70" cy="60" r="26" fill="#fff6c8"/>
      <path d="M0 200 Q100 150 200 190 T400 170 V300 H0Z" fill="#2c3e74"/>
      ${huis(30,60,60,'#c0392b')}${huis(110,70,80,'#2e86de')}
      <rect x="200" y="120" width="44" height="130" fill="#e0c9a6"/><polygon points="192,120 222,60 252,120" fill="#fff"/><rect x="214" y="140" width="16" height="22" rx="8" fill="#ffd54a"/><rect x="212" y="210" width="20" height="40" rx="10" fill="#5d3a1a"/><line x1="222" y1="40" x2="222" y2="62" stroke="#ffd54a" stroke-width="3"/><line x1="214" y1="48" x2="230" y2="48" stroke="#ffd54a" stroke-width="3"/>
      ${huis(266,58,64,'#27ae60')}${huis(336,56,76,'#8e44ad')}
      <path d="M0 246 Q200 236 400 246 V300 H0Z" fill="#fff"/>
      ${[[20,262],[180,270],[380,262]].map(([x,y])=>`<polygon points="${x},${y-40} ${x+16},${y} ${x-16},${y}" fill="#1f8a45"/>`).join('')}
      ${sneeuw(80)}`,
      `<linearGradient id="lucht7" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1438"/><stop offset="1" stop-color="#3a4f9a"/></linearGradient>`);
  }});

  // 8. Rendier
  P.push({naam:'Het rendier', svg: () => svg(`<rect width="400" height="300" fill="#2e7d32"/>${sneeuw(60)}
    <path d="M150 110 Q120 60 130 20 M135 70 Q100 60 92 34 M132 44 Q150 30 150 10" stroke="#6b4423" stroke-width="10" fill="none" stroke-linecap="round"/>
    <path d="M250 110 Q280 60 270 20 M265 70 Q300 60 308 34 M268 44 Q250 30 250 10" stroke="#6b4423" stroke-width="10" fill="none" stroke-linecap="round"/>
    <ellipse cx="130" cy="130" rx="26" ry="14" fill="#a0522d" transform="rotate(-25 130 130)"/><ellipse cx="270" cy="130" rx="26" ry="14" fill="#a0522d" transform="rotate(25 270 130)"/>
    <ellipse cx="200" cy="170" rx="72" ry="80" fill="#a0522d"/><ellipse cx="200" cy="222" rx="50" ry="38" fill="#d2a679"/>
    <circle cx="172" cy="152" r="12" fill="#fff"/><circle cx="228" cy="152" r="12" fill="#fff"/><circle cx="174" cy="154" r="7" fill="#222"/><circle cx="226" cy="154" r="7" fill="#222"/><circle cx="176" cy="151" r="2.5" fill="#fff"/><circle cx="228" cy="151" r="2.5" fill="#fff"/>
    <circle cx="200" cy="205" r="22" fill="#e53935"/><circle cx="192" cy="198" r="7" fill="#ff8a80"/>
    <path d="M182 240 q18 12 36 0" stroke="#5d3a1a" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M140 262 Q200 290 260 262 L262 280 Q200 306 138 280Z" fill="#e53935"/><circle cx="200" cy="288" r="10" fill="#ffd54a"/>`)});


  // Prenten die Julien aanleverde (staan in de map img/). Ze komen eerst in het album.
  const FOTO = (bestand, naam, bg) => ({naam, svg: () => `<div style="width:100%;height:100%;background:${bg};display:flex;align-items:center;justify-content:center"><img src="img/${bestand}.jpg" alt="${naam}" style="max-width:100%;max-height:100%;object-fit:contain;display:block"></div>`});
  P.length = 0; // enkel de eigen afbeeldingen, geen tekeningen
  P.push(
    FOTO('hond-en-kat','Hond en kat in de sneeuw','#1b1b1b'),
    FOTO('kat-haard','Het poesje bij de haard','#1b1b1b'),
    FOTO('puppy-cadeau','Het puppy met het cadeau','#1b1b1b'),
    FOTO('puppy-boom','Het puppy bij de kerstboom','#1b1b1b'),
    FOTO('kat-cadeau','Het poesje in het cadeau','#1b1b1b'),
    FOTO('puppy','Het kerstpuppy','#080b1c'),
    FOTO('pinguin','De pinguïn','#ffffff'),
    FOTO('kerstman','De vrolijke kerstman','#8bd1cf'),
    FOTO('vrolijke-kerstboom','De lachende kerstboom','#ffffff'),
    FOTO('kerstvos','Het kerstvosje','#263e46'),
    FOTO('hond-sjaal','Het hondje met de sjaal','#ffffff'),
    FOTO('kerstvriendjes','De kerstvriendjes','#ffe3cb')
  );
  window.PRENTEN = P;
})();
