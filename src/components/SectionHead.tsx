export function SectionHead({
  kicker,
  title,
  body,
  align = 'left',
}: {
  kicker: string
  title: string
  body?: string
  align?: 'left' | 'center'
}) {
  return (
    <div className={`section-head ${align}`}>
      <span className="eyebrow">{kicker}</span>
      <h2>{title}</h2>
      {body && <p>{body}</p>}
    </div>
  )
}
