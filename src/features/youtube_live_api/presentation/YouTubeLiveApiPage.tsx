import { useYouTubeLiveApiService } from '../services/use-youtube-live-api-service'
import './youtube-live-api-page.css'

export function YouTubeLiveApiPage() {
  const { state } = useYouTubeLiveApiService()
  const { reference } = state

  return (
    <section className="youtube-live-api-page">
      <header className="youtube-live-api-page__hero">
        <h1>{reference.title} map</h1>
        <p>{reference.summary}</p>
        <div className="youtube-live-api-page__link-row">
          <a href={reference.docsUrl} target="_blank" rel="noreferrer">
            Official API reference
          </a>
          <span>Base REST URL: {reference.baseRestUrl}</span>
        </div>
      </header>

      <section className="youtube-live-api-page__section">
        <h2>gRPC mark for live chat streaming</h2>
        <p>{reference.grpcValidity.verdict}</p>
        <ul>
          <li>API support: {reference.grpcValidity.apiSupportsGrpc ? 'yes' : 'no'}.</li>
          <li>Electron recommendation: {reference.grpcValidity.recommendedElectronRuntime}.</li>
          <li>Renderer direct use: {reference.grpcValidity.rendererDirectUse}.</li>
        </ul>
        <ul className="youtube-live-api-page__notes">
          {reference.grpcValidity.rationale.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>{reference.grpcValidity.inferenceNote}</p>
        <div className="youtube-live-api-page__link-row">
          {reference.grpcValidity.sourceUrls.map((url) => (
            <a key={url} href={url} target="_blank" rel="noreferrer">
              {url}
            </a>
          ))}
        </div>
      </section>

      <section className="youtube-live-api-page__section">
        <h2>Resource map</h2>
        <div className="youtube-live-api-page__resource-list">
          {reference.resources.map((resource) => (
            <article key={resource.id} className="youtube-live-api-page__resource">
              <header className="youtube-live-api-page__resource-header">
                <h3>{resource.name}</h3>
                <p>{resource.description}</p>
                <a href={resource.sourceUrl} target="_blank" rel="noreferrer">
                  Resource docs
                </a>
              </header>

              <ul className="youtube-live-api-page__resource-methods">
                {resource.methods.map((method) => (
                  <li key={method.id} className="youtube-live-api-page__method">
                    <span className="youtube-live-api-page__method-name">
                      {method.name}
                    </span>
                    <span className="youtube-live-api-page__meta">
                      {method.httpMethod ? `${method.httpMethod} ${method.path}` : method.transport}
                    </span>
                    <span>{method.description}</span>
                    <a href={method.sourceUrl} target="_blank" rel="noreferrer">
                      Method docs
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="youtube-live-api-page__section">
        <h2>Reference notes</h2>
        <ul className="youtube-live-api-page__notes">
          {reference.referenceNotes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </section>
    </section>
  )
}
