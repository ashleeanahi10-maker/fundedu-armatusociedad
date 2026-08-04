import { useState, useMemo } from 'react'

// Paleta oficial FundEdu (Manual de Marketing, sección 3.1)
const PALETTE = ['#0396A6', '#0AA6A6', '#2EA684', '#5ABF69', '#83D95B']

/* ---------- TUTORIAL ---------- */

const TUTORIAL_STEPS = [
  {
    icon: 'cards',
    title: 'Bienvenido al taller',
    body: 'Hoy vas a construir empresas reales desde cero. Trabajando en equipo, con estrategia y un poco de suerte.',
  },
  {
    icon: 'target',
    title: 'El objetivo',
    body: 'Existen 11 tipos de sociedad. Vas a armar cada una eligiendo sus características correctas.',
  },
  {
    icon: 'group',
    title: 'Cómo se juega',
    body: 'Por cada sociedad verás 5 categorías: capital, socios, responsabilidad, impuestos y transmisión. Elige la opción correcta en cada una.',
  },
  {
    icon: 'flag',
    title: 'Comprueba tu respuesta',
    body: 'Cuando termines las 5 categorías, pulsa "Comprobar". Verás en verde lo correcto y en rojo lo que falló.',
  },
  {
    icon: 'trophy',
    title: 'Suma puntos',
    body: 'Cada categoría correcta suma un punto. Al final verás tu puntaje total sobre 55.',
  },
]

function Icon({ name }) {
  const common = { width: 28, height: 28, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }
  switch (name) {
    case 'cards':
      return (
        <svg {...common}>
          <rect x="3" y="6" width="12" height="15" rx="2" transform="rotate(-8 9 13.5)" />
          <rect x="8" y="4" width="12" height="15" rx="2" />
        </svg>
      )
    case 'target':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="12" cy="12" r="0.5" />
        </svg>
      )
    case 'group':
      return (
        <svg {...common}>
          <circle cx="8" cy="9" r="3" />
          <circle cx="16" cy="9" r="3" />
          <path d="M2 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
          <path d="M10 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
        </svg>
      )
    case 'flag':
      return (
        <svg {...common}>
          <path d="M5 3v18" />
          <path d="M5 4h11l-2.5 4L16 12H5" />
        </svg>
      )
    case 'trophy':
      return (
        <svg {...common}>
          <path d="M8 4h8v4a4 4 0 0 1-8 0V4Z" />
          <path d="M8 5H5a3 3 0 0 0 3 5" />
          <path d="M16 5h3a3 3 0 0 1-3 5" />
          <path d="M10 15h4" />
          <path d="M12 12v6" />
          <path d="M8 20h8" />
        </svg>
      )
    default:
      return null
  }
}

/* ---------- DATOS DEL JUEGO (11 sociedades) ---------- */

const CATEGORIES = [
  { key: 'capital', label: 'Capital mínimo' },
  { key: 'socios', label: 'Socios' },
  { key: 'responsabilidad', label: 'Responsabilidad' },
  { key: 'impuestos', label: 'Impuestos' },
  { key: 'transmision', label: 'Transmisión de la propiedad' },
]

