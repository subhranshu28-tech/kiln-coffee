const PHRASES = [
  'Roasted every Tuesday',
  '12 partner farms',
  'Single origin, always',
  'Oat milk at no extra cost',
  'Pastries baked at dawn',
  '14 grams in, 36 out',
  'Dogs very welcome',
  'Beans to take home',
]

export function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__track">
        {[0, 1].map((copy) => (
          <div className="ticker__group" key={copy}>
            {PHRASES.map((phrase) => (
              <span className="ticker__item" key={phrase}>
                {phrase}
                <i className="ticker__dot" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
