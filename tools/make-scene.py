#!/usr/bin/env python3
"""Génère la scène de chantier (SVG + CSS d'animation) placée au-dessus du footer.
Usage : python3 tools/make-scene.py  → écrit src/partials/scene-chantier.svg et le bloc CSS de css/style.css."""
import re
G=150;BW,BH,GAP=40,16,2
P=4.0   # durée d'un cycle de livraison (s) ; le mur se complète en 4 cycles
M=P*4   # boucle complète du mur

def kf(name,pts,dur=P):
    pts=sorted(pts,key=lambda p:p[0])
    if pts[0][0]>0: pts.insert(0,(0,pts[0][1]))
    if pts[-1][0]<dur: pts.append((dur,pts[0][1]))
    return f'@keyframes {name}{{'+''.join(f'{t/dur*100:.3f}%{{{v}}}' for t,v in pts)+'}'
R=lambda a:f'transform:rotate({a}deg)'
css=[];anims=[]
def A(sel,name,pts,dur=P,extra=''):
    css.append(kf(name,pts,dur)); anims.append(f'.scene {sel}{{animation:{name} {dur}s ease-in-out infinite;{extra}}}')

# ---------- mur : 4 rangées fixes + dernière rangée posée en boucle
x0=600;out=[];lay=[]
for r in range(5):
    y=G-(r+1)*(BH+GAP)+GAP; off=0 if r%2==0 else -(BW+GAP)//2; n=4 if r%2==0 else 5
    for i in range(n):
        x=x0+off+i*(BW+GAP)
        if r<4: out.append(f'<rect class="b" x="{x}" y="{y}" width="{BW}" height="{BH}" rx="1.5"/>')
        else: lay.append((x,y))
lay=lay[::-1]  # la plus proche de l'ouvrier d'abord
for k,(x,y) in enumerate(lay):
    s=P*k+3.2
    out.append(f'<rect class="b lay lay{k}" x="{x}" y="{y}" width="{BW}" height="{BH}" rx="1.5"/>')
    css.append(f'@keyframes lay{k}{{0%,{s/M*100:.2f}%{{opacity:0;transform:translateY(-26px)}}{(s+.22)/M*100:.2f}%{{opacity:1;transform:translateY(1.5px)}}{(s+.34)/M*100:.2f}%,{(M-.4)/M*100:.2f}%{{opacity:1;transform:translateY(0)}}100%{{opacity:0}}}}')
    anims.append(f'.scene .lay{k}{{animation:lay{k} {M}s cubic-bezier(.3,.7,.4,1) infinite}}')
pile=[]
for r,n in enumerate([4,3,2,1]):
    for i in range(n):
        pile.append(f'<rect class="b" x="{1030+(4-n)*(BW+GAP)/2+i*(BW+GAP):.0f}" y="{G-(r+1)*(BH+GAP)+GAP}" width="{BW}" height="{BH}" rx="1.5"/>')

# ---------- personnage articulé (regarde vers +x, pieds en (0,0))
def leg(c): return f'<g transform="translate(0 -44)"><g class="thigh {c}"><rect x="-5" y="-2" width="10" height="25" rx="5"/><g transform="translate(0 21)"><g class="shin {c}"><rect x="-4.2" y="-1" width="8.4" height="24" rx="4.2"/><rect x="-4.2" y="19" width="15" height="5" rx="2.5"/></g></g></g></g>'
def arm(c,item=''):
    return f'<g transform="translate(0 -27)"><g class="uarm {c}"><rect x="-3.8" y="-3" width="7.6" height="19" rx="3.8"/><g transform="translate(0 15)"><g class="farm {c}"><rect x="-3.3" y="-2" width="6.6" height="19" rx="3.3"/>{item}</g></g></g></g>'
BR='<rect class="b hb" x="-8" y="10" width="26" height="12" rx="1.5"/>'
TR='<path class="tw" d="M-2 15h18l-2 4h-14z"/>'
def worker(c,item=''):
    return (f'<g class="w {c}">{leg("far")}{leg("near")}<g transform="translate(0 -44)"><g class="bob"><g class="torso">'
            f'{arm("far")}<rect x="-10.5" y="-35" width="21" height="38" rx="9"/><circle cx="1.5" cy="-44" r="8.6"/><path d="M-8 -47a10 10 0 0 1 20 0z"/><rect x="-10" y="-48" width="26" height="3.4" rx="1.7"/>{arm("near",item)}</g></g></g></g>')
