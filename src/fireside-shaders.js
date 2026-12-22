/* Shaders for the fireside room: materials painted on the GPU, the room light, the fire and the lens. */

const NOISE = `
uint ih(uint x){ x^=x>>16; x*=0x7feb352dU; x^=x>>15; x*=0x846ca68bU; x^=x>>16; return x; }
float h2(vec2 p){ ivec2 i=ivec2(p); return float(ih(uint(i.x)+ih(uint(i.y)+77u))>>8)/16777215.; }
float vn(vec2 p, vec2 per){ vec2 i=floor(p), f=p-i; f=f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(h2(mod(i,per)),h2(mod(i+vec2(1.,0.),per)),f.x),mix(h2(mod(i+vec2(0.,1.),per)),h2(mod(i+vec2(1.),per)),f.x),f.y); }
float fb(vec2 p, vec2 per, int o){ float a=.5,s=0.,n=0.; for(int i=0;i<o;i++){ s+=a*vn(p,per); n+=a; p*=2.; per*=2.; a*=.5; } return s/n; }
vec3 wor(vec2 p, vec2 per){ vec2 i=floor(p), f=p-i; float a=9.,b=9.,id=0.; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y), c=mod(i+g,per); vec2 o=vec2(h2(c),h2(c+vec2(311.,97.))); float d=length(g+o-f); if(d<a){ b=a; a=d; id=h2(c+vec2(57.,5.)); } else if(d<b) b=d; } return vec3(a,b,id); }
`;

