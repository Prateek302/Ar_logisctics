export function PageHero({
  kicker,
  title,
  body,
  image,
}: {
  kicker: string
  title: string
  body: string
  image?: string
}) {
  return (
    <section className="page-hero">
      {image && <img src={image} alt="" />}
      <div className="page-hero-overlay"></div>
      <div className="wrap page-hero-content">
        <span className="eyebrow light">{kicker}</span>
        <h1>{title}</h1>
        <p>{body}</p>
      </div>
    </section>
  )
}