WA=f'<g transform="translate(812 {G}) scale(-1 1)"><g class="turnA">{worker("wA",BR)}</g></g>'
WB=f'<g transform="translate(1005 {G})"><g class="walkB">{worker("wB",BR)}</g></g>'
WC=f'<g transform="translate(545 {G})">{worker("wC",TR)}</g>'
svg=f'<svg class="scene__svg" viewBox="372 0 700 {G}" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false"><g transform="translate(-140 0)">{"".join(out)}{"".join(pile)}{WA}{WB}{WC}</g></svg>'
open('src/partials/scene-chantier.svg','w').write(svg)

# ---------- B : va chercher une brique au tas, la porte à A, revient
WALK=-137
def stride(t0,t1,amp=26,n=4,swing_shin=True):
    """points cuisse/mollet pour une marche entre t0 et t1 (début et fin à 0)."""
    dt=(t1-t0)/n;th=[(t0,0)];sh=[(t0,2)]
    for i in range(n):
        a=amp*(-1)**i; tm=t0+dt*(i+.5)
        th.append((tm,-a if False else a))   # alterne
        sh.append((tm,4))
        # mi-course de la phase d'oscillation (de arrière vers avant) : genou fléchi
    th.append((t1,0));sh.append((t1,2))
    return th,sh
# cuisse : -26 = avant ; +26 = arrière
def walk_pts(t0,t1,n=4,amp=26):
    th=[(t0,0)];sh=[(t0,3)]
    dt=(t1-t0)/n
    for i in range(n):
        tm=t0+dt*(i+.5)
        th.append((tm,-amp if i%2==0 else amp))
        sh.append((tm,4 if i%2==0 else 6))
        sh.append((tm+dt/2 if i<n-1 else tm+dt/2,0)) if False else None
    th.append((t1,0));sh.append((t1,3))
    return th,sh
thA,shA=walk_pts(1.1,2.0,4);thB,shB=walk_pts(2.7,3.6,4)
# mollet : plie pendant la phase de ballant (entre deux extrêmes), pics à mi-chemin
def shin_pts(t0,t1,n=4,peak=48):
    dt=(t1-t0)/n;pts=[(t0,3)]
    for i in range(n): pts+= [(t0+dt*(i+.25),peak),(t0+dt*(i+.5),6),(t0+dt*(i+.9),4)]
    pts.append((t1,3));return pts
near_th=[(0,3),(0.3,-30),(0.55,-30),(0.95,0)]+walk_pts(1.1,2.0)[0][1:]+[(2.3,0),(2.6,0)]+walk_pts(2.7,3.6)[0][1:]+[(3.85,3)]
far_th=[(t,(-a if t>=1.05 else round(a*.7))) for t,a in near_th]
near_sh=[(0,3),(0.3,46),(0.55,46),(0.95,3)]+shin_pts(1.1,2.0)+[(2.3,3),(2.6,3)]+shin_pts(2.7,3.6)+[(3.85,3)]
far_sh=near_sh
A('.wB .thigh.near','bthn',near_th);A('.wB .thigh.far','bthf',far_th)
A('.wB .shin.near','bshn',near_sh);A('.wB .shin.far','bshf',far_sh,extra='animation-delay:-.45s;')
# torse : se penche au tas, redressé en marchant
A('.wB .torso','btor',[(0,3),(0.3,36),(0.55,36),(0.95,3),(2.1,6),(2.35,10),(2.6,3),(3.6,4),(3.85,3)])
# rebond de la marche
bob=[(0,0)]
for a,b in ((1.1,2.0),(2.7,3.6)):
    d=(b-a)/8
    for i in range(8): bob.append((a+d*(i+.5),'transform:translateY(-1.6px)' if i%2==0 else 'transform:translateY(0)'))
bob=[(t,v if isinstance(v,str) else 'transform:translateY(0)') for t,v in bob]
A('.wB .bob','bbob',bob)
# bras (près et loin) : tendus vers le tas, brique serrée contre soi, tendus vers A, balancés au retour
def arms(sign_far=1):
    return None
