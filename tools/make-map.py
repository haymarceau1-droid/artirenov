#!/usr/bin/env python3
"""Génère src/partials/carte-pays-de-la-loire.svg à partir de france-geojson (Etalab / G. David, licence ouverte).
Usage : python3 tools/make-map.py departements.geojson communes.geojson"""
import json, math, sys
dep = json.load(open(sys.argv[1])); com = json.load(open(sys.argv[2]))
LAT0 = 47.4; K = math.cos(math.radians(LAT0))
def proj(lon, lat): return (lon * K, -lat)

def rings(g):
    if g['type'] == 'Polygon': return g['coordinates']
    return [r for poly in g['coordinates'] for r in poly]

def dp(pts, eps):
    if len(pts) < 3: return pts
    (x1, y1), (x2, y2) = pts[0], pts[-1]
    dx, dy = x2 - x1, y2 - y1; n = math.hypot(dx, dy) or 1e-12
    mi, md = 0, 0
    for i in range(1, len(pts) - 1):
        d = abs(dy * pts[i][0] - dx * pts[i][1] + x2 * y1 - y2 * x1) / n
        if d > md: mi, md = i, d
    if md > eps: return dp(pts[:mi + 1], eps)[:-1] + dp(pts[mi:], eps)
    return [pts[0], pts[-1]]

def path(g, tf, eps):
    out = []
    for r in rings(g):
        raw = [proj(*p) for p in r]
        m = len(raw) // 2
        pts = dp(raw[:m + 1], eps)[:-1] + dp(raw[m:], eps)
        if len(pts) < 4: continue
        out.append('M' + 'L'.join(f'{tf(x, y)[0]:.1f} {tf(x, y)[1]:.1f}' for x, y in pts[:-1]) + 'Z')
    return ''.join(out)

def bounds(feats):
    xs, ys = [], []
    for f in feats:
        for r in rings(f['geometry']):
            for p in r:
                x, y = proj(*p); xs.append(x); ys.append(y)
    return min(xs), min(ys), max(xs), max(ys)

def fit(b, w, h, pad):
    x0, y0, x1, y1 = b; s = min((w - 2 * pad) / (x1 - x0), (h - 2 * pad) / (y1 - y0))
    ox = (w - s * (x1 - x0)) / 2 - s * x0; oy = (h - s * (y1 - y0)) / 2 - s * y0
    return (lambda x, y: (x * s + ox, y * s + oy)), s

# ---------- Carte régionale
W, H = 640, 560
tf, s = fit(bounds(dep['features']), W, H, 24)
CENTRES = {'49007': 'Angers', '49353': 'Trélazé', '49015': 'Avrillé', '49246': 'Les Ponts-de-Cé'}
def centroid(g):
    pts = [proj(*p) for r in rings(g)[:1] for p in r]
    return sum(p[0] for p in pts) / len(pts), sum(p[1] for p in pts) / len(pts)
def bbox_c(g):
    x0, y0, x1, y1 = bounds([{'geometry': g}]); return (x0 + x1) / 2, (y0 + y1) / 2
cc = {}
for f in com['features']:
    if f['properties']['code'] in CENTRES: cc[f['properties']['code']] = centroid(f['geometry'])
ax, ay = tf(*cc['49007'])

deps = ''
labels = ''
for f in dep['features']:
    code = f['properties']['code']
    cls = 'map__dep map__dep--home' if code == '49' else 'map__dep'
    deps += f'<path class="{cls}" d="{path(f["geometry"], tf, 0.004)}"><title>{f["properties"]["nom"]}</title></path>'
    cx, cy = tf(*bbox_c(f['geometry']))
    dx = {'44': 18, '49': 0, '85': 10}.get(code, 0); dy = {'49': 46, '44': 28, '85': 6}.get(code, 0)
    labels += f'<text class="map__lbl{" map__lbl--home" if code == "49" else ""}" x="{cx + dx:.0f}" y="{cy + dy:.0f}" text-anchor="middle">{f["properties"]["nom"]}</text>'

main = f'''<svg class="map__svg" viewBox="0 0 {W} {H}" role="img" aria-labelledby="map-t map-d" xmlns="http://www.w3.org/2000/svg">
<title id="map-t">Carte de la région Pays de la Loire</title>
<desc id="map-d">Les cinq départements de la région : Loire-Atlantique, Maine-et-Loire, Mayenne, Sarthe et Vendée. Le siège d’Artirenov est à Trélazé, près d’Angers, en Maine-et-Loire.</desc>
{deps}{labels}
<g class="map__pin" transform="translate({ax:.1f} {ay:.1f})"><circle class="map__halo" r="16"/><circle class="map__dot" r="6"/></g>
</svg>'''

# ---------- Zoom autour d'Angers
ZW, ZH = 640, 560
cx0, cy0 = cc['49007']; R = 0.115
near = [f for f in com['features'] if f['properties']['code'].startswith('49') and math.hypot(centroid(f['geometry'])[0] - cx0, centroid(f['geometry'])[1] - cy0) < R]
zb = bounds(near)
ztf, zs = fit(zb, ZW, ZH, 30)
zc = ''; zl = ''
for f in near:
    code = f['properties']['code']; on = code in CENTRES
    zc += f'<path class="map__com{" map__com--on" if on else ""}" d="{path(f["geometry"], ztf, 0.0008)}"><title>{f["properties"]["nom"]}</title></path>'
for code, name in CENTRES.items():
    x, y = ztf(*cc[code])
    dx, dy, anc = {'49007': (0, 0, 'middle'), '49353': (14, 4, 'start'), '49015': (-14, -6, 'end'), '49246': (0, 30, 'middle')}[code]
    zl += f'<circle class="map__zdot" cx="{x:.0f}" cy="{y:.0f}" r="5"/><text class="map__zlbl" x="{x + dx:.0f}" y="{y + dy - 12 if code == "49007" else y + dy:.0f}" text-anchor="{anc}">{name}</text>'
zoom = f'''<svg class="map__svg" viewBox="0 0 {ZW} {ZH}" role="img" aria-labelledby="zoom-t" xmlns="http://www.w3.org/2000/svg">
<title id="zoom-t">Angers, Trélazé, Avrillé et Les Ponts-de-Cé : zoom sur l’agglomération angevine</title>
{zc}{zl}
</svg>'''
open('src/partials/carte-pays-de-la-loire.svg', 'w').write(main)
open('src/partials/carte-angers.svg', 'w').write(zoom)
print(len(main), len(zoom), len(near), 'communes')