const SOCIEDADES = [
  {
    id: 'empresario',
    name: 'Empresario individual',
    capital: 'No hay capital mínimo',
    socios: 'Solo el empresario',
    responsabilidad: 'Ilimitada',
    impuestos: 'IRPF',
    transmision: 'No aplica',
  },
  {
    id: 'comunidad',
    name: 'Comunidad de bienes',
    capital: 'No hay capital mínimo',
    socios: 'Mínimo 2',
    responsabilidad: 'Ilimitada',
    impuestos: 'IRPF',
    transmision: 'Restringida',
  },
  {
    id: 'civil',
    name: 'Sociedad civil',
    capital: 'No hay capital mínimo',
    socios: 'Mínimo 2',
    responsabilidad: 'Ilimitada',
    impuestos: 'IRPF o IS',
    transmision: 'Restringida',
  },
  {
    id: 'colectiva',
    name: 'Sociedad colectiva',
    capital: 'No hay capital mínimo',
    socios: 'Mínimo 2',
    responsabilidad: 'Ilimitada y solidaria',
    impuestos: 'IS',
    transmision: 'No aplica',
  },
  {
    id: 'comanditaria_simple',
    name: 'Sociedad comanditaria simple',
    capital: 'No hay capital mínimo',
    socios: 'Mínimo 2: 1 colectivo y 1 comanditario',
    responsabilidad: 'Ilimitada (colectivos) / limitada (comanditarios)',
    impuestos: 'IS',
    transmision: 'Restringida',
  },
  {
    id: 'comanditaria_acciones',
    name: 'Sociedad comanditaria por acciones',
    capital: '60.000€ en acciones (25% desembolsado)',
    socios: 'Mínimo 2: 1 colectivo y 1 comanditario',
    responsabilidad: 'Ilimitada (colectivos) / limitada (comanditarios)',
    impuestos: 'IS',
    transmision: 'Restringida',
  },
  {
    id: 'anonima',
    name: 'Sociedad anónima',
    capital: '60.000€ en acciones (25% desembolsado)',
    socios: 'Mínimo 1',
    responsabilidad: 'Limitada',
    impuestos: 'IS',
    transmision: 'Libre',
  },
  {
    id: 'limitada',
    name: 'Sociedad limitada',
    capital: '3.000€ en participaciones (100% desembolsado)',
    socios: 'Mínimo 1',
    responsabilidad: 'Limitada',
    impuestos: 'IS',
    transmision: 'Restringida',
  },
  {
    id: 'limitada_nueva',
    name: 'Sociedad limitada nueva empresa',
    capital: 'Entre 3.000€ y 120.000€',
    socios: 'Mínimo 1, máximo 5',
    responsabilidad: 'Limitada',
    impuestos: 'IS',
    transmision: 'Restringida',
  },
  {
    id: 'cooperativa',
    name: 'Cooperativa',
    capital: 'Fijado en los estatutos',
    socios: 'Mínimo 3',
    responsabilidad: 'Limitada',
    impuestos: 'IS',
    transmision: 'Restringida',
  },
  {
    id: 'laboral',
    name: 'Sociedad laboral',
    capital: '60.000€ (SA) o 3.000€ (SL), 100% desembolsado',
    socios: 'Mínimo 2',
    responsabilidad: 'Limitada',
    impuestos: 'IS',
    transmision: 'Restringida',
  },
]

// valores únicos por categoría, para generar distractores
const CATEGORY_VALUES = CATEGORIES.reduce((acc, cat) => {
  acc[cat.key] = [...new Set(SOCIEDADES.map((s) => s[cat.key]))]
  return acc
}, {})

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5)
}

function buildOptions(sociedad) {
  const options = {}
  CATEGORIES.forEach(({ key }) => {
    const correct = sociedad[key]
    const distractors = shuffle(CATEGORY_VALUES[key].filter((v) => v !== correct)).slice(0, 2)
    options[key] = shuffle([correct, ...distractors])
  })
  return options
}

/* ---------- APP ---------- */