/* Each surface gives albedo, roughness and height for one repeating tile. */
export const SURFACES = {
  stone: `void surf(vec2 u,out vec3 a,out float r,out float h){
    float big=fb(u*4.,vec2(4.),5), mid=fb(u*13.,vec2(13.),4), fine=fb(u*64.,vec2(64.),3);
    float rid=1.-abs(fb(u*7.,vec2(7.),4)*2.-1.); float pit=smoothstep(.72,.86,fb(u*38.,vec2(38.),2));
    float strat=fb(vec2(u.x*5.,u.y*26.),vec2(5.,26.),3);
    h=big*.5+mid*.36+fine*.16+rid*.24+strat*.16-pit*.08;
    a=mix(vec3(.27,.235,.2),vec3(.62,.54,.45),smoothstep(.2,.8,big*.45+mid*.35+strat*.2));
    a=mix(a,vec3(.53,.4,.28),smoothstep(.54,.76,fb(u*5.,vec2(5.),4))*.6);
    a=mix(a,vec3(.33,.34,.34),smoothstep(.56,.75,fb(u*6.,vec2(6.),4))*.55);
    a*=.72+.56*fine; a*=1.-pit*.14; r=.78+.16*fine; }`,
  wood: `void surf(vec2 u,out vec3 a,out float r,out float h){
    float w=fb(vec2(u.x*3.,u.y*5.),vec2(3.,5.),4); float bump=0.,dark=0.;
    for(int i=0;i<3;i++){ vec2 k=vec2(.17+.33*float(i),fract(.31+.41*float(i))); vec2 d=u-k; d-=floor(d+.5); d.x*=.42; float q=dot(d,d)*900.; float z=i==1?.6:1.; bump+=exp(-q*.35)*1.7*z; dark+=exp(-q*2.6)*z*.9; }
    float g=u.y*13.+w*2.5+bump; float s=fract(g); float ring=smoothstep(0.,.72,s)*(1.-smoothstep(.86,1.,s));
    float fib=vn(vec2(u.x*14.,u.y*420.),vec2(14.,420.))*.6+vn(vec2(u.x*40.,u.y*190.),vec2(40.,190.))*.4;
    float pore=smoothstep(.77,.95,vn(vec2(u.x*26.,u.y*330.),vec2(26.,330.)));
    float ck=fb(vec2(u.x*4.,u.y*21.),vec2(4.,21.),3); float crack=smoothstep(.016,.0,abs(ck-.5))*smoothstep(.55,.7,fb(vec2(u.x*3.,u.y*4.),vec2(3.,4.),2));
    a=mix(vec3(.7,.485,.3),vec3(.48,.295,.165),ring*.72); a*=.78+.4*fib; a*=1.-pore*.35; a=mix(a,vec3(.13,.07,.035),clamp(dark,0.,1.)*.88); a*=1.-crack*.8; a*=.82+.36*w;
    h=.5+(1.-ring)*.12+fib*.2-pore*.16-crack*.9-dark*.1+w*.12; r=.5+.22*ring+.14*fib; }`,
  pine: `void surf(vec2 u,out vec3 a,out float r,out float h){ // a peeled log: 2 m long, once around
    float w=fb(vec2(u.x*4.,u.y*3.),vec2(4.,3.),4), kd=0.,kr=0.,sw=0.;
    for(int i=0;i<7;i++){ float f=float(i); vec2 k=vec2(h2(vec2(f,3.)),h2(vec2(f,8.))), d=u-k; d-=floor(d+.5); d*=vec2(2.,.74); float z=.011+.013*h2(vec2(f,21.)); d.x*=.72; float q=length(d)/z; kd+=smoothstep(1.,.72,q)*(.55+.45*smoothstep(.45,.8,q)); kr+=smoothstep(1.9,1.,q)*smoothstep(.8,1.05,q); sw+=exp(-q*q*.12)*sign(d.y)*.012; }
    float y=u.y+sw; float fib=vn(vec2(u.x*22.,y*300.),vec2(22.,300.))*.55+vn(vec2(u.x*60.,y*150.),vec2(60.,150.))*.45, str=fb(vec2(u.x*3.,y*34.),vec2(3.,34.),4);
    float ck=0.; for(int i=0;i<6;i++){ float f=float(i); float c=h2(vec2(f,41.))+.035*(fb(vec2(u.x*5.+f*7.,f+.5),vec2(5.,64.),3)-.5), d=y-c; d=abs(d-floor(d+.5)); float at=h2(vec2(f,55.)), e=abs(fract(u.x-at+.5)-.5), l=.13+.24*h2(vec2(f,60.)); float t=smoothstep(l,l*.35,e); ck=max(ck,t*smoothstep(.0052*t+.0007,.0008,d)); }
    float fine=smoothstep(.014,.0,abs(fb(vec2(u.x*7.,y*46.),vec2(7.,46.),2)-.5))*smoothstep(.5,.7,fb(u*vec2(5.,6.),vec2(5.,6.),2));
    float skin=smoothstep(.56,.68,fb(vec2(u.x*9.,y*7.),vec2(9.,7.),4))*smoothstep(.35,.6,str);
    a=mix(vec3(.66,.47,.285),vec3(.5,.32,.175),smoothstep(.3,.72,str*.7+w*.3)); a*=.72+.54*fib; a=mix(a,vec3(.33,.2,.11),skin*.36); a=mix(a,a*vec3(.62,.5,.42),clamp(kr,0.,1.)*.8); a=mix(a,vec3(.2,.105,.05),clamp(kd,0.,1.)*.85); a*=(1.-ck*.88)*(1.-fine*.5)*(.86+.28*w);
    h=.55+fib*.1+str*.16+w*.12+skin*.05+kd*.12-ck*.85-fine*.22; r=.6+.18*fib; }`,
  bark: `void surf(vec2 u,out vec3 a,out float r,out float h){
    vec2 q=vec2(u.x*5.,u.y*12.)+vec2(0.,1.4*(fb(u*6.,vec2(6.),3)-.5)); vec3 w=wor(q,vec2(5.,12.)); float e=smoothstep(.02,.34,w.y-w.x);
    float f=fb(vec2(u.x*20.,u.y*44.),vec2(20.,44.),4), b=fb(u*5.,vec2(5.),3);
    h=e*.72+f*.42; a=mix(vec3(.075,.05,.036),vec3(.34,.25,.185),e*(.35+.8*f)); a=mix(a,vec3(.44,.42,.38),smoothstep(.55,.8,b)*e*.5); a*=.75+.5*w.z; r=.92; }`,
  end: `void surf(vec2 u,out vec3 a,out float r,out float h){
    vec2 d=u-.5; d+=(vec2(fb(u*4.,vec2(4.),3),fb(u.yx*4.,vec2(4.),3))-.5)*.06; float l=length(d), an=atan(d.y,d.x);
    float g=l*26.+1.3*fb(u*3.,vec2(3.),2); float s=fract(g); float ring=smoothstep(0.,.75,s)*(1.-smoothstep(.85,1.,s));
    float c=0.; for(int i=0;i<5;i++){ float t=float(i)*1.31+.4; float da=abs(mod(an-t+.13*sin(l*30.+t)+3.14159,6.28318)-3.14159)*l; c+=smoothstep(.0075,.001,da)*smoothstep(.02,.09,l)*smoothstep(.46,.24+.05*float(i),l); }
    float n=fb(u*70.,vec2(70.),3); a=mix(vec3(.82,.62,.41),vec3(.55,.35,.19),ring*.7); a=mix(a,vec3(.48,.27,.15),smoothstep(.2,.05,l)*.55); a*=.75+.45*n; a*=1.-clamp(c,0.,1.)*.75; a=mix(a,vec3(.12,.075,.045),smoothstep(.43,.475,l)); h=.6-ring*.12+n*.25-clamp(c,0.,1.)*.8; r=.88; }`,
  char: `void surf(vec2 u,out vec3 a,out float r,out float h){
    vec2 q=vec2(u.x*9.,u.y*13.)+1.1*vec2(fb(u*5.,vec2(5.),3)-.5,fb(u.yx*5.,vec2(5.),3)-.5); vec3 w=wor(q,vec2(9.,13.)), v=wor(q*2.,vec2(18.,26.));
    float e=smoothstep(.0,.3,w.y-w.x), e2=smoothstep(.0,.25,v.y-v.x), f=fb(u*48.,vec2(48.),3), ash=smoothstep(.5,.72,fb(u*6.,vec2(6.),4));
    h=e*.62+e2*.2+f*.22; a=mix(vec3(.012,.011,.011),vec3(.062,.054,.049),f*e); a=mix(a,vec3(.4,.38,.36),ash*e*.42*f*1.5); r=mix(.62,.95,ash); }`,
  // stocking stitch: columns of nested V loops
  knit: `void surf(vec2 u,out vec3 a,out float r,out float h){
    vec2 g=u*vec2(10.,13.); float x=fract(g.x)-.5, ax=abs(x)*2.; float y=fract(g.y+ax*.62); float n=fb(u*60.,vec2(60.),2);
    float strand=sqrt(max(0.,1.-pow(abs(ax-.5)/.52,2.))), loop=sqrt(max(0.,1.-pow(abs(y-.5)/.56,2.)));
    float ply=.5+.5*sin((y*1.4+ax*1.6)*12.566); h=strand*loop*.9+ply*.07+n*.1; float o=smoothstep(.1,.75,strand*loop); a=vec3(.42+.62*o)*(.85+.3*n); r=.95; }`,
  // one thick plait on a purl ground per tile
  cable: `void surf(vec2 u,out vec3 a,out float r,out float h){
    float n=fb(u*50.,vec2(50.),3); vec2 g=u*vec2(14.,18.); vec2 q=vec2(fract(g.x+.5*floor(mod(g.y,2.)))-.5,fract(g.y)-.5); float purl=sqrt(max(0.,1.-dot(q*vec2(1.7,2.1),q*vec2(1.7,2.1)))); h=.18+purl*.17;
    for(int k=0;k<3;k++){ float ph=u.y*12.566+float(k)*2.0944, cx=.5+.155*sin(ph), z=cos(ph)*.5+.5, d=(u.x-cx)/.115; if(abs(d)<1.){ float ro=sqrt(1.-d*d); float st=fract(u.y*18.+abs(d)*.7); float ply=.55+.45*sqrt(max(0.,1.-pow(abs(st-.5)/.55,2.))); h=max(h,.32+z*.26+ro*.36*ply); } }
    { float d=abs(fract(u.x+.5)-.5)/.075; if(d<1.){ float ro=sqrt(1.-d*d), st=fract(u.y*18.+d*.6), ply=.55+.45*sqrt(max(0.,1.-pow(abs(st-.5)/.55,2.))); h=max(h,.24+ro*.38*ply); } }
    h+=n*.07; a=vec3(.68+.34*smoothstep(.15,.85,h))*(.84+.32*n); r=.96; }`,
  fleece: `void surf(vec2 u,out vec3 a,out float r,out float h){ vec3 w=wor(u*22.+2.*vec2(fb(u*9.,vec2(9.),2)),vec2(22.)); float n=fb(u*70.,vec2(70.),3); h=(1.-w.x)*.7+n*.4; a=vec3(.62+.4*h)*(.86+.28*n); r=1.; }`,
  leather: `void surf(vec2 u,out vec3 a,out float r,out float h){
    vec3 w=wor(u*46.,vec2(46.)); float e=smoothstep(.0,.28,w.y-w.x), b=fb(u*4.,vec2(4.),5), c=abs(fb(u*6.,vec2(6.),4)-.5), wr=smoothstep(.03,0.,c)*smoothstep(.45,.7,fb(u.yx*3.,vec2(3.),2));
    h=e*.34+b*.3-wr*.5; a=mix(vec3(.2,.075,.032),vec3(.47,.2,.09),smoothstep(.25,.75,b)); a*=.7+.35*e; a*=1.-wr*.45; r=mix(.36,.55,b)+.12*(1.-e); }`,
  linen: `void surf(vec2 u,out vec3 a,out float r,out float h){ vec2 g=u*70.; vec2 f=fract(g)-.5; float o=mod(floor(g.x)+floor(g.y),2.); float t=o>.5?cos(f.x*3.1416)*(.7+.3*cos(f.y*6.28)):cos(f.y*3.1416)*(.7+.3*cos(f.x*6.28)); float n=fb(vec2(u.x*35.,u.y*8.),vec2(35.,8.),3), m=fb(u*30.,vec2(30.),2); h=t*.7+m*.2; a=vec3(.66+.32*t)*(.8+.4*n); r=.95; }`,
  plaid: `float bnd(float x,float c,float w){ return smoothstep(w,w*.8,abs(x-c)); }
    vec3 st(float v){ vec3 C=vec3(.5,.035,.04); C=mix(C,vec3(.03,.1,.06),bnd(v,.25,.13)); C=mix(C,vec3(.82,.72,.55),bnd(v,.25,.014)); C=mix(C,vec3(.03,.03,.035),bnd(v,.62,.035)+bnd(v,.8,.035)); return mix(C,vec3(.75,.52,.2),bnd(v,.71,.012)); }
    void surf(vec2 u,out vec3 a,out float r,out float h){ vec2 g=u*92.; float tw=fract((g.x+g.y)*.25); float n=fb(u*50.,vec2(50.),3); vec2 q=fract(u*2.); a=mix(st(q.x),st(q.y),step(.5,tw)*.7+.15)*(.75+.5*n); h=abs(tw-.5)*.9+n*.35; r=.96; }`,
  // a hand-knotted rug: every knot takes one colour
  rug: `float dm(vec2 p,float s){ return abs(p.x)+abs(p.y)-s; }
    void surf(vec2 u,out vec3 a,out float r,out float h){ vec2 k=vec2(300.,200.); vec2 c=(floor(u*k)+.5)/k; vec2 p=(c-.5)*vec2(3.,2.);
      vec3 red=vec3(.31,.045,.04),cream=vec3(.74,.62,.44),ink=vec3(.045,.07,.075),gold=vec3(.6,.36,.13),green=vec3(.06,.15,.09); vec2 b=vec2(1.5,1.)-abs(p); float e=min(b.x,b.y); a=red;
      vec2 cell=floor(p/.4+.5); vec2 g=p-cell*.4; float id=mod(cell.x+cell.y+20.,2.);
      float d=dm(g,.155); if(d<0.) a=id>.5?ink:green; if(abs(d)<.012) a=gold; float s=max(min(min(abs(g.x),abs(g.y)),min(abs(g.x-g.y),abs(g.x+g.y))*.72)-.006,length(g)-.105); if(s<.0) a=cream; if(dm(g,.022)<0.) a=red;
      vec2 g2=p-(floor(p/.4)+.5)*.4; if(dm(g2,.035)<0.) a=gold; if(dm(g2,.016)<0.) a=ink;
      if(e<.23){ a=ink; float t=b.x<b.y?p.y:p.x; float q=abs(fract(t/.16)-.5)*.16; float m=e-.125; if(abs(m)+q<.06) a=cream; if(abs(m)+q<.034) a=red; } if(e<.045||abs(e-.235)<.014||abs(e-.205)<.006) a=gold; if(e<.03) a=red;
      vec2 f=fract(u*k)-.5; float n=fb(u*vec2(210.,140.),vec2(210.,140.),2), w=fb(u*vec2(6.,4.),vec2(6.,4.),4); a*=(.62+.62*n)*(.78+.42*w); h=(1.-dot(f,f)*2.2)*.5+n*.6; r=1.; }`,
  // four wrapping papers side by side
  gift: `void surf(vec2 u,out vec3 a,out float r,out float h){ float c=floor(u.x*4.); vec2 p=vec2(fract(u.x*4.),u.y); h=.5+.06*fb(u*8.,vec2(8.),3); r=.42;
      vec2 g=fract(p*6.)-.5; vec2 i=floor(p*6.); float an=atan(g.y,g.x), l=length(g), o=mod(i.x+i.y,2.);
      if(c<.5){ a=vec3(.55,.028,.04); float arm=abs(sin(an*3.))*l; float s=max(arm-.022,l-.32); bool tw=abs(l-.2)<.018&&arm<.075; if(s<0.||tw) a=vec3(.86,.8,.68); }
      else if(c<1.5){ a=vec3(.045,.15,.09); float t=fract(p.x*7.); a=mix(a,vec3(.72,.52,.22),smoothstep(.42,.44,t)*smoothstep(.58,.56,t)); a=mix(a,vec3(.02,.075,.045),smoothstep(.08,.1,t)*smoothstep(.3,.28,t)*.8); }
      else if(c<2.5){ a=vec3(.6,.42,.25)*(.8+.35*fb(u*60.,vec2(60.),3)); r=.85; if(o>.5&&l<.2+.05*cos(an*5.)) a=vec3(.86,.8,.7); }
      else { a=vec3(.82,.76,.64); vec2 t=g+vec2(0.,.1); float tr=max(abs(t.x)*1.5+t.y-.28,-t.y-.12); if(o>.5&&tr<0.) a=vec3(.05,.17,.1); if(o<.5&&l<.09) a=vec3(.6,.03,.04); } }`,
  // open pages: lines too small to read, and a winter picture
  page: `void surf(vec2 u,out vec3 a,out float r,out float h){ h=.5+.1*fb(u*30.,vec2(30.),2); r=.9; a=vec3(.96); float s=u.x<.5?0.:1.; vec2 p=vec2(fract(u.x*2.),u.y); vec2 m=smoothstep(vec2(.11,.09),vec2(.112,.092),p)*smoothstep(vec2(.89,.91),vec2(.888,.908),p);
      float ln=p.y*32.; float w=vn(vec2(p.x*22.+floor(ln)*7.,floor(ln)),vec2(999.)); float ink=step(.3,w)*smoothstep(.28,.4,fract(ln))*smoothstep(.78,.66,fract(ln))*m.x*m.y; ink*=step(p.x,.89-.3*step(.8,h2(vec2(floor(ln),s)))); if(s<.5&&p.y<.45&&p.y>.09){ ink=0.; vec2 q=p-vec2(.5,.27); if(m.x>.5) a=mix(vec3(.62,.24,.17),vec3(.2,.3,.36),smoothstep(-.1,.12,q.y+.05*sin(q.x*14.))); } a*=1.-ink*.62; }`,
  plain: `void surf(vec2 u,out vec3 a,out float r,out float h){ float n=fb(u*16.,vec2(16.),4); h=n*.4; a=vec3(.86+.28*n); r=.8; }`,
};
export const surfaceFrag = (body) => `
precision highp float; precision highp int;
layout(location=0) out vec4 o0; layout(location=1) out vec4 o1; in vec2 vUv;
${NOISE}
${body}
void main(){ vec3 a; float r,h; surf(vUv,a,r,h); o0=vec4(sqrt(clamp(a,0.,1.)),r); o1=vec4(h); }`;
// second pass, shared by all: the slope of the painted height
export const RELIEF = `precision highp float; precision highp sampler2D; layout(location=0) out vec4 o0; layout(location=1) out vec4 o1; in vec2 vUv; uniform sampler2D tC,tH;
void main(){ ivec2 s=textureSize(tH,0), p=ivec2(vUv*vec2(s)); int d=max(1,s.x/1024); o0=texelFetch(tC,p,0); float h=texelFetch(tH,p,0).r; vec2 g=vec2(h-texelFetch(tH,ivec2((p.x+d)%s.x,p.y),0).r,h-texelFetch(tH,ivec2(p.x,(p.y+d)%s.y),0).r)*float(s.x)/float(d)*.02; o1=vec4(clamp(g*.5+.5,0.,1.),clamp(h*.7,0.,1.),1.); }`;
export const FS_VERT = 'out vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }';