uarm=[(0,-20),(0.3,-50),(0.55,-50),(0.95,-58),(2.0,-58),(2.3,-92),(2.45,-92),(2.65,-20)]
farm=[(0,-30),(0.3,-20),(0.55,-20),(0.95,-78),(2.0,-78),(2.3,-6),(2.45,-6),(2.65,-30)]
# retour : balancement opposé aux jambes
uarm+=[(2.7,-20),(2.925,2),(3.375,-40),(3.6,-8),(3.85,-20)]
farm+=[(2.7,-30),(3.15,-60),(3.6,-30),(3.85,-30)]
fx=lambda L:[(t,R(v)) if False else (t,v) for t,v in L]
A('.wB .uarm.near','bun',[(t,R(v)) for t,v in uarm]);A('.wB .farm.near','bfn',[(t,R(v)) for t,v in farm])
A('.wB .uarm.far','bun',[(t,R(v)) for t,v in uarm],extra='animation-delay:-3.9s;');A('.wB .farm.far','bfn',[(t,R(v)) for t,v in farm],extra='animation-delay:-3.9s;')
# thigh/shin/torso valeurs en rotate()
for i,l in enumerate(css):
    pass
# translation / demi-tour de B
f='scaleX'
walkB=[(0,'transform:translateX(0) scaleX(1)'),(0.9,'transform:translateX(0) scaleX(1)'),(1.05,'transform:translateX(0) scaleX(-1)'),
 (2.0,f'transform:translateX({WALK}px) scaleX(-1)'),(2.5,f'transform:translateX({WALK}px) scaleX(-1)'),(2.65,f'transform:translateX({WALK}px) scaleX(1)'),
 (3.6,'transform:translateX(0) scaleX(1)')]
css.append(kf('walkb',walkB));anims.append(f'.scene .walkB{{animation:walkb {P}s cubic-bezier(.45,0,.55,1) infinite}}')
css.append(f'@keyframes bbrick{{0%,{0.4/P*100:.1f}%{{opacity:0}}{0.5/P*100:.1f}%,{2.4/P*100:.1f}%{{opacity:1}}{2.5/P*100:.1f}%,100%{{opacity:0}}}}')
anims.append(f'.scene .wB .hb{{animation:bbrick {P}s linear infinite}}')

# ---------- A : se retourne pour prendre la brique, se tourne vers le mur et la pose
A('.turnA','turna',[(0,'transform:scaleX(1)'),(1.95,'transform:scaleX(1)'),(2.15,'transform:scaleX(-1)'),(2.6,'transform:scaleX(-1)'),(2.8,'transform:scaleX(1)')])
A('.wA .torso','ator',[(0,R(-1)),(2.15,R(0)),(2.8,R(5)),(3.12,R(13)),(3.45,R(11)),(3.85,R(-1))])
aun=[(0,-6),(2.1,-8),(2.35,-80),(2.5,-80),(2.8,-40),(3.12,-110),(3.45,-102),(3.85,-6)]
afn=[(0,-10),(2.1,-10),(2.35,-8),(2.5,-8),(2.8,-62),(3.12,-14),(3.45,-8),(3.85,-10)]
A('.wA .uarm.near','aun',[(t,R(v)) for t,v in aun]);A('.wA .farm.near','afn',[(t,R(v)) for t,v in afn])
A('.wA .uarm.far','aun',[(t,R(v)) for t,v in aun],extra='animation-delay:-3.93s;');A('.wA .farm.far','afn',[(t,R(v)) for t,v in afn],extra='animation-delay:-3.93s;')
A('.wA .thigh.near','athn',[(0,R(-8)),(3.12,R(-16)),(3.85,R(-8))]);A('.wA .thigh.far','athf',[(0,R(8)),(3.12,R(12)),(3.85,R(8))])
A('.wA .shin.near','asn',[(0,R(10)),(3.12,R(26)),(3.85,R(10))]);A('.wA .shin.far','asf',[(0,R(-4)),(3.12,R(-14)),(3.85,R(-4))])
css.append(f'@keyframes abrick{{0%,{2.45/P*100:.1f}%{{opacity:0}}{2.5/P*100:.1f}%,{3.2/P*100:.1f}%{{opacity:1}}{3.25/P*100:.1f}%,100%{{opacity:0}}}}')
anims.append(f'.scene .wA .hb{{animation:abrick {P}s linear infinite}}')
A('.wA .bob','breathe',[(0,'transform:translateY(0)'),(2,'transform:translateY(-.8px)')],dur=P)

