export function CupFallback() {
  return (
    <div className="cup-fallback" role="img" aria-label="An illustrated cup of coffee with latte art on a saucer">
      <div className="cup-fallback__art" aria-hidden="true">
        <span className="cup-fallback__disc" />
        <span className="cup-fallback__saucer" />
        <span className="cup-fallback__handle" />
        <div className="cup-fallback__body">
          <span className="cup-fallback__coffee" />
        </div>
        <span className="cup-fallback__steam cup-fallback__steam--a" />
        <span className="cup-fallback__steam cup-fallback__steam--b" />
        <span className="cup-fallback__steam cup-fallback__steam--c" />
      </div>
      <span className="cup-fallback__note">Illustrated preview · live 3D cup needs WebGL</span>
    </div>
  )
}