/* ---------------- light shared by everything indoors ---------------- */
const LIGHT = `
uniform vec3 uFire, uFireC, uGlowC, uSkyC, uLampC; uniform float uShadow, uLean, uAmb, uTime; uniform vec4 uWin;
vec3 env(vec3 P, vec3 R, float rough){ // what a shiny thing sees: window, fire, warm dark room
  vec3 c=uLampC*.05*(.6+.4*R.y)+uGlowC*.02;
  float soft=.04+rough*1.5;
  if(R.z<-.01){ float t=max(-P.z/R.z,0.); vec2 q=(P+R*t).xy; float s=soft*max(t,.3)*.8;
    vec2 a=smoothstep(uWin.xy-s,uWin.xy+s,q)*(1.-smoothstep(uWin.zw-s,uWin.zw+s,q)); c+=uSkyC*.85*a.x*a.y; }
  vec3 D=uFire-P; float t=max(dot(D,R),0.); float d=length(D-R*t); float s=.14+soft*t*.55; c+=uFireC*.95*exp(-d*d/(s*s))*(.02/(s*s)); // the flames as a blurred ball
  return c; }
vec3 shade(vec3 P, vec3 N, vec3 G, vec3 V, vec3 alb, float rough, float metal, float cav, vec4 A, float lamp, float sheen, float wrap){
  float vis=mix(A.x,A.y,.5+.5*uLean); vis=mix(1.,vis,uShadow);
  vec3 D=uFire-P; float d2=dot(D,D); vec3 L=D/sqrt(d2);
  float ndl=max(0.,(dot(N,L)+wrap)/(1.+wrap));
  vec3 fire=uFireC*ndl*vis/(d2+.2);
  float rel=clamp(1.+dot(N-G,normalize(vec3(uFire.x-P.x,.6,1.2)))*.9,.35,1.6);
  vec3 W=normalize(vec3((uWin.x+uWin.z)*.5,(uWin.y+uWin.w)*.5,0.)-P); float sk=clamp(1.+dot(N-G,W)*1.3,.2,2.);
  vec3 ind=uGlowC*A.z*rel*uAmb+uSkyC*A.w*sk+uLampC*lamp*rel;
  vec3 E=fire+ind*mix(1.,cav,.6);
  vec3 F0=mix(vec3(.04),alb,metal); vec3 col=alb*(1.-metal)*E;
  vec3 H=normalize(L+V); float nh=max(dot(N,H),0.), nv=max(dot(N,V),.03), al=rough*rough; al=min(1.,al+.12/(sqrt(d2)+.3)); float a2=al*al, q=nh*nh*(a2-1.)+1.;
  float gv=1./(max(ndl,.02)*(2.-al)+nv*(2.-al)+.1); vec3 fr=F0+(1.-F0)*pow(1.-max(dot(H,V),0.),5.);
  col+=fire*fr*a2/(q*q)*gv*.55;
  vec3 R=reflect(-V,N); vec3 fe=F0+(max(vec3(1.-rough),F0)-F0)*pow(1.-nv,5.); float occ=mix(1.,cav,.7)*(.25+.75*max(vis,.2));
  col+=env(P,R,rough)*fe*occ*mix(.6,1.,metal);
  col+=alb*sheen*pow(1.-nv,3.)*(E*.9+.2*uFireC*vis/(d2+.2));
  return col; }
`;
export const ROOM_VERT = `
in vec4 aCol; in vec4 aA; in float aB; out vec3 vP; centroid out vec3 vN; centroid out vec2 vU; centroid out vec4 vC,vA; centroid out float vB;
#ifdef SWAY
uniform float uTime;
#endif
void main(){ vec3 p=position; vC=aCol;
#ifdef SWAY
  float s=floor(p.x*3.3); p.x+=aCol.w*.02*sin(uTime*.8+s*1.9)*(1.+.4*sin(uTime*.23+s)); p.z+=aCol.w*.012*sin(uTime*1.05+s*2.7);
#endif
  vP=p; vN=normal; vU=uv; vA=aA; vB=aB; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
export const ROOM_FRAG = `
precision highp float; in vec3 vP; centroid in vec3 vN; centroid in vec2 vU; centroid in vec4 vC,vA; centroid in float vB; layout(location=0) out vec4 oC;
uniform sampler2D tA,tB; uniform vec2 uRep; uniform vec4 uMat; uniform float uSheen,uWrap; uniform vec4 uScale;
${LIGHT}
void main(){
  vec3 G=normalize(vN)*(gl_FrontFacing?1.:-1.), V=normalize(cameraPosition-vP); vec2 u=vU*uRep;
  vec4 a=texture(tA,u); vec3 b=texture(tB,u).xyz; vec3 alb=a.rgb*a.rgb*vC.rgb; float rough=clamp(a.a*uMat.y,.06,1.);
  vec3 N=G; { vec3 dx=dFdx(vP), dy=dFdy(vP); vec2 ux=dFdx(u), uy=dFdy(u); vec3 T=cross(dy,G)*ux.x+cross(G,dx)*uy.x, B=cross(dy,G)*ux.y+cross(G,dx)*uy.y; float m=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-20)); vec2 g=(b.xy-.5)*2.*uMat.x; N=normalize(G+(T*g.x+B*g.y)*m); }
  if(dot(N,V)<.02) N=normalize(N+V*(.03-dot(N,V)));
  vec4 A=vA*vA; A.z*=uScale.x; A.w*=uScale.y; float lamp=vB*vB*uScale.z; float cav=smoothstep(0.,.55,b.z);
#ifdef CHAR
  alb*=.42;
#endif
  vec3 col=shade(vP,N,G,V,alb,rough,uMat.z,cav,A,lamp,uSheen,uWrap);
#ifdef CHAR
  { float br=.62+.38*sin(uTime*.7+vP.x*19.+7.*b.z)*sin(uTime*1.13+vP.y*23.+vP.z*15.); float crack=smoothstep(.4,.05,b.z)*smoothstep(.3,.75,.5+.5*sin(vP.x*31.+4.*sin(vP.y*37.))*sin(vP.z*41.+vP.y*29.)); float ht=vC.w*vC.w; float hot=clamp(crack*ht*1.5+pow(ht,2.2)*.24*(.4+1.2*b.z),0.,1.)*br;
    col+=mix(vec3(1.4,.1,.008),vec3(3.6,1.05,.17),smoothstep(.15,.8,hot))*hot*2.3*uFireC.r*.16; }
#endif
#ifdef EMBER
  { float br=.62+.38*sin(uTime*.8+5.*sin(vP.x*31.)+vP.z*43.+vP.y*60.); float ht=vC.w; float hot=ht*br*(.62+.75*smoothstep(.6,.15,b.z)); float ash=smoothstep(.35,.9,G.y)*smoothstep(.45,.62,b.z);
    col+=mix(vec3(1.3,.085,.006),vec3(3.9,1.15,.19),smoothstep(.3,1.,hot))*hot*hot*(1.-ash*.75)*2.4*uFireC.r*.16; }