# ---------- C : lisse le mortier (va-et-vient régulier)
S=2.0
cun=[(0,-38),(1.0,-74),(2.0,-38)];cfn=[(0,-34),(1.0,-8),(2.0,-34)]
A('.wC .uarm.near','cun',[(t,R(v)) for t,v in cun],dur=S);A('.wC .farm.near','cfn',[(t,R(v)) for t,v in cfn],dur=S)
A('.wC .uarm.far','cun2',[(0,R(-34)),(1,R(-58)),(2,R(-34))],dur=S);A('.wC .farm.far','cfn2',[(0,R(-44)),(1,R(-20)),(2,R(-44))],dur=S)
A('.wC .torso','ctor',[(0,R(5)),(1,R(11)),(2,R(5))],dur=S)
A('.wC .thigh.near','cthn',[(0,R(-10)),(1,R(-14)),(2,R(-10))],dur=S);A('.wC .thigh.far','cthf',[(0,R(10)),(1,R(8)),(2,R(10))],dur=S)
A('.wC .shin.near','csn',[(0,R(12)),(1,R(18)),(2,R(12))],dur=S);A('.wC .shin.far','csf',[(0,R(-6)),(1,R(-4)),(2,R(-6))],dur=S)
A('.wC .bob','breathe2',[(0,'transform:translateY(0)'),(1,'transform:translateY(-.8px)')],dur=S)

# valeurs rotate() pour les tableaux numériques de B
def fix(css_list):
    res=[]
    for rule in css_list:
        m=re.match(r'@keyframes (bthn|bthf|bshn|bshf|btor)\{',rule)
        if m:
            rule=re.sub(r'\{(-?\d+(\.\d+)?)\}',lambda mm:'{transform:rotate('+mm.group(1)+'deg)}',rule)
        res.append(rule)
    return res
css=fix(css)

base='''
/* Scène de chantier au-dessus du pied de page (aplat, couleur du footer) — généré par tools/make-scene.py */
.scene{display:block;line-height:0;background:var(--scene-bg,#fff);margin-bottom:-1px;pointer-events:none;padding-right:max(var(--pad),calc((100% - var(--max))/2 + var(--pad)))}
.scene--sand{--scene-bg:var(--sand)}
.scene__svg{display:block;height:clamp(48px,5.5vw,75px);width:auto;max-width:100%;margin-left:auto;fill:var(--ink)}
.scene .b,.scene .lay{transform-box:fill-box}
.scene .torso,.scene .uarm,.scene .farm,.scene .thigh,.scene .shin,.scene .walkB,.scene .turnA,.scene .bob{transform-origin:0 0}
.scene .torso,.scene .uarm,.scene .farm,.scene .thigh,.scene .shin,.scene .bob,.scene .walkB,.scene .turnA{will-change:transform}
.scene .wB .hb,.scene .wA .hb{opacity:0}
.scene .wA .thigh.near{transform:rotate(-8deg)}.scene .wA .thigh.far{transform:rotate(8deg)}
.scene .wA .shin.near{transform:rotate(10deg)}.scene .wA .shin.far{transform:rotate(-4deg)}
.scene .wC .thigh.near{transform:rotate(-10deg)}.scene .wC .thigh.far{transform:rotate(10deg)}
@media (prefers-reduced-motion:reduce){.scene *{animation:none!important}.scene .wB .hb,.scene .wA .hb{opacity:0}.scene .lay{opacity:1}}
'''
c=open('css/style.css').read()
c=re.sub(r'\n/\* Scène de chantier.*\Z','',c,flags=re.S)
c+=base+'\n'.join(anims)+'\n'+''.join(css)+'\n'
open('css/style.css','w').write(c)
print('ok',len(svg),len(c))
