// Home da última festa do Porks Sobradinho (11 e 12/12/2026).
// A home de sempre continua em Home.jsx; App.jsx escolhe qual entra.
import { useEffect, useRef, useState } from 'react'
import './home.css'
import './festa.css'

const IMG = '/images/festa'
const MAPS = 'https://maps.google.com/?cid=2138163599891563158'
const INSTA = 'https://www.instagram.com/porks_sobradinho/'
const FONE = '(61) 9 3500-3917'
const INICIO = new Date('2026-12-11T20:00:00-03:00').getTime()
const FIM = new Date('2026-12-13T02:00:00-03:00').getTime()

const RESERVAS_URL = 'https://reservas.sobradinhoporks.com.br/reserva'
function reservaLink(secao, data) {
  const sp = new URLSearchParams()
  if (data) sp.set('date', data)
  sp.set('utm_source', 'site'); sp.set('utm_medium', 'home'); sp.set('utm_campaign', 'ultima_festa'); sp.set('utm_content', secao)
  return `${RESERVAS_URL}?${sp}`
}
// clique em reservar = conversão do Google Ads
function conversao() {
  if (typeof window.gtag === 'function') window.gtag('event', 'conversion', { send_to: 'AW-17637617336/UOtdCOa115AcELjdotpB' })
}
function Reservar({ secao, data, className, children }) {
  return <a href={reservaLink(secao, data)} className={className} onClick={conversao}>{children}</a>
}

const ICONES = {
  cal: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
  seta: <path d="M5 12h14M13 6l6 6-6 6" />,
  mapa: <><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  relogio: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  fone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  insta: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" fill="currentColor" /></>,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  fechar: <path d="M6 6l12 12M18 6L6 18" />,
  play: <path d="M8 5v14l11-7z" fill="currentColor" stroke="none" />,
  disco: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="2.5" /></>,
  guitarra: <><path d="M14 10l6-6M18 2l4 4" /><path d="M11.5 8.5a3.5 3.5 0 0 0-4.9.3c-.8.9-.6 1.7-1.6 2.5C3.3 12.7 2 14 3.6 17.4 5 20.3 8 21.7 10.6 20c.8-.5 1.6-.8 2.5-1.6.8-.8 1.4-1.6 1.5-2.4.2-1.2-.6-2-1.4-2.6" /><circle cx="9" cy="15" r="1.4" /></>,
  copo: <><path d="M6 4h12l-1.5 16h-9z" /><path d="M6.5 9h11" /></>,
}
function Ico({ n, className = 'hm-ico' }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONES[n]}</svg>
}

/* ── contagem até a festa ── */
function useAgora(ms) {
  const [agora, setAgora] = useState(() => Date.now())
  useEffect(() => { const t = setInterval(() => setAgora(Date.now()), ms); return () => clearInterval(t) }, [ms])
  return agora
}
function Contagem() {
  const agora = useAgora(1000)
  if (agora >= FIM) return <p className="uf-cont uf-cont-fim">A última festa aconteceu. Obrigado, Sobradinho.</p>
  if (agora >= INICIO) return <p className="uf-cont uf-cont-ao-vivo"><i className="hm-pulso" aria-hidden="true" />A última festa está rolando agora</p>
  const s = Math.floor((INICIO - agora) / 1000)
  const partes = [[Math.floor(s / 86400), 'dias'], [Math.floor(s / 3600) % 24, 'horas'], [Math.floor(s / 60) % 60, 'min'], [s % 60, 'seg']]
  return (
    <div className="uf-cont" aria-label={`Faltam ${partes[0][0]} dias e ${partes[1][0]} horas para a sexta, 20h`}>
      <span className="uf-cont-rot">Começa sexta, 20h</span>
      <div className="uf-cont-num" aria-hidden="true">
        {partes.map(([v, r]) => <span key={r}><b key={v}>{String(v).padStart(2, '0')}</b><small>{r}</small></span>)}
      </div>
    </div>
  )
}

