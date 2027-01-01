import { SITE } from '../config/site'

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s)
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s))
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
const touch = matchMedia('(hover: none)').matches

/* ------------------------------------------------------------ header */
function header() {
  const h = $('#site-header')
  if (!h) return
  let last = scrollY
  let ticking = false
  const update = () => {
    const y = scrollY
    h.dataset.state = y > 40 ? 'scrolled' : 'top'
    const menuOpen = $('#menu-panel')?.dataset.open === 'true'
    h.dataset.hidden = String(!menuOpen && y > 400 && y > last + 4)
    if (y < last - 4 || y < 400) h.dataset.hidden = 'false'
    last = y
    ticking = false
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update) } }, { passive: true })
  update()
  // Keep the header visible while keyboard focus is inside it.
  h.addEventListener('focusin', () => (h.dataset.hidden = 'false'))
}

/* -------------------------------------------------------------- menu */
function menu() {
  const panel = $('#menu-panel')
  if (!panel) return
  const openers = $$('[data-menu-open]')
  const set = (open: boolean) => {
    panel.dataset.open = String(open)
    panel.setAttribute('aria-hidden', String(!open))
    panel.toggleAttribute('inert', !open)
    openers.forEach((b) => b.setAttribute('aria-expanded', String(open)))
    document.documentElement.style.overflow = open ? 'hidden' : ''
    if (open) setTimeout(() => $<HTMLButtonElement>('[data-menu-close]', panel)?.focus(), 50)
  }
  openers.forEach((b) => b.addEventListener('click', () => set(true)))
  $$('[data-menu-close]', panel).forEach((b) => b.addEventListener('click', () => set(false)))
  $$('a', panel).forEach((a) => a.addEventListener('click', () => set(false)))
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && panel.dataset.open === 'true') set(false) })
}

/* ------------------------------------------------------------ reveal */
function reveal() {
  const els = $$('[data-reveal], [data-split], .draw, [data-count]')
  if (!('IntersectionObserver' in window) || reduced) {
    els.forEach((e) => e.classList.add('in'))
    $$('[data-count]').forEach(countUp)
    return
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const en of entries) {
        if (!en.isIntersecting) continue
        const el = en.target as HTMLElement
        el.classList.add('in')
        if (el.hasAttribute('data-count')) countUp(el)
        io.unobserve(el)
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  )
  els.forEach((e) => io.observe(e))

  // On touch screens, photos bloom into colour as they pass the middle of the screen.
  if (touch) {
    const cio = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.target.classList.toggle('is-color', en.isIntersecting)),
      { rootMargin: '-35% 0px -35% 0px' },
    )
    $$('.mono').forEach((e) => cio.observe(e))
  }
}

