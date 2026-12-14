import { useState, type FormEvent } from 'react'
import {
  Accordion,
  Button,
  CaseCard,
  CaseReel,
  Input,
  NavMenu,
  Switch,
  rarityLabel,
  type ReelItem,
} from 'voltcase-ui'
import { cases, faq, steps } from './data'

const nav = [
  { label: 'Крутить', href: '#spin' },
  { label: 'Кейсы', href: '#cases' },
  { label: 'Вопросы', href: '#faq' },
  { label: 'Доступ', href: '#access' },
]

export function App() {
  const [caseId, setCaseId] = useState(cases[0].id)
  const [spinKey, setSpinKey] = useState(0)
  const [winnerIndex, setWinnerIndex] = useState(0)
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState<ReelItem | null>(null)
  const [light, setLight] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<{ name?: string; email?: string; consent?: string }>({})

  const current = cases.find((item) => item.id === caseId) ?? cases[0]

  function openCase(id: string) {
    if (busy) return
    const next = cases.find((item) => item.id === id)
    if (!next) return
    setCaseId(id)
    setResult(null)
    setWinnerIndex(Math.floor(Math.random() * next.loot.length))
    setSpinKey((value) => value + 1)
    setBusy(true)
    document.getElementById('spin')?.scrollIntoView({ behavior: 'smooth' })
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors: typeof errors = {}
    if (name.trim().length < 2) nextErrors.name = 'Введите имя'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = 'Введите почту'
    if (!consent) nextErrors.consent = 'Нужно подтвердить, что это учебное демо'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) setSubmitted(true)
  }

  return (
    <div id="top" className={light ? 'vc-theme vc-theme-light site' : 'vc-theme site'}>
      <header className="topbar">
        <div className="shell">
          <NavMenu
            brand="VOLTCASE"
            items={nav}
            actionLabel="Демо-доступ"
            onAction={() => document.getElementById('access')?.scrollIntoView({ behavior: 'smooth' })}
          />
        </div>
      </header>

      <main>
        <section id="spin" className="hero shell">
          <div className="hero__copy">
            <p className="kicker">Учебный спин · без ставок</p>
            <h1>Крути кейс. Лови редкий дроп.</h1>
            <p className="lead">
              Лендинг в эстетике открытия кейсов. Лента крутится прямо на странице,
              дроп остаётся подсказкой на экране: без оплаты, без Steam и без настоящих предметов.
            </p>
            <div className="hero__actions">
              <Button disabled={busy} onClick={() => openCase(current.id)}>
                {busy ? 'Крутится…' : 'Крутить'}
              </Button>
              <Button
                variant="secondary"
                onClick={() => document.getElementById('cases')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Смотреть кейсы
              </Button>
            </div>
            <ul className="stats">
              <li><strong>3</strong><span>кейса в витрине</span></li>
              <li><strong>24</strong><span>вымышленных предмета</span></li>
              <li><strong>0</strong><span>реальных ставок</span></li>
            </ul>
          </div>

          <div className="stage">
            <div className="stage__head">
              <span>Сейчас на ленте</span>
              <strong>{current.title}</strong>
            </div>
            <CaseReel
              items={current.loot}
              spinKey={spinKey}
              winnerIndex={winnerIndex}
              onRest={(item) => {
                setResult(item)
                setBusy(false)
              }}
            />
            <p className="stage__result" aria-live="polite">
              {result
                ? `${rarityLabel[result.rarity]} дроп: ${result.title}`
                : 'Нажмите «Крутить» или выберите кейс ниже.'}
            </p>
          </div>
        </section>

        <section id="cases" className="section shell">
          <p className="kicker">Витрина</p>
          <h2>Три кейса, одна лента</h2>
          <div className="case-grid">
            {cases.map((item) => (
              <CaseCard
                key={item.id}
                title={item.title}
                subtitle={item.subtitle}
                price={item.price}
                rarity={item.rarity}
                badge={item.badge}
                highlighted={item.id === caseId}
                actionLabel={busy ? 'Подождите' : 'Крутить этот'}
                actionDisabled={busy}
                onAction={() => openCase(item.id)}
              />
            ))}
          </div>
        </section>

        <section id="faq" className="section shell split">
          <div>
            <p className="kicker">Как устроено</p>
            <h2>Спин на три шага</h2>
            <ol className="steps">
              {steps.map((step) => (
                <li key={step.n}>
                  <span>{step.n}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <Accordion items={faq} defaultOpenIds={['real']} />
        </section>

        <section id="access" className="section shell">
          <div className="access">
            <div>
              <p className="kicker">Демо-доступ</p>
              <h2>Оставьте контакт</h2>
              <p className="lead">
                Форма проверяет поля в браузере и никуда их не отправляет.
                Так видно, как библиотечные инпуты и переключатель работают вместе.
              </p>
            </div>
            {submitted ? (
              <div className="access__done">
                <h3>Отметка сохранена на этой странице</h3>
                <p>{name}, письмо не отправлялось. Это проверка формы.</p>
                <Button variant="secondary" onClick={() => setSubmitted(false)}>
                  Заполнить ещё раз
                </Button>
              </div>
            ) : (
              <form className="access__form" onSubmit={submit} noValidate>
                <Input
                  label="Имя"
                  name="name"
                  placeholder="Алекс"
                  value={name}
                  error={errors.name}
                  onChange={(event) => setName(event.target.value)}
                />
                <Input
                  label="Почта"
                  name="email"
                  type="email"
                  placeholder="you@mail.com"
                  value={email}
                  error={errors.email}
                  hint="Адрес останется только в памяти вкладки"
                  onChange={(event) => setEmail(event.target.value)}
                />
                <Switch
                  label="Мне есть 18, и я понимаю, что это учебное демо"
                  checked={consent}
                  error={errors.consent}
                  onChange={setConsent}
                />
                <Button type="submit" fullWidth>
                  Получить демо-доступ
                </Button>
              </form>
            )}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="shell footer__row">
          <div>
            <strong>VOLTCASE</strong>
            <p>
              Учебный проект по дизайн-системе. Не связан с Valve, Steam и CS.
              Кредиты не покупаются и не выводятся.
            </p>
          </div>
          <Switch label="Светлая тема" checked={light} onChange={setLight} />
        </div>
      </footer>
    </div>
  )
}
