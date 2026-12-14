import { useEffect, useState } from 'react'
import heroCardData from '../../data/herocard.json'

const heroImageAssets = import.meta.glob('../../assets/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
  query: '?url',
})

const heroCards = heroCardData.map(({ img, link }) => {
  const image = heroImageAssets[`../../assets/${img}`]

  if (!image) {
    throw new Error(`Hero card image "${img}" was not found in src/assets`)
  }

  return { image, link }
})

const HeroCard = () => {
  const [active, setActive] = useState(0)
  const move = (step) => {
    setActive((current) => (current + step + heroCards.length) % heroCards.length)
  }

  useEffect(() => {
    const timer = setInterval(() => move(1), 3800)
    return () => clearInterval(timer)
  }, [])

  return (
    <section
      className="hero-carousel"
      onPointerDown={(event) => {
        event.currentTarget.dataset.x = event.clientX
      }}
    >
      <div
        className="hero-carousel__track"
        onPointerUp={(event) => {
          const distance = event.clientX - Number(event.currentTarget.parentElement.dataset.x)
          if (Math.abs(distance) > 50) move(distance > 0 ? -1 : 1)
        }}
      >
        {heroCards.map((card, index) => {
          let offset = index - active
          if (offset > heroCards.length / 2) offset -= heroCards.length
          if (offset < -heroCards.length / 2) offset += heroCards.length

          return (
            <button
              key={card.image}
              className="hero-carousel__card"
              style={{
                transform: `translate(-50%, -50%) translateX(${offset * 108}%)`,
                opacity: Math.abs(offset) > 1 ? 0 : 1,
                zIndex: 2 - Math.abs(offset),
              }}
              onClick={() => {
                setActive(index)
                if (card.link) window.location.assign(card.link)
              }}
              aria-label={`View hero image ${index + 1}`}
            >
              <img src={card.image} alt="" draggable="false" />
            </button>
          )
        })}
      </div>

      <div className="hero-carousel__dots">
        {heroCards.map((card, index) => (
          <button
            key={card.image}
            className={index === active ? 'is-active' : ''}
            onClick={() => setActive(index)}
            aria-label={`Show hero image ${index + 1}`}
            aria-current={index === active ? 'true' : undefined}
          />
        ))}
      </div>
    </section>
  )
}

export default HeroCard