function countUp(el: HTMLElement) {
  const to = Number(el.dataset.count)
  const dec = Number(el.dataset.decimals || 0)
  if (!Number.isFinite(to) || reduced) return
  const dur = 1600
  const t0 = performance.now()
  const fmt = (v: number) => v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec })
  const tick = (t: number) => {
    const p = Math.min(1, (t - t0) / dur)
    el.textContent = fmt(to * (1 - Math.pow(1 - p, 4)))
    if (p < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

/* -------------------------------------------------------------- hero */
function hero() {
  const root = $('[data-hero]')
  if (!root) return
  const slides = $$('.hero-slide', root)
  const dots = $$<HTMLButtonElement>('.hero-dot', root)
  const counter = $('[data-hero-count]', root)
  const ms = Number(root.dataset.interval || 7000)
  root.style.setProperty('--hero-ms', `${ms}ms`)
  let i = 0
  let timer = 0
  let paused = false
  let started = false
  const go = (n: number) => {
    i = (n + slides.length) % slides.length
    const target = slides[i]
    if (!target.classList.contains('is-ready')) { target.classList.add('is-ready'); void target.offsetWidth }
    slides.forEach((s, k) => {
      s.classList.toggle('is-active', k === i)
      s.setAttribute('aria-hidden', String(k !== i))
    })
    // Render (and so load) the upcoming slide a moment after this one appears.
    const upcoming = slides[(i + 1) % slides.length]
    setTimeout(() => upcoming.classList.add('is-ready'), i === 0 && !started ? 2500 : 400)
    started = true
    dots.forEach((d, k) => {
      d.classList.remove('is-active')
      d.classList.toggle('is-done', k < i)
      d.setAttribute('aria-current', String(k === i))
    })
    void dots[i]?.offsetWidth // restart the progress animation
    dots[i]?.classList.add('is-active')
    if (counter) counter.textContent = String(i + 1).padStart(2, '0')
    schedule()
  }
  const schedule = () => {
    clearTimeout(timer)
    if (!paused && !reduced) timer = window.setTimeout(() => go(i + 1), ms)
  }
  dots.forEach((d, k) => d.addEventListener('click', () => go(k)))
  $('[data-hero-prev]', root)?.addEventListener('click', () => go(i - 1))
  $('[data-hero-next]', root)?.addEventListener('click', () => go(i + 1))
  const pause = (p: boolean) => { paused = p; root.classList.toggle('hero-paused', p); if (p) clearTimeout(timer); else schedule() }
  document.addEventListener('visibilitychange', () => pause(document.hidden))
  // Swipe on touch screens
  let x0 = 0
  root.addEventListener('touchstart', (e) => (x0 = e.touches[0].clientX), { passive: true })
  root.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - x0
    if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1))
  })
  go(0)
}

/* ------------------------------------------------------------- clock */
function clock() {
  $$('[data-clock]').forEach((el) => {
    const f = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: el.dataset.clock })
    const tick = () => (el.textContent = f.format(new Date()))
    tick()
    setInterval(tick, 20_000)
  })
}

/* ------------------------------------------------------ enquiry forms */
type Fields = Record<string, string>
const LABELS: Record<string, string> = {
  route: 'Route', month: 'Month', year: 'Year', dates: 'Preferred dates', climbers: 'Climbers', adults: 'Adults', children: 'Children',
  experience: 'Hiking experience', comfort: 'Comfort level', extras: 'Add-ons', name: 'Name', email: 'Email', phone: 'Phone / WhatsApp',
  country: 'Country', message: 'Message', tour: 'Tour',
}

function collect(form: HTMLFormElement): Fields {
  const data = new FormData(form)
  const out: Fields = {}
  for (const [k, v] of data.entries()) {
    if (typeof v !== 'string' || !v.trim() || k.startsWith('_')) continue
    out[k] = out[k] ? `${out[k]}, ${v}` : v.trim()
  }
  return out
}

function compose(subject: string, f: Fields) {
  const lines = Object.entries(f).map(([k, v]) => `${LABELS[k] ?? k}: ${v}`)
  return `${subject}\n\n${lines.join('\n')}`
}

async function send(form: HTMLFormElement) {
  const f = collect(form)
  const subject = form.dataset.subject || 'New enquiry from the website'
  const text = compose(subject, f)
  const done = $('[data-form-done]', form.parentElement ?? document)
  const err = $('[data-form-error]', form)
  const btn = $<HTMLButtonElement>('[type=submit]', form)
  err?.setAttribute('hidden', '')

  if (SITE.formEndpoint) {
    btn?.setAttribute('disabled', '')
    try {
      const res = await fetch(SITE.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ subject, ...f }),
      })
      if (!res.ok) throw new Error(String(res.status))
      form.setAttribute('hidden', '')
      done?.removeAttribute('hidden')
      done?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' })
    } catch {
      err?.removeAttribute('hidden')
    } finally {
      btn?.removeAttribute('disabled')
    }
    return
  }

  // No endpoint configured: hand the enquiry to WhatsApp (or email), pre-filled.
  const via = (form.querySelector<HTMLInputElement>('input[name="_via"]:checked')?.value) || 'whatsapp'
  const url = via === 'email'
    ? `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`
    : `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`
  window.open(url, via === 'email' ? '_self' : '_blank', 'noopener')
  form.setAttribute('hidden', '')
  done?.removeAttribute('hidden')
}