/* ── topo ── */
const LINKS = [
  { href: '#programacao', label: 'Programação' },
  { href: '#chope', label: 'Chope' },
  { href: '#despedida', label: 'Despedida' },
  { href: '#visite', label: 'Como chegar' },
]
function Topo() {
  const [aberto, setAberto] = useState(false)
  const [rolou, setRolou] = useState(false)
  useEffect(() => {
    const f = () => setRolou(window.scrollY > 24)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <header className={`hm-topo${rolou ? ' rolou' : ''}${aberto ? ' aberto' : ''}`}>
      <div className="hm-topo-in">
        <a href="#inicio" className="hm-logo" aria-label="Porks Sobradinho, início"><img src="/images/logo-porks.png" alt="Porks Sobradinho" width="120" height="56" /></a>
        <nav className="hm-nav" aria-label="Principal">
          {LINKS.map(l => <a key={l.href} href={l.href}>{l.label}</a>)}
        </nav>
        <Reservar secao="nav" className="hm-btn hm-btn-sm hm-btn-amb hm-topo-cta"><Ico n="cal" />Reservar</Reservar>
        <button type="button" className="hm-menu-btn" aria-label={aberto ? 'Fechar menu' : 'Abrir menu'} aria-expanded={aberto} onClick={() => setAberto(a => !a)}>
          <Ico n={aberto ? 'fechar' : 'menu'} />
        </button>
      </div>
      {aberto && (
        <nav className="hm-gaveta" aria-label="Menu">
          {LINKS.map(l => <a key={l.href} href={l.href} onClick={() => setAberto(false)}>{l.label}<Ico n="seta" /></a>)}
          <a href="/cardapio" onClick={() => setAberto(false)}>Cardápio<Ico n="seta" /></a>
        </nav>
      )}
    </header>
  )
}

/* ── capa ── */
function Hero() {
  return (
    <section className="uf-hero" id="inicio">
      <div className="uf-hero-fotos" aria-hidden="true">
        <img className="uf-hf uf-hf-a" src={`${IMG}/nau.jpg`} alt="" fetchPriority="high" />
        <img className="uf-hf uf-hf-b" src={`${IMG}/velho-olho.jpg`} alt="" fetchPriority="high" />
      </div>
      <div className="uf-hero-in hm-wrap">
        <p className="hm-kicker uf-hero-kick">Porks Sobradinho · 2 anos</p>
        <h1 className="uf-h1"><span>A última festa</span><em>do Porks Sobradinho.</em></h1>
        <p className="uf-hero-sub">Sexta 11 e sábado 12 de dezembro, a partir das 20h. Rock ao vivo e 50 litros de chope de cortesia em cada noite.</p>
        <Contagem />
        <div className="hm-hero-btns">
          <Reservar secao="hero" className="hm-btn hm-btn-amb hm-btn-lg uf-cta"><Ico n="cal" />Reservar mesa pra última festa</Reservar>
          <a href="#programacao" className="hm-btn hm-btn-ghost hm-btn-lg">Ver programação</a>
        </div>
      </div>
      <div className="uf-faixa" aria-hidden="true">
        <div>{Array.from({ length: 2 }, (_, i) => <span key={i}>A última festa do Porks ✦ Sexta 11 e sábado 12.12 ✦ 20h ✦ 50 litros de chope por noite ✦ Porks Sobradinho ✦&nbsp;</span>)}</div>
      </div>
    </section>
  )
}

/* ── programação ── */
const TRIBUTO = ['Humberto Gessinger', 'Engenheiros do Hawaii', 'Biquíni Cavadão', 'Plebe Rude', 'Titãs', 'Detonautas', 'Raimundos', 'CPM 22', 'Paralamas do Sucesso']
function Programacao() {
  return (
    <section className="hm-sec hm-escuro uf-prog" id="programacao" aria-labelledby="uf-prog-t">
      <div className="hm-wrap">
        <div className="hm-cab">
          <p className="hm-kicker">Programação</p>
          <h2 id="uf-prog-t">Duas noites pra se despedir</h2>
          <p className="hm-cab-sub">Música a partir das 20h. A casa abre às 17h na sexta e às 16h no sábado.</p>
        </div>
        <div className="uf-noites">
          <article className="uf-noite">
            <a href="/bandas/marcos-ac-banda-nau-a-deriva" className="uf-noite-foto">
              <img src={`${IMG}/nau.jpg`} alt="Marcos AC tocando baixo e cantando com a Banda Nau à Deriva" loading="lazy" />
              <span className="uf-dia"><small>Sexta</small><b>11</b><small>Dez</small></span>
            </a>
            <div className="uf-noite-txt">
              <p className="hm-kicker">Sexta · 20h</p>
              <h3>Tributo ao Rock Nacional</h3>
              <p className="uf-banda">Marcos AC &amp; Banda Nau à Deriva</p>
              <ul className="uf-chips" aria-label="Repertório do tributo">
                {TRIBUTO.map(n => <li key={n}>{n}</li>)}
              </ul>
              <div className="uf-noite-btns">
                <Reservar secao="sexta" data="2026-12-11" className="hm-btn hm-btn-amb"><Ico n="cal" />Reservar pra sexta</Reservar>
                <a href="/bandas/marcos-ac-banda-nau-a-deriva" className="uf-link">Ver a banda<Ico n="seta" /></a>
              </div>
            </div>
          </article>

          <article className="uf-noite uf-noite-sab">
            <a href="/bandas/velho-olho-vermelho" className="uf-noite-foto">
              <img src={`${IMG}/velho-olho.jpg`} alt="Vocalista da Velho Olho Vermelho cantando com a banda" loading="lazy" />
              <span className="uf-dia"><small>Sábado</small><b>12</b><small>Dez</small></span>
            </a>
            <div className="uf-noite-txt">
              <p className="hm-kicker">Sábado · 20h · Pra fechar</p>
              <h3>Velho Olho Vermelho</h3>
              <p className="uf-banda">Patrimônio do rock de Sobradinho, na última noite da casa.</p>
              <a href="/bandas/dj-irak" className="uf-dj">
                <img src={`${IMG}/dj-irak.jpg`} alt="" loading="lazy" width="64" height="64" />
                <span><small>E ainda</small><b>DJ Irak no flashback</b><em>@djirakbsb</em></span>
                <Ico n="disco" className="hm-ico uf-dj-disco" />
              </a>
              <div className="uf-noite-btns">
                <Reservar secao="sabado" data="2026-12-12" className="hm-btn hm-btn-amb"><Ico n="cal" />Reservar pro sábado</Reservar>
                <a href="/bandas/velho-olho-vermelho" className="uf-link">Ver a banda<Ico n="seta" /></a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

/* ── chope de cortesia ── */
function useVisto(ref) {
  const [visto, setVisto] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisto(true); ob.disconnect() } }, { threshold: 0.35 })
    ob.observe(ref.current)
    return () => ob.disconnect()
  }, [ref])
  return visto
}
function Contador({ ate, ligado }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!ligado) return
    const t0 = performance.now(), dur = 1600
    let id
    const passo = agora => {
      const t = Math.min(1, (agora - t0) / dur)
      setN(Math.round(ate * (1 - Math.pow(1 - t, 3))))
      if (t < 1) id = requestAnimationFrame(passo)
    }
    id = requestAnimationFrame(passo)
    return () => cancelAnimationFrame(id)
  }, [ligado, ate])
  return <>{n}</>
}
function Chope() {
  const ref = useRef(null)
  const visto = useVisto(ref)
  return (
    <section className="hm-sec hm-claro uf-chope" id="chope" aria-labelledby="uf-chope-t" ref={ref}>
      <div className="hm-wrap uf-chope-in">
        <div className={`uf-copo${visto ? ' cheio' : ''}`} aria-hidden="true">
          <img src={`${IMG}/chope.jpg`} alt="" loading="lazy" />
          <span className="uf-copo-num"><b><Contador ate={160} ligado={visto} /></b><small>copos por noite</small></span>
        </div>
        <div>
          <p className="hm-kicker">Cortesia nas duas noites</p>
          <h2 id="uf-chope-t">50 litros de chope por noite</h2>
          <p className="uf-chope-sub">Chope Puro Malte Cruls de cortesia na sexta e no sábado. Dá uns 160 copos por noite, então quem chega cedo pega.</p>
          <ol className="uf-regras">
            <li><span><Ico n="copo" /></span><b>1 copo de 300 ml por pessoa</b></li>
            <li><span><Ico n="relogio" /></span><b>Vale até acabar os 50 litros da noite</b></li>
            <li><span><Ico n="cal" /></span><b>Sexta 11 e sábado 12 de dezembro</b></li>
          </ol>
          <Reservar secao="chope" className="hm-btn hm-btn-amb"><Ico n="cal" />Garantir minha mesa</Reservar>
        </div>
      </div>
    </section>
  )
}