export default function App() {
  const [stage, setStage] = useState('tutorial') // tutorial | game | end
  const [tStep, setTStep] = useState(0)
  const [gIndex, setGIndex] = useState(0)
  const [selections, setSelections] = useState({})
  const [checked, setChecked] = useState(false)
  const [score, setScore] = useState(0)

  const sociedad = SOCIEDADES[gIndex]
  const options = useMemo(() => buildOptions(sociedad), [gIndex])
  const accent = PALETTE[gIndex % PALETTE.length]

  const allSelected = CATEGORIES.every((c) => selections[c.key])

  const pick = (catKey, value) => {
    if (checked) return
    setSelections((s) => ({ ...s, [catKey]: value }))
  }

  const check = () => {
    if (!allSelected) return
    let correctCount = 0
    CATEGORIES.forEach((c) => {
      if (selections[c.key] === sociedad[c.key]) correctCount++
    })
    setScore((s) => s + correctCount)
    setChecked(true)
  }

  const nextSociedad = () => {
    if (gIndex === SOCIEDADES.length - 1) {
      setStage('end')
      return
    }
    setGIndex((i) => i + 1)
    setSelections({})
    setChecked(false)
  }

  const restartAll = () => {
    setStage('tutorial')
    setTStep(0)
    setGIndex(0)
    setSelections({})
    setChecked(false)
    setScore(0)
  }

  /* ---------- render: TUTORIAL ---------- */
  if (stage === 'tutorial') {
    const isLast = tStep === TUTORIAL_STEPS.length - 1
    const current = TUTORIAL_STEPS[tStep]
    const tAccent = PALETTE[tStep % PALETTE.length]

    return (
      <div className="stage">
        <div className="stage-bg" />
        <div className="wrap">
          <header className="topbar">
            <span className="brand">FundEdu</span>
            <span className="step-count">{tStep + 1} / {TUTORIAL_STEPS.length}</span>
          </header>

          <div className="dots">
            {TUTORIAL_STEPS.map((_, i) => (
              <span
                key={i}
                className={`dot ${i === tStep ? 'dot-active' : ''} ${i < tStep ? 'dot-done' : ''}`}
                style={{ '--dot-color': PALETTE[i % PALETTE.length] }}
              />
            ))}
          </div>

          <div className="card-slot">
            <article className="card" key={tStep}>
              <div className="card-flap" style={{ background: tAccent }}>
                <div className="card-flap-icon" style={{ color: tAccent }}>
                  <Icon name={current.icon} />
                </div>
              </div>
              <div className="card-body">
                <h1 className="card-title">{current.title}</h1>
                <p className="card-text">{current.body}</p>
              </div>
            </article>
          </div>

          <footer className="actions">
            <button className="btn-ghost" onClick={() => setTStep((s) => Math.max(s - 1, 0))} disabled={tStep === 0}>
              Atrás
            </button>

            {!isLast ? (
              <button
                className="btn-primary"
                onClick={() => setTStep((s) => Math.min(s + 1, TUTORIAL_STEPS.length - 1))}
                style={{ background: `linear-gradient(120deg, ${tAccent}, ${PALETTE[(tStep + 1) % PALETTE.length]})` }}
              >
                Siguiente
              </button>
            ) : (
              <button
                className="btn-primary"
                onClick={() => setStage('game')}
                style={{ background: `linear-gradient(120deg, ${PALETTE[0]}, ${PALETTE[4]})` }}
              >
                Empezar dinámica
              </button>
            )}
          </footer>
        </div>
      </div>
    )
  }

  /* ---------- render: FIN ---------- */
  if (stage === 'end') {
    const max = SOCIEDADES.length * CATEGORIES.length
    const pct = Math.round((score / max) * 100)
    const tier =
      pct >= 90 ? '¡Nivel experto en sociedades!' :
      pct >= 70 ? '¡Muy bien construido!' :
      pct >= 50 ? 'Buen comienzo, sigue practicando' :
      'Vale la pena repasar las sociedades'

    return (
      <div className="stage">
        <div className="stage-bg" />
        <div className="wrap">
          <div className="card-slot">
            <article className="card">
              <div className="card-flap" style={{ background: PALETTE[2] }}>
                <div className="card-flap-icon" style={{ color: PALETTE[2] }}>
                  <Icon name="trophy" />
                </div>
              </div>
              <div className="card-body">
                <h1 className="card-title">Taller completado</h1>
                <p className="card-text" style={{ marginBottom: 18 }}>{tier}</p>
                <div
                  style={{
                    fontFamily: 'var(--font-title)',
                    fontWeight: 800,
                    fontSize: '2.2rem',
                    color: 'var(--teal-deep)',
                  }}
                >
                  {score} / {max}
                </div>
                <p className="card-text" style={{ marginTop: 6, fontSize: '0.85rem' }}>
                  {pct}% de las características armadas correctamente
                </p>
              </div>
            </article>
          </div>

          <footer className="actions" style={{ justifyContent: 'center' }}>
            <button
              className="btn-primary"
              onClick={restartAll}
              style={{ background: `linear-gradient(120deg, ${PALETTE[0]}, ${PALETTE[4]})` }}
            >
              Jugar de nuevo
            </button>
          </footer>
        </div>
      </div>
    )
  }

  /* ---------- render: JUEGO ---------- */
  return (
    <div className="stage">
      <div className="stage-bg" />
      <div className="wrap" style={{ maxWidth: 480 }}>
        <header className="topbar">
          <span className="brand">FundEdu</span>
          <span className="step-count">Sociedad {gIndex + 1} / {SOCIEDADES.length} · {score} pts</span>
        </header>

        <div className="dots">
          {SOCIEDADES.map((_, i) => (
            <span
              key={i}
              className={`dot ${i === gIndex ? 'dot-active' : ''} ${i < gIndex ? 'dot-done' : ''}`}
              style={{ '--dot-color': PALETTE[i % PALETTE.length] }}
            />
          ))}
        </div>

        <div
          className="card"
          style={{ padding: '22px 20px 18px', animation: 'card-in 0.35s ease both' }}
        >
          <span
            style={{
              display: 'inline-block',
              fontFamily: 'var(--font-body)',
              fontSize: '0.75rem',
              fontWeight: 600,
              color: accent,
              background: 'var(--mist)',
              padding: '4px 10px',
              borderRadius: 999,
              marginBottom: 10,
            }}
          >
            Arma esta sociedad
          </span>
          <h1 className="card-title" style={{ fontSize: '1.3rem', marginBottom: 18 }}>
            {sociedad.name}
          </h1>

          {CATEGORIES.map((cat) => {
            const selected = selections[cat.key]
            const isCorrectValue = sociedad[cat.key]

            return (
              <div key={cat.key} style={{ marginBottom: 16 }}>
                <p
                  style={{
                    fontFamily: 'var(--font-title)',
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    color: 'var(--ink)',
                    marginBottom: 8,
                  }}
                >
                  {cat.label}
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {options[cat.key].map((opt) => {
                    const isSelected = selected === opt
                    let bg = '#fff'
                    let border = '1px solid rgba(11,43,43,0.15)'
                    let color = 'var(--ink)'

                    if (checked) {
                      if (opt === isCorrectValue) {
                        bg = 'rgba(90,191,105,0.18)'
                        border = '1px solid var(--green)'
                        color = 'var(--teal-deep)'
                      } else if (isSelected) {
                        bg = 'rgba(217,60,60,0.12)'
                        border = '1px solid #D93C3C'
                        color = '#B93030'
                      }
                    } else if (isSelected) {
                      bg = 'var(--mist)'
                      border = `1px solid ${accent}`
                      color = accent
                    }

                    return (
                      <button
                        key={opt}
                        onClick={() => pick(cat.key, opt)}
                        disabled={checked}
                        style={{
                          textAlign: 'left',
                          padding: '10px 14px',
                          borderRadius: 12,
                          background: bg,
                          border,
                          color,
                          fontFamily: 'var(--font-body)',
                          fontSize: '0.88rem',
                          fontWeight: isSelected ? 600 : 400,
                          cursor: checked ? 'default' : 'pointer',
                          transition: 'all 0.15s ease',
                        }}
                      >
                        {opt}
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        <footer className="actions">
          {!checked ? (
            <button
              className="btn-primary"
              onClick={check}
              disabled={!allSelected}
              style={{
                background: allSelected
                  ? `linear-gradient(120deg, ${accent}, ${PALETTE[(gIndex + 1) % PALETTE.length]})`
                  : 'rgba(255,255,255,0.35)',
                opacity: allSelected ? 1 : 0.7,
                width: '100%',
              }}
            >
              Comprobar
            </button>
          ) : (
            <button
              className="btn-primary"
              onClick={nextSociedad}
              style={{
                background: `linear-gradient(120deg, ${accent}, ${PALETTE[(gIndex + 1) % PALETTE.length]})`,
                width: '100%',
              }}
            >
              {gIndex === SOCIEDADES.length - 1 ? 'Ver resultado final' : 'Siguiente sociedad'}
            </button>
          )}
        </footer>
      </div>
    </div>
  )
}