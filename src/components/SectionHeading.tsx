type SectionHeadingProps = {
  eyebrow: string
  title: string
  id?: string
  description?: string
  titleLevel?: 'h1' | 'h2'
}

export function SectionHeading({
  eyebrow,
  title,
  id,
  description,
  titleLevel = 'h2',
}: SectionHeadingProps) {
  const heading = titleLevel === 'h1'
    ? <h1 id={id}>{title}</h1>
    : <h2 id={id}>{title}</h2>

  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">
          <span className="eyebrow-line" aria-hidden="true" />
          {eyebrow}
        </p>
        {heading}
      </div>
      {description && <p>{description}</p>}
    </div>
  )
}