#endif
#ifdef WAX
  col+=uLampC*alb*(vC.w*vC.w*2.1)*vec3(1.,.55,.24)*2.2;
#endif
#ifdef GLOW
  col=vC.rgb*uLampC*2.1;
#endif
#ifdef STAR
  col=col*1.2+vec3(1.,.6,.2)*uLampC*1.7*(.7+.5*max(dot(G,V),0.));
#endif
  oC=vec4(min(col,vec3(24.)),1.); }`;

export const CLOCK_VERT = 'out vec3 vP,vN; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; vN=mat3(modelMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*p; }';
export const CLOCK_FRAG = `precision highp float; in vec3 vP,vN; layout(location=0) out vec4 oC; uniform vec3 uTint;
${LIGHT}
void main(){ vec3 N=normalize(vN), V=normalize(cameraPosition-vP); if(dot(N,V)<0.) N=-N; oC=vec4(uTint*(uLampC*.16+uGlowC*.02+uFireC*.012)*(.7+.3*N.y)+env(vP,reflect(-V,N),.3)*uTint*.6,1.); }`;

/* ---- needles, berries, bulbs and baubles ---- */
export const NEEDLE_VERT = `
in vec4 iP; in vec4 iD; in vec4 iA; in vec2 iB; out vec3 vP,vN; out vec4 vA; out float vB,vT,vK;
void main(){ vec3 d=iD.xyz, s=normalize(cross(abs(d.y)>.93?vec3(1.,0.,0.):vec3(0.,1.,0.),d)), t=cross(d,s); float c=cos(iD.w), q=sin(iD.w); vec3 x=s*c+t*q, y=t*c-s*q; mat3 M=mat3(x,y,d);
  vP=iP.xyz+M*(position*iP.w); vN=M*normal; vA=iA; vB=iB.x; vT=iB.y; vK=uv.x; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`;
export const NEEDLE_FRAG = `
precision highp float; in vec3 vP,vN; in vec4 vA; in float vB,vT,vK; layout(location=0) out vec4 oC; uniform vec4 uScale;
${LIGHT}
void main(){ vec3 V=normalize(cameraPosition-vP), N=normalize(vN); if(dot(N,V)<0.) N=-N; vec3 alb=mix(vec3(.028,.062,.03),vec3(.075,.16,.062),vK)*vT*1.25; if(vK<-.5) alb=vec3(.12,.075,.04);
  vec4 A=vA*vA; A.z*=uScale.x; A.w*=uScale.y; oC=vec4(shade(vP,N,N,V,alb,.46,0.,.55+.45*clamp(vK,0.,1.),A,vB*vB*uScale.z,.25,.45),1.); }`;
export const BALL_VERT = `
in vec4 iP; in vec4 iD; in vec4 iA; in vec2 iB; out vec3 vP,vN,vC; out vec4 vA; out float vB,vG;
void main(){ vP=iP.xyz+position*iP.w; vN=normal; vC=iD.xyz; vG=iD.w; vA=iA; vB=iB.x; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`;
export const BALL_FRAG = `
precision highp float; in vec3 vP,vN,vC; in vec4 vA; in float vB,vG; layout(location=0) out vec4 oC; uniform vec4 uScale; uniform float uKind;
${LIGHT}
void main(){ vec3 V=normalize(cameraPosition-vP), N=normalize(vN); vec4 A=vA*vA; A.z*=uScale.x; A.w*=uScale.y; float l=vB*vB*uScale.z;
  if(uKind>1.5){ float tw=.78+.22*sin(uTime*(.6+.17*vG)+vG*2.3); float f=pow(max(dot(N,V),0.),1.4); oC=vec4(uLampC*mix(vec3(1.,.42,.12)*1.6,vec3(1.,.74,.4)*4.6,f)*tw,1.); return; }
  bool glass=uKind<.5; vec3 c=shade(vP,N,N,V,vC*(glass?1.:.9),glass?.17:.24,glass?.72:0.,1.,A,l,0.,.1);
  if(glass){ vec3 R=reflect(-V,N); float n=0.; for(int i=0;i<7;i++){ float a=float(i)*2.4+vG; vec3 d=normalize(vec3(sin(a),cos(a*1.7)*.8,.6+.4*cos(a))); n+=smoothstep(.992,.998,dot(R,d)); } c+=uLampC*(vC*.6+.4)*n*1.6; float k=.5+.5*dot(R,normalize(vec3(-.6,.25,.75))); c+=vC*(uLampC*(.07+.4*k*k*k)+uFireC*.05*k); c+=(uLampC*.5+.1)*smoothstep(.93,.985,dot(R,normalize(vec3(-.3,.5,.8))))*.55; c+=vC*uLampC*.5*pow(1.-max(dot(N,V),0.),3.); }
  oC=vec4(c,1.); }`;

/* ---------------- the winter night outside ---------------- */
const OUT = `
uniform vec3 uZen,uHorz,uGround,uMoonC,uMoonD; uniform float uTime;
vec3 haze(vec3 c, float d){ return mix(c,uHorz*.82,1.-exp(-max(d-7.,0.)*.036)); }
`;
export const OUT_VERT = `
#ifdef INST
in vec4 iT; in vec2 iR;
#endif
in float aMat; in float aShade; out vec3 vP,vN; out float vM,vS; uniform float uTime,uWind;
void main(){ vec3 p=position, n=normal; vM=aMat; vS=aShade;
#ifdef INST
  float c=cos(iR.x), s=sin(iR.x); p.x+=p.y*p.y*.012*uWind*sin(uTime*.7+iT.x); p=vec3(p.x*c+p.z*s,p.y,p.z*c-p.x*s)*vec3(iR.y,1.,iR.y); n=normalize(vec3(n.x*c+n.z*s,n.y,n.z*c-n.x*s)); p=p*iT.w+iT.xyz;
#endif
  vP=p; vN=n; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
export const OUT_FRAG = `
precision highp float; in vec3 vP,vN; in float vM,vS; layout(location=0) out vec4 oC; uniform vec3 uPorch,uWarm;
${OUT}
void main(){ vec3 N=normalize(vN); float d=length(cameraPosition-vP);
  if(vM>8.5){ oC=vec4(haze(uWarm*vec3(2.5,2.,1.6),d*.6),1.); return; }
  vec3 alb=vM<.5?vec3(.03,.055,.05)*(.35+.9*vS):vM<1.5?vec3(.1,.07,.05):vM<2.5?vec3(.86,.89,.94):vec3(.2,.13,.09);
  if(vM>1.5&&vM<2.5) alb*=.75+.25*vS;
  float sky=.5+.5*N.y; vec3 E=mix(uGround,uZen*1.6+uHorz*.35,sky)+uMoonC*max(dot(N,uMoonD),0.);
  vec3 L=uPorch-vP; float q=dot(L,L); E+=uWarm*max(dot(N,L/sqrt(q))*.7+.3,0.)*1.5/(q+1.2);
  oC=vec4(haze(alb*E,d),1.); }`;
export const SKY_VERT = 'out vec3 vD; void main(){ vD=position-cameraPosition; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }';
export const SKY_FRAG = `
precision highp float; in vec3 vD; layout(location=0) out vec4 oC; uniform float uStars,uAurora,uMoonOn; uniform vec4 uShoot;
${NOISE}
${OUT}
const vec2 P=vec2(4096.);
float ridge(float x,float s,float o){ float v=0.,a=.5,q=s*2.; for(int i=0;i<7;i++){ v+=a*(i<1?vn(vec2(x*q+o,1.),P):1.-abs(vn(vec2(x*q+o,float(i)*2.+1.),P)*2.-1.)); a*=.5; q*=2.07; } return v; }
void main(){ vec3 d=normalize(vD); float a=d.x/max(-d.z,.05), e=d.y/max(-d.z,.05);
  vec3 c=mix(uHorz,uZen,pow(clamp(e*1.35,0.,1.),.7));
  float st=0.; { vec2 g=vec2(a,e)*70.+500.; vec2 i=floor(g), f=fract(g); vec2 o=vec2(h2(i+vec2(11.,40.)),h2(i+vec2(33.,7.))); float h=h2(i); st=step(.86,h)*smoothstep(.09,0.,length(f-.2-o*.6))*(h-.8)*5.; } c+=vec3(.85,.92,1.)*st*uStars*(.7+.3*sin(uTime*2.+a*90.));
  if(uAurora>0.){ float w=vn(vec2(a*5.+uTime*.03+50.,2.),P); float b=.42+.1*w+.05*sin(a*6.+uTime*.05); float ray=.5+.5*vn(vec2(a*46.+uTime*.12+90.,9.),P); c+=vec3(.06,.42,.26)*uAurora*ray*exp(-pow(abs(e-b)/.05,2.)*(e<b?3.:.35))*.55; }
  float cl=smoothstep(.5,.8,fb(vec2(a*2.3+uTime*.004+20.,e*7.+9.),P,5)); c=mix(c,uHorz*1.12,cl*.55);
  vec2 m=vec2(a,e)-uMoonD.xy/max(-uMoonD.z,.05); float r=length(m); c+=uMoonOn*uMoonC*(smoothstep(.0185,.0165,r)*1.9*(.5+.65*smoothstep(.25,.75,fb(m*75.+200.,P,3)))+.16*exp(-r*r*70.)+.4*exp(-r*r*900.));
  if(uShoot.w>0.){ vec2 q=vec2(a,e)-uShoot.xy; vec2 k=normalize(vec2(-.9,-.38)); float t=dot(q,-k), n=length(q+k*t); c+=vec3(1.,.95,.85)*uShoot.w*smoothstep(.0028,0.,n)*smoothstep(.17,0.,t)*step(0.,t)*2.; }
  for(int i=1;i>=0;i--){ float k=float(i), s0=1.6+k*1.1, o0=31.+k*47.; float h=ridge(a,s0,o0)*(.2+.03*k)-.035+.015*k; if(e<h){ float s=(ridge(a+.012,s0,o0)-ridge(a-.012,s0,o0))*(uMoonD.x>0.?-1.:1.); float n=fb(vec2(a*42.+(h-e)*26.*sign(s+1e-5)+k*9.+90.,e*60.+40.),P,5);
      float rock=smoothstep(.5,.6,n+(h-e)*1.2*(1.-k)); vec3 sn=mix(uZen*1.5+uHorz*.4,uMoonC*.55+uHorz*.65,clamp(.5+s*13.+(n-.5)*.8,0.,1.)); vec3 q=mix(sn,sn*.3,rock*.75); c=mix(q,uHorz*.95,(k<.5?.12:.42)+.6*smoothstep(.09,-.02,e)); } }
  oC=vec4(c,1.); }`;
export const FLAKE_VERT = `
in vec4 aF; uniform float uTime,uH; uniform vec2 uDrift; out float vA,vL; uniform vec3 uPorch;
void main(){ vec3 b=vec3(15.,8.,13.); vec3 p=aF.xyz*b; float v=.55+.6*aF.w; p.y-=uTime*v; p.x+=uDrift.x*(.6+aF.w)+.18*sin(uTime*.8*v+aF.w*40.); p.z+=.14*cos(uTime*.7+aF.w*60.); p=mod(p,b)+vec3(-8.6,-1.2,-13.35);
  vec4 q=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; float s=uH*(.0085+.012*aF.w*aF.w)*projectionMatrix[1][1]/-q.z; vA=min(1.,s*.5)*.92; gl_PointSize=max(s,1.6); vL=1./(1.+dot(p-uPorch,p-uPorch)*.35); }`;
export const FLAKE_FRAG = 'precision highp float; in float vA,vL; layout(location=0) out vec4 oC; uniform vec3 uZen,uHorz,uWarm; void main(){ float r=length(gl_PointCoord-.5)*2.; float a=smoothstep(1.,.25,r)*vA; oC=vec4((uHorz*1.5+uZen+vec3(.05,.06,.08)+uWarm*vL*2.4)*a,a*.85); }';
export const GLASS_FRAG = `
precision highp float; in vec3 vP; centroid in vec3 vN; centroid in vec2 vU; centroid in vec4 vC,vA; centroid in float vB; layout(location=0) out vec4 oC; uniform vec4 uScale;
${NOISE}
${LIGHT}
const vec2 Q=vec2(4096.);
float crystal(vec2 p){ float a=1.-abs(fb(p*17.+40.,Q,4)*2.-1.), b=1.-abs(fb(p.yx*41.+90.,Q,3)*2.-1.); return .75*smoothstep(.6,.98,a)+.6*smoothstep(.66,.98,b); }
void main(){ vec2 e=min(vU,1.-vU)*vec2(.38,.5); float ed=min(e.x,e.y), low=1.-vU.y; float n=vn(vP.xy*7.+40.,Q); // frost creeps in from the edges of each pane
  float cor=exp(-ed*(42.-18.*low)); float f=smoothstep(.34,1.05,cor*(1.25+.5*low)*(.55+.9*n)+.03*low*low); float t=f*(.4+.6*crystal(vP.xy));
  vec3 V=normalize(cameraPosition-vP); float fr=.04+.5*pow(1.-abs(V.z),4.);
  vec3 lit=uSkyC*.62+uLampC*vB*vB*uScale.z*.3+uFireC*.012; float a=clamp(t,0.,.9);
  vec3 R=reflect(-V,vec3(0.,0.,1.)); vec3 rf=vec3(0.); for(int i=0;i<9;i++){ float k=float(i); vec2 c=vec2(-2.35+k*.62+.2*sin(k*7.),.35+.5*fract(k*.618)); float z=3.2+sin(k*3.); vec2 h=(vP+R*((z-vP.z)/max(R.z,.05))).xy-c; rf+=uLampC*vec3(1.,.62,.28)*exp(-dot(h,h)*420.)*1.4; }
  oC=vec4(lit*a+rf*fr*2.4+uLampC*.004,a); }`;

/* ---------------- fire ---------------- */
export const FIRE_VERT = 'out vec3 vW; void main(){ vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }';
export const FIRE_FRAG = `
precision highp float; precision highp sampler3D; in vec3 vW; layout(location=0) out vec4 oC;
uniform sampler3D tN; uniform sampler2D tD; uniform vec2 uRes,uNF; uniform vec3 uC,uS; uniform float uTime,uGain,uStoke,uSteps,uDraft; uniform mat4 uView;
float dith(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
float tongue(vec3 p, float i, float t){ // a leaning, pinching blade of flame; above zero inside
  float s=i*1.618, base=(fract(s*.77+.13)-.5)*1.1*uS.x, z0=(fract(s*1.3+.2)-.42)*.17;
  float hgt=(.38+.37*fract(s*2.17))*(.9+.36*sin(t*1.45+i*2.1)*sin(t*.83+i)+.35*uStoke)*(1.-.5*abs(base)/uS.x);
  float y=p.y/hgt; if(y>1.3) return -1.; float up=max(y,0.);
  float sway=(texture(tN,vec3(i*.137,p.y*.5-t*.5,t*.04)).r-.5)*.34*up+(texture(tN,vec3(i*.31+.5,p.y*1.5-t*1.15,t*.05)).g-.5)*.16*up;
  float k=clamp(1.-y,0.,1.), w=(.085*pow(k,.72)+.006)*(.55+.45*smoothstep(-.05,.22,y)); vec2 q=vec2(p.x-base*(1.-.5*clamp(y,0.,1.))-sway-uDraft*up*up*.05,(p.z-z0+.04*up)*.8);
  return 1.-length(q)/w-max(y-.92,0.)*4.; }
float heat(vec3 p, float t){
  vec3 n=texture(tN,vec3(p.x*1.7,p.y*.95-t*.62,p.z*.8+t*.02)).rgb-.5; float up=clamp(p.y*2.2,0.,1.); vec3 r=p+vec3(n.x*(.05+.2*up),n.y*.05,n.z*.05);
  float d=-1.; for(int i=0;i<10;i++){ float e=tongue(r,float(i),t); d=max(d,e); }
  float lick=texture(tN,vec3(r.x*3.4,p.y*1.15-t*1.25,p.z*1.1+.3)).a, fine=texture(tN,vec3(r.x*8.,p.y*2.1-t*2.1,p.z*2.+.6)).g;
  d+=(lick-.5)*(.5+1.15*up)+(fine-.5)*(.25+.45*up);
  float body=smoothstep(.0,.5,d), rim=exp(-pow((d-.1)/.09,2.)), thread=smoothstep(.45,.8,lick*.6+fine*.5);
  return body*(.22+1.35*thread)+rim*(.6-.4*up); }
vec3 flame(float h){ float s=1.-exp(-h); return vec3(7.2*pow(s,1.3),3.1*pow(s,2.6),.72*pow(s,5.)); } // hotter is yellower
void main(){ vec3 ro=cameraPosition, rd=normalize(vW-ro); vec3 a=(uC-uS-ro)/rd, b=(uC+uS-ro)/rd; vec3 lo=min(a,b), hi=max(a,b); float t0=max(max(lo.x,lo.y),max(lo.z,0.)), t1=min(hi.x,min(hi.y,hi.z));
  float dz=texture(tD,gl_FragCoord.xy/uRes).r, vz=uNF.x*uNF.y/(uNF.y-dz*(uNF.y-uNF.x)), ca=-(uView*vec4(rd,0.)).z; t1=min(t1,vz/ca); if(t1<=t0) discard;
  float n=uSteps, st=(t1-t0)/n, t=t0+st*dith(gl_FragCoord.xy+floor(mod(uTime*24.,32.))*5.588), h=0.; vec3 base=vec3(uC.x,uC.y-uS.y,uC.z); float yy=0.,ww=1e-4;
  for(float i=0.;i<n;i++){ vec3 p=ro+rd*t-base; float edge=smoothstep(uS.x,uS.x*.8,abs(p.x))*smoothstep(uS.z,uS.z*.6,abs(p.z))*smoothstep(-.015,.05,p.y)*smoothstep(uS.y*2.,uS.y*1.75,p.y); if(edge>0.){ float q=heat(p,uTime*.52)*edge*(1.-.55*smoothstep(.1,.62,p.y)); h+=q*st; yy+=q*p.y; ww+=q; } t+=st; }
  h*=9.5; yy/=ww; vec3 c=flame(h)*mix(vec3(.75,.7,1.25),vec3(1.),smoothstep(0.,.07,yy));
  oC=vec4(c*uGain,(1.-exp(-h*.8))*.8); }`;
export const CANDLE_VERT = `
in vec4 iP; out vec2 vQ; out float vI;
void main(){ vec3 r=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0])); vQ=position.xy; vI=iP.x*13.+iP.z*7.; vec3 p=iP.xyz+r*position.x*iP.w*.62+vec3(0.,(position.y*.5+.42)*iP.w*1.55,0.); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
export const CANDLE_FRAG = `
precision highp float; in vec2 vQ; in float vI; layout(location=0) out vec4 oC; uniform float uTime; uniform vec3 uLampC;
void main(){ float y=vQ.y*.5+.5; float t=uTime+vI; float s=.055*sin(t*2.1)*sin(t*.73)+.02*sin(t*9.); float x=vQ.x-s*y*y*2.2; float hh=.86+.06*sin(t*3.3)*sin(t*1.1); float k=y/hh; float w=.54*pow(max(k,0.),.42)*pow(max(1.-k,0.),.72); float d=1.-abs(x)/max(w,.001);
  float b=smoothstep(0.,.42,d)*step(k,1.); vec3 c=mix(vec3(1.,.42,.09)*2.2,vec3(1.,.78,.4)*6.,smoothstep(.1,.8,d)*smoothstep(.12,.42,k)); c=mix(vec3(.12,.2,.7)*.8,c,smoothstep(.02,.22,k)); vec2 z=vec2(x,(y-.42)*1.2); float g=exp(-dot(z,z)*9.)*.32*smoothstep(1.,.6,length(vQ));
  oC=vec4((c*b+vec3(1.,.45,.13)*g)*uLampC,b*.5); }`;
export const SPARK_VERT = `
in vec4 aF; uniform float uTime,uH,uStoke; uniform vec3 uBase; out float vA;
void main(){ float life=2.3+2.4*aF.y, c=uTime/life+aF.x*7., k=floor(c), f=fract(c); float r=fract(sin(k*12.9+aF.z*78.2)*43758.5), r2=fract(sin(k*39.3+aF.w*11.1)*24634.6); float on=step(r2,.24+uStoke); vec3 p=uBase+vec3((r-.5)*.42,.05+f*(.45+.4*aF.y),(r2-.5)*.14); p.x+=.05*sin(f*9.+aF.z*20.)*f*1.6; p.z+=.03*cos(f*7.+aF.w*20.)*f; vec4 q=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=max(1.5,uH*.0034*projectionMatrix[1][1]/-q.z*(1.4-f)); vA=on*smoothstep(0.,.06,f)*(1.-f)*(1.-f); }`;
export const SPARK_FRAG = 'precision highp float; in float vA; layout(location=0) out vec4 oC; void main(){ float r=length(gl_PointCoord-.5)*2.; oC=vec4(vec3(1.,.42,.09)*smoothstep(1.,.1,r)*vA*13.,0.); }';
export const STEAM_VERT = 'in vec4 iP; out vec2 vQ; void main(){ vec3 r=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0])); vQ=position.xy*.5+.5; vec3 p=iP.xyz+r*position.x*.075+vec3(0.,vQ.y*.24,0.); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }';
export const STEAM_FRAG = `
precision highp float; precision highp sampler3D; in vec2 vQ; layout(location=0) out vec4 oC; uniform sampler3D tN; uniform float uTime; uniform vec3 uFireC,uLampC,uSkyC;
void main(){ float y=vQ.y; float w=(texture(tN,vec3(y*.5-uTime*.05,.3,uTime*.02)).r-.5)*.75*y; float x=(vQ.x-.5+w)*2.; float n=texture(tN,vec3(x*.32+.5,y*.75-uTime*.11,uTime*.03)).a, m=texture(tN,vec3(x*.7,y*1.5-uTime*.17,.7+uTime*.02)).g; float a=smoothstep(.42,.75,n*.7+m*.4)*exp(-x*x*(6.-3.6*y))*smoothstep(0.,.1,y)*smoothstep(1.,.35,y)*.42; oC=vec4((uFireC*.05+uLampC*.3+uSkyC*.25)*a,a*.35); }`;

/* ---------------- lens ---------------- */
export const COPY = 'precision highp float; in vec2 vUv; layout(location=0) out vec4 oC; uniform sampler2D tS; void main(){ oC=vec4(texture(tS,vUv).rgb,1.); }';
export const DOWN = `precision highp float; in vec2 vUv; layout(location=0) out vec4 oC; uniform sampler2D tS; uniform vec2 uT; uniform float uFirst;
vec3 s(float x,float y){ vec3 c=texture(tS,vUv+uT*vec2(x,y)).rgb; if(uFirst>.5){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(.75,2.6,l); c*=min(1.,9./max(l,.001)); c/=1.+.12*l; } return c; }
void main(){ vec3 c=s(0.,0.)*.125+(s(-1.,-1.)+s(1.,-1.)+s(-1.,1.)+s(1.,1.))*.125+(s(-2.,0.)+s(2.,0.)+s(0.,-2.)+s(0.,2.))*.0625+(s(-2.,-2.)+s(2.,-2.)+s(-2.,2.)+s(2.,2.))*.03125; oC=vec4(c,1.); }`;
export const UP = `precision highp float; in vec2 vUv; layout(location=0) out vec4 oC; uniform sampler2D tS; uniform vec2 uT; uniform float uW;
void main(){ vec3 c=vec3(0.); for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++) c+=texture(tS,vUv+uT*vec2(x,y)).rgb*float((2-abs(x))*(2-abs(y)))/16.; oC=vec4(c*uW,1.); }`;
const COC = `
uniform sampler2D tD; uniform vec2 uNF; uniform float uFocus,uAper;
float coc(vec2 u){ float z=uNF.x*uNF.y/(uNF.y-texture(tD,u).r*(uNF.y-uNF.x)); float k=(1./uFocus-1./z)*uAper; return clamp(k*.6,-1.,1.); }`; // + behind the focus, - in front
export const BOKEH = `precision highp float; in vec2 vUv; layout(location=0) out vec4 oC; uniform sampler2D tS; uniform vec2 uR; uniform float uTaps;
${COC}
void main(){ float c0=coc(vUv), near=0., m=abs(c0); // the disc shrinks to the blur that is really there, so every sample counts
  for(float i=0.;i<10.;i++){ float a=i*2.399963; m=max(m,-coc(vUv+vec2(cos(a),sin(a))*uR*(i<5.?.12:.28))); }
  vec3 c=min(texture(tS,vUv).rgb,vec3(14.)); vec4 s=vec4(c,1.); m=min(1.,m+.02);
  for(float i=1.;i<uTaps;i++){ float r=sqrt(i/uTaps)*m, a=i*2.399963; vec2 u=vUv+vec2(cos(a),sin(a))*r*uR; float k=coc(u); float e=.35*m+.01; float f=k<0.?smoothstep(r-e,r+.01,-k):0.; float w=max(f,k>0.&&c0>0.?smoothstep(r-e,r+.01,min(k,c0+.02)):0.); near=max(near,f*-k); s+=vec4(min(texture(tS,u).rgb,vec3(14.)),1.)*w; }
  oC=vec4(s.rgb/s.a,max(near,abs(c0))); }`;
export const FINAL = `precision highp float; in vec2 vUv; layout(location=0) out vec4 oC; uniform sampler2D tS,tBl,tDf; uniform float uBloom,uExp,uCon,uTime,uBlurPx,uAsp;
vec3 aces(vec3 v){ v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v; vec3 a=v*(v+.0245786)-.000090537, b=v*(.983729*v+.432951)+.238081; v=a/b; return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*v,0.,1.); }
void main(){ vec3 c=texture(tS,vUv).rgb; if(uBlurPx>0.){ vec4 b=texture(tDf,vUv); c=mix(c,b.rgb,smoothstep(.45,1.5,b.a*uBlurPx)); }
  c+=texture(tBl,vUv).rgb*uBloom; vec2 q=(vUv-.5)*vec2(min(uAsp,1.4),1.); c*=1.-.5*smoothstep(.25,1.05,dot(q,q)*1.55);
  c=aces(c*uExp*1.35); c=pow(c,vec3(1./2.2)); c=clamp(mix(vec3(.42),c,uCon),0.,1.); float g=fract(52.9829189*fract(dot(gl_FragCoord.xy+floor(mod(uTime*12.,64.))*5.588,vec2(.06711056,.00583715)))); c+=(g-.5)*(1.6/255.)*(1.5-c); oC=vec4(c,1.); }`;