/* ── despedida + reel ── */
function Despedida() {
  const [tocando, setTocando] = useState(false)
  const video = useRef(null)
  const tocar = () => { setTocando(true); requestAnimationFrame(() => video.current?.play()) }
  return (
    <section className="hm-sec hm-escuro uf-desp" id="despedida" aria-labelledby="uf-desp-t">
      <div className="hm-wrap uf-desp-in">
        <div className="uf-desp-txt">
          <p className="hm-kicker">Por que é a última</p>
          <h2 id="uf-desp-t">Obrigado, Sobradinho.</h2>
          <p>Nesta semana o Porks Sobradinho completa 2 anos. Com as dificuldades de fazer cultura e música no local, a gente decidiu encerrar as operações do Porks em Sobradinho.</p>
          <p>E a gente quer encerrar celebrando, com rock ao vivo, chope gelado e quem esteve com a gente nesses 2 anos.</p>
          <p>A música continua na cidade com o Sobra Rock, da produtora BMA.</p>
          <p className="uf-assina">O Porks vai encerrar. A música e a cultura seguem.</p>
        </div>
        <div className="uf-reel">
          {tocando
            ? <video ref={video} src={`${IMG}/reel.mp4`} poster={`${IMG}/reel-capa.jpg`} controls playsInline />
            : (
              <button type="button" className="uf-reel-capa" onClick={tocar} aria-label="Assistir o vídeo da última festa">
                <img src={`${IMG}/reel-capa.jpg`} alt="" loading="lazy" />
                <span className="uf-play"><Ico n="play" /></span>
                <span className="uf-reel-rot">Assista a programação · 39 s</span>
              </button>
            )}
        </div>
      </div>
    </section>
  )
}