function forms() {
  $$<HTMLFormElement>('form[data-enquiry]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault()
      if (!form.reportValidity()) return
      send(form)
    })
  })
  $$<HTMLFormElement>('form[data-newsletter]').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault()
      const email = new FormData(form).get('email') as string
      if (SITE.formEndpoint) {
        try { await fetch(SITE.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ subject: 'Newsletter sign-up', email }) }) } catch { /* ignore */ }
      } else {
        location.href = `mailto:${SITE.email}?subject=${encodeURIComponent('Newsletter sign-up')}&body=${encodeURIComponent(`Please add ${email} to your climbing notes.`)}`
      }
      form.querySelector('div')?.setAttribute('hidden', '')
      $('[data-newsletter-done]', form)?.classList.remove('hidden')
    })
  })
}

/* ----------------------------------------------------------- planner */
function planner() {
  const root = $('[data-planner]')
  if (!root) return
  const form = $<HTMLFormElement>('form', root)!
  const steps = $$('[data-step]', root)
  const bar = $('[data-plan-bar]', root)
  const label = $('[data-plan-label]', root)
  const back = $<HTMLButtonElement>('[data-plan-back]', root)!
  const next = $<HTMLButtonElement>('[data-plan-next]', root)!
  const submit = $<HTMLButtonElement>('[data-plan-submit]', root)!
  let i = 0

  // Prefill from ?route=&month=&climbers=
  const q = new URLSearchParams(location.search)
  for (const key of ['route', 'month', 'climbers']) {
    const v = q.get(key)
    if (!v) continue
    const radio = form.querySelector<HTMLInputElement>(`input[name="${key}"][value="${CSS.escape(v)}"], input[name="${key}"][data-slug="${CSS.escape(v)}"]`)
    if (radio) radio.checked = true
    const input = form.querySelector<HTMLInputElement>(`input[name="${key}"]:not([type=radio])`)
    if (input) input.value = v
  }

  const show = (n: number) => {
    i = Math.max(0, Math.min(steps.length - 1, n))
    steps.forEach((s, k) => s.toggleAttribute('hidden', k !== i))
    back.toggleAttribute('hidden', i === 0)
    next.toggleAttribute('hidden', i === steps.length - 1)
    submit.toggleAttribute('hidden', i !== steps.length - 1)
    if (bar) bar.style.transform = `scaleX(${(i + 1) / steps.length})`
    if (label) label.textContent = `Step ${i + 1} of ${steps.length} · ${steps[i].dataset.step}`
    summary()
  }
  const valid = () => {
    const fields = $$<HTMLInputElement>('input, select, textarea', steps[i])
    return fields.every((f) => f.reportValidity())
  }
  const summary = () => {
    const f = collect(form)
    $$('[data-plan-summary], [data-plan-summary-static]').forEach((out) => {
      out.innerHTML = ''
      for (const k of ['route', 'month', 'year', 'climbers', 'experience', 'extras']) {
        if (!f[k]) continue
        const row = document.createElement('div')
        row.className = 'flex justify-between gap-4 border-b border-line-inv py-2.5'
        const dt = document.createElement('dt'); dt.className = 'text-white/50'; dt.textContent = LABELS[k]
        const dd = document.createElement('dd'); dd.className = 'text-right'; dd.textContent = f[k]
        row.append(dt, dd); out.append(row)
      }
    })
  }
  next.addEventListener('click', () => { if (valid()) { show(i + 1); root.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }) } })
  back.addEventListener('click', () => show(i - 1))
  form.addEventListener('change', summary)
  // Auto-advance after choosing a single-choice tile on the first steps.
  $$<HTMLInputElement>('[data-autoadvance] input[type=radio]', root).forEach((r) =>
    r.addEventListener('change', () => setTimeout(() => show(i + 1), 280)),
  )
  // Stepper buttons
  $$('[data-stepper]', root).forEach((s) => {
    const input = $<HTMLInputElement>('input', s)!
    $$<HTMLButtonElement>('button', s).forEach((b) =>
      b.addEventListener('click', () => {
        const min = Number(input.min || 1), max = Number(input.max || 30)
        input.value = String(Math.min(max, Math.max(min, Number(input.value || 0) + Number(b.dataset.delta))))
        summary()
      }),
    )
  })
  show(q.get('route') ? 1 : 0)
}

