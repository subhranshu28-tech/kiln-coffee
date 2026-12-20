import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { GALLERY, asset } from '../data/content'

gsap.registerPlugin(ScrollTrigger)

const CAPTIONS = [
  'Alder Lane, 7:42am',
  'Three flat whites, no notes',
  'Before the morning rush',
  'Catching up over crema',
  'The calm before opening',
  'A proper cup',
  'Where the regulars sit',
  'Tuesday roast, cooled',
  'Fresh from the drum',
  'Two sugars? Never.',
]

export function Gallery({ reducedMotion }: { reducedMotion: boolean }) {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !trackRef.current) return
    const section = sectionRef.current
    const track = trackRef.current

    const context = gsap.context(() => {
      gsap.from('.gallery-head > *', {
        y: 30,
        autoAlpha: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.gallery-head', start: 'top 85%' },
      })

      const travel = () => Math.max(0, track.scrollWidth - window.innerWidth + 24)

      gsap.fromTo(
        track,
        { x: 0 },
        {
          x: () => -travel(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            end: 'bottom top',
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
        },
      )
    }, section)

    return () => context.revert()
  }, [reducedMotion])

  return (
    <section className="gallery" id="gallery" ref={sectionRef}>
      <div className="container">
        <div className="gallery-head">
          <div>
            <p className="kicker">
              <span>05</span> Around the bar
            </p>
            <h2 className="section-title">
              A few ordinary <em>Tuesdays.</em>
            </h2>
          </div>
          <p className="gallery-head__note">
            No styled shoots, no props — just the café on a normal week, shot by whoever remembered to bring a
            camera.
          </p>
        </div>
      </div>

      <div className="gallery__viewport">
        <div className="gallery__track" ref={trackRef}>
          {GALLERY.map((shot, index) => (
            <figure className="gallery__item" key={`${shot.image}-${index}`}>
              <div className="gallery__frame">
                <img src={asset(shot.image)} alt={shot.alt} loading="lazy" />
              </div>
              <figcaption>
                <span>{String(index + 1).padStart(2, '0')}</span>
                {CAPTIONS[index]}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