/* ── visite + dúvidas ── */
const DUVIDAS = [
  { q: 'Como funciona o chope de cortesia?', a: 'Em cada noite tem 50 litros de chope Puro Malte Cruls. É 1 copo de 300 ml por pessoa, até acabar. Dá uns 160 copos por noite.' },
  { q: 'Que horas começa?', a: 'A música começa às 20h, na sexta e no sábado. A casa abre às 17h na sexta e às 16h no sábado.' },
  { q: 'Precisa reservar?', a: 'Pra garantir lugar, sim. Escolha o dia e quantas pessoas vêm no nosso sistema de reservas. A confirmação chega no seu WhatsApp.' },
  { q: 'O Porks vai fechar mesmo?', a: 'Vai. O Porks vai encerrar as operações em Sobradinho, e esta é a última festa da casa. A música continua na cidade com o Sobra Rock.' },
]
function Visite() {
  return (
    <section className="hm-sec hm-claro" id="visite" aria-labelledby="hm-vis-t">
      <div className="hm-wrap hm-visite">
        <div>
          <p className="hm-kicker">Como chegar</p>
          <h2 id="hm-vis-t">Te esperamos em Sobradinho</h2>
          <ul className="hm-info">
            <li><Ico n="relogio" /><span><b>Sexta 11, a partir das 17h</b>Sábado 12, a partir das 16h. Música às 20h.</span></li>
            <li><Ico n="mapa" /><span><b>Sobradinho, DF</b><a href={MAPS} target="_blank" rel="noopener noreferrer">Abrir no Google Maps</a></span></li>
            <li><Ico n="fone" /><span><b>{FONE}</b>Exclusivo pra reservas</span></li>
            <li><Ico n="insta" /><span><b>@porks_sobradinho</b><a href={INSTA} target="_blank" rel="noopener noreferrer">Seguir no Instagram</a></span></li>
          </ul>
        </div>
        <div>
          <h3 className="hm-duv-t">Dúvidas rápidas</h3>
          <div className="hm-duvidas">
            {DUVIDAS.map(d => (
              <details key={d.q}>
                <summary>{d.q}<span aria-hidden="true">+</span></summary>
                <p>{d.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Rodape() {
  return (
    <footer className="hm-rodape">
      <div className="hm-wrap">
        <div className="hm-fim uf-fim">
          <h2>Vem celebrar com a gente.</h2>
          <div className="uf-fim-btns">
            <Reservar secao="footer-sexta" data="2026-12-11" className="hm-btn hm-btn-amb hm-btn-lg"><Ico n="guitarra" />Sexta 11 · Rock nacional</Reservar>
            <Reservar secao="footer-sabado" data="2026-12-12" className="hm-btn hm-btn-amb hm-btn-lg"><Ico n="guitarra" />Sábado 12 · Velho Olho</Reservar>
          </div>
        </div>
        <div className="hm-rod-linha">
          <img src="/images/logo-porks.png" alt="Porks Sobradinho" width="96" height="45" loading="lazy" />
          <nav aria-label="Rodapé">
            <a href="/cardapio">Cardápio</a>
            <a href={INSTA} target="_blank" rel="noopener noreferrer">Instagram</a>
          </nav>
        </div>
        <p className="hm-copy">© 2026 Porks Sobradinho · Porco & Chope · Sobradinho, DF</p>
      </div>
    </footer>
  )
}

// barra fixa no celular: aparece depois da capa
function BarraCelular() {
  const [mostra, setMostra] = useState(false)
  useEffect(() => {
    const topo = document.getElementById('inicio')
    if (!topo) return
    const ob = new IntersectionObserver(([e]) => setMostra(!e.isIntersecting), { threshold: 0.05 })
    ob.observe(topo)
    return () => ob.disconnect()
  }, [])
  return (
    <div className={`hm-barra${mostra ? ' on' : ''}`}>
      <Reservar secao="sticky" className="hm-btn hm-btn-amb"><Ico n="cal" />Reservar mesa</Reservar>
      <a href="#programacao" className="hm-btn hm-btn-ghost">Programação</a>
    </div>
  )
}

function rolarAte(alvo) {
  const topo = document.querySelector('.hm-topo')?.offsetHeight || 0
  const de = window.scrollY
  const ate = Math.max(0, alvo.getBoundingClientRect().top + de - topo - 8)
  const dist = ate - de
  const dur = Math.min(1200, Math.max(750, Math.abs(dist) * 0.5))
  const t0 = performance.now()
  const curva = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
  const passo = agora => {
    const t = Math.min(1, (agora - t0) / dur)
    window.scrollTo(0, de + dist * curva(t))
    if (t < 1) requestAnimationFrame(passo)
  }
  requestAnimationFrame(passo)
}

const REVELA = '.hm-cab, .uf-noite, .uf-chips li, .uf-copo, .uf-chope-in > div:last-child, .uf-regras li, .uf-desp-txt > *, .uf-reel, .hm-visite > div, .hm-fim'
function useRevela() {
  useEffect(() => {
    const ob = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); ob.unobserve(e.target) }
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
    document.querySelectorAll(REVELA).forEach(el => {
      const irmaos = [...el.parentElement.children]
      el.style.setProperty('--d', `${Math.min(irmaos.indexOf(el), 8) * 60}ms`)
      el.classList.add('hm-rv')
      ob.observe(el)
    })
    return () => ob.disconnect()
  }, [])
}

export default function Festa() {
  useRevela()
  useEffect(() => {
    document.title = 'A última festa do Porks Sobradinho · 11 e 12 de dezembro'
    const clique = e => {
      const a = e.target.closest('a[href^="#"]')
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return
      const alvo = document.getElementById(a.getAttribute('href').slice(1))
      if (!alvo) return
      e.preventDefault()
      rolarAte(alvo)
      history.replaceState(null, '', a.getAttribute('href'))
    }
    document.addEventListener('click', clique)
    return () => document.removeEventListener('click', clique)
  }, [])
  return (
    <div className="hm uf">
      <a href="#programacao" className="hm-pular">Pular pro conteúdo</a>
      <Topo />
      <main>
        <Hero />
        <Programacao />
        <Chope />
        <Despedida />
        <Visite />
      </main>
      <Rodape />
      <BarraCelular />
    </div>
  )
}