/* ------------------------------------------------------ route finder */
function finder() {
  const root = $('[data-finder]')
  if (!root) return
  const routes: { slug: string; name: string; days: number; difficulty: number; traffic: number; scenery: number; accommodation: string; success: number; price: string; tagline: string }[] =
    JSON.parse($('script[type="application/json"]', root)!.textContent || '[]')
  const qs = $$('[data-q]', root)
  const result = $('[data-finder-result]', root)!
  const progress = $('[data-finder-progress]', root)
  const answers: Record<string, string> = {}
  let i = 0
  const show = (n: number) => {
    i = n
    qs.forEach((q, k) => q.toggleAttribute('hidden', k !== i))
    result.toggleAttribute('hidden', i < qs.length)
    if (progress) progress.textContent = i < qs.length ? `Question ${i + 1} of ${qs.length}` : 'Your match'
  }
  const score = () => {
    const days = Number(answers.days || 7)
    const ranked = routes
      .map((r) => {
        let s = 0
        s -= Math.abs(r.days - days) * 3
        if (r.days > days) s -= 6
        if (answers.exp === 'new') s += (5 - r.difficulty) * 1.5 + r.success / 20
        if (answers.exp === 'fit') s += r.success / 25 + r.scenery
        if (answers.exp === 'pro') s += r.difficulty + (5 - r.traffic)
        if (answers.pref === 'huts') s += r.accommodation === 'Huts' ? 12 : -4
        if (answers.pref === 'quiet') s += (5 - r.traffic) * 2
        if (answers.pref === 'views') s += r.scenery * 2
        if (answers.pref === 'success') s += r.success / 6
        return { r, s }
      })
      .sort((a, b) => b.s - a.s)
    return ranked.map((x) => x.r)
  }
  $$<HTMLButtonElement>('[data-a]', root).forEach((b) =>
    b.addEventListener('click', () => {
      const q = b.closest<HTMLElement>('[data-q]')!
      answers[q.dataset.q!] = b.dataset.a!
      if (i + 1 < qs.length) return show(i + 1)
      const [best, alt] = score()
      const set = (sel: string, v: string) => $$(sel, result).forEach((e) => (e.textContent = v))
      set('[data-r-name]', best.name)
      set('[data-r-tagline]', best.tagline)
      set('[data-r-days]', `${best.days} days`)
      set('[data-r-success]', `~${best.success}%`)
      set('[data-r-price]', best.price)
      set('[data-r-alt]', alt.name)
      $<HTMLAnchorElement>('[data-r-link]', result)!.href = `/kilimanjaro/${best.slug}`
      $<HTMLAnchorElement>('[data-r-plan]', result)!.href = `/plan?route=${best.slug}`
      $<HTMLAnchorElement>('[data-r-altlink]', result)!.href = `/kilimanjaro/${alt.slug}`
      show(qs.length)
    }),
  )
  $('[data-finder-restart]', root)?.addEventListener('click', () => show(0))
  show(0)
}

/* ------------------------------------------------------ month picker */
function months() {
  const root = $('[data-months]')
  if (!root) return
  const data: { name: string; verdict: string; temp: string; crowds: string; note: string; rain: number }[] = JSON.parse($('script[type="application/json"]', root)!.textContent || '[]')
  const bars = $$<HTMLButtonElement>('[data-m]', root)
  const set = (sel: string, v: string) => { const el = $(sel, root); if (el) el.textContent = v }
  const pick = (k: number) => {
    bars.forEach((b, j) => { b.setAttribute('aria-pressed', String(j === k)); b.classList.toggle('is-on', j === k) })
    const m = data[k]
    set('[data-mo-name]', m.name)
    set('[data-mo-verdict]', m.verdict)
    set('[data-mo-temp]', m.temp)
    set('[data-mo-crowds]', m.crowds)
    set('[data-mo-rain]', `~${m.rain} mm`)
    set('[data-mo-note]', m.note)
    const card = $('[data-mo-card]', root)
    if (card && !reduced) { card.classList.remove('plan-step'); void card.offsetWidth; card.classList.add('plan-step') }
  }
  bars.forEach((b, k) => b.addEventListener('click', () => pick(k)))
  pick(Number(root.dataset.start ?? new Date().getMonth()))
}

/* ---------------------------------------------------------- lightbox */
function lightbox() {
  const dlg = $<HTMLDialogElement>('#lightbox')
  if (!dlg) return
  const img = $<HTMLImageElement>('img', dlg)!
  const cap = $('[data-lb-cap]', dlg)
  const items = $$<HTMLAnchorElement>('[data-lightbox]')
  let i = 0
  const show = (n: number) => {
    i = (n + items.length) % items.length
    const a = items[i]
    img.src = a.href
    img.alt = a.dataset.alt || ''
    if (cap) cap.textContent = `${String(i + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')} · ${a.dataset.alt || ''}`
  }
  items.forEach((a, k) =>
    a.addEventListener('click', (e) => {
      e.preventDefault()
      show(k)
      dlg.showModal()
      document.documentElement.style.overflow = 'hidden'
    }),
  )
  dlg.addEventListener('close', () => (document.documentElement.style.overflow = ''))
  $('[data-lb-prev]', dlg)?.addEventListener('click', () => show(i - 1))
  $('[data-lb-next]', dlg)?.addEventListener('click', () => show(i + 1))
  $('[data-lb-close]', dlg)?.addEventListener('click', () => dlg.close())
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close() })
  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(i - 1)
    if (e.key === 'ArrowRight') show(i + 1)
  })
}

/* ---------------------------------------------------------- carousel */
function carousels() {
  $$('[data-carousel]').forEach((root) => {
    const track = $('[data-track]', root)!
    const step = () => (track.firstElementChild as HTMLElement | null)?.getBoundingClientRect().width ?? 320
    $('[data-prev]', root)?.addEventListener('click', () => track.scrollBy({ left: -step() - 24, behavior: 'smooth' }))
    $('[data-next]', root)?.addEventListener('click', () => track.scrollBy({ left: step() + 24, behavior: 'smooth' }))
  })
}

/* ----------------------------------------------------- jump navigation */
function jumpnav() {
  const nav = $('[data-jumpnav]')
  if (!nav) return
  const links = $$<HTMLAnchorElement>('a[href^="#"]', nav)
  const map = new Map(links.map((a) => [a.hash.slice(1), a]))
  const io = new IntersectionObserver(
    (entries) => {
      for (const en of entries) {
        if (!en.isIntersecting) continue
        links.forEach((l) => l.removeAttribute('aria-current'))
        const a = map.get(en.target.id)
        if (a) {
          a.setAttribute('aria-current', 'true')
          const track = a.parentElement?.closest<HTMLElement>('.scroll-x') ?? nav
          track.scrollTo({ left: a.offsetLeft - track.clientWidth / 2 + a.offsetWidth / 2, behavior: 'smooth' })
        }
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  )
  map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s) })
}

header()
menu()
reveal()
hero()
clock()
forms()
planner()
finder()
months()
lightbox()
carousels()
jumpnav()
