import { Link } from 'react-router-dom'

export default function ContentRenderer({ content }) {
  if (!content) return null
  return (
    <>
      {content.steps?.length > 0 && (
        <div className="steps-list">
          {content.steps.map((step, i) => (
            <Link key={step.id} to={`/traditions/${step.slug}`} className="step-item">
              <span>{i + 1}</span>
              <div>
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
      {content.sections?.map((section) => (
        <article key={section.title}>
          <h4>{section.title}</h4>
          <p>{section.text}</p>
        </article>
      ))}
      {(content.doList?.length > 0 || content.dontList?.length > 0) && (
        <div className="dos-donts">
          <div><h4>Принято</h4><ul>{content.doList?.map((i) => <li key={i}>{i}</li>)}</ul></div>
          <div><h4>Не принято</h4><ul>{content.dontList?.map((i) => <li key={i}>{i}</li>)}</ul></div>
        </div>
      )}
    </>
  )
}
