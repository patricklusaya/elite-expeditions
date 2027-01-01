import { place } from '../data/places'
import { routeProfile, type Route } from '../data/routes'

export interface ProfileGeometry {
  width: number
  height: number
  line: string
  area: string
  length: number
  camps: { x: number; y: number; alt: number; name: string; day: number; top: boolean }[]
  gridY: { y: number; label: string }[]
  gridX: { x: number; label: string }[]
  totalKm: number
}

/** Build an SVG elevation profile for a route at build time (no JS needed). */
export function profileGeometry(route: Route, width = 1000, height = 320): ProfileGeometry {
  const pts = routeProfile(route)
  const pad = { l: 56, r: 56, t: 40, b: 40 }
  const totalKm = pts[pts.length - 1].km
  const minAlt = 1000
  const maxAlt = 6000
  const X = (km: number) => pad.l + (km / totalKm) * (width - pad.l - pad.r)
  const Y = (alt: number) => pad.t + (1 - (alt - minAlt) / (maxAlt - minAlt)) * (height - pad.t - pad.b)

  const xy = pts.map((p) => [X(p.km), Y(p.alt)] as const)
  // Smooth the line with a Catmull-Rom to Bézier conversion.
  let line = `M${xy[0][0].toFixed(1)},${xy[0][1].toFixed(1)}`
  for (let i = 0; i < xy.length - 1; i++) {
    const p0 = xy[i - 1] ?? xy[i]
    const p1 = xy[i]
    const p2 = xy[i + 1]
    const p3 = xy[i + 2] ?? p2
    const t = 0.18
    const c1 = [p1[0] + (p2[0] - p0[0]) * t, p1[1] + (p2[1] - p0[1]) * t]
    const c2 = [p2[0] - (p3[0] - p1[0]) * t, p2[1] - (p3[1] - p1[1]) * t]
    line += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`
  }
  const base = Y(minAlt)
  const area = `${line} L${xy[xy.length - 1][0].toFixed(1)},${base} L${xy[0][0].toFixed(1)},${base} Z`

  let length = 0
  for (let i = 1; i < xy.length; i++) length += Math.hypot(xy[i][0] - xy[i - 1][0], xy[i][1] - xy[i - 1][1])

  // Camp at the end of each day, plus the summit.
  const camps: ProfileGeometry['camps'] = []
  const summitIdx = pts.findIndex((p) => p.id === 'uhuru')
  route.itinerary.forEach((d) => {
    const end = d.path[d.path.length - 1]
    // find the last profile point of this day
    const idx = pts.map((p) => p.day === d.day && p.id === end).lastIndexOf(true)
    if (idx >= 0) camps.push({ x: xy[idx][0], y: xy[idx][1], alt: pts[idx].alt, name: place(end).name, day: d.day, top: false })
  })
  if (summitIdx >= 0) camps.push({ x: xy[summitIdx][0], y: xy[summitIdx][1], alt: 5895, name: 'Uhuru Peak', day: pts[summitIdx].day, top: true })

  const gridY = [2000, 3000, 4000, 5000, 6000].map((a) => ({ y: Y(a), label: `${a.toLocaleString('en-US')} m` }))
  const step = totalKm > 80 ? 20 : 10
  const gridX: ProfileGeometry['gridX'] = []
  for (let k = 0; k <= totalKm; k += step) gridX.push({ x: X(k), label: `${k} km` })

  return { width, height, line, area, length: Math.ceil(length), camps, gridY, gridX, totalKm }
}

/** Tiny sparkline path of nightly sleeping altitudes, for cards. */
export function sparkline(route: Route, w = 120, h = 36) {
  const alts = [place(route.startGate).alt, ...route.itinerary.map((d) => place(d.path[d.path.length - 1]).alt)]
  const peak = [...alts.slice(0, -2), 5895, ...alts.slice(-2)]
  const xs = (i: number, n: number) => (i / (n - 1)) * w
  const ys = (a: number) => h - ((a - 1500) / (6000 - 1500)) * h
  return peak.map((a, i) => `${i ? 'L' : 'M'}${xs(i, peak.length).toFixed(1)},${ys(a).toFixed(1)}`).join(' ')
}
