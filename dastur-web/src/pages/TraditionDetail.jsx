import { Anchor } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import OrnamentDivider from '../components/OrnamentDivider'
import StageBadge from '../components/StageBadge'
import GenderBadge from '../components/GenderBadge'
import ContentRenderer from '../components/ContentRenderer'
import RegionTabs from '../components/RegionTabs'
import ArticleSidebar from '../components/ArticleSidebar'
import { stageLabels } from '../constants/stages'
import { traditions, traditionsBySlug } from '../data/traditions'

const anchors = [
  { id: 'history', label: 'История происхождения' },
  { id: 'meaning', label: 'Смысл и символика' },
  { id: 'howto', label: 'Как проводится' },
  { id: 'regions', label: 'По регионам Казахстана' },
  { id: 'modern', label: 'В наши дни' },
]

export default function TraditionDetail() {
  const { slug } = useParams()
  const normalizedSlug = slug === 'nauryz-meiram' ? 'nauryzmeiramy' : slug
  const tradition = traditionsBySlug[normalizedSlug]
  if (!tradition) return <Navigate to="/traditions" replace />

  const relatedTraditions = traditions.filter((item) => tradition.relatedTraditionSlugs.includes(item.slug))
  const prev = tradition.prevSlug ? traditionsBySlug[tradition.prevSlug] : null
  const next = tradition.nextSlug ? traditionsBySlug[tradition.nextSlug] : null

  return (
    <div className="container article-page">
      <div className="breadcrumbs">
        <Link to="/">Главная</Link> / <Link to="/traditions">Традиции</Link> / {stageLabels[tradition.stage]} / {tradition.title}
      </div>
      <div className="detail-head">
        <div className="badges"><StageBadge stage={tradition.stage} /><GenderBadge gender={tradition.gender} /></div>
        <h1>{tradition.title}</h1>
        <h2>{tradition.titleRu}</h2>
        <OrnamentDivider />
      </div>
      <div className="article-layout">
        <article>
          <section id="history" className="section-card">
            <h3>История происхождения</h3>
            <div className="roots-box"><Anchor size={18} /> <div><strong>Корни традиции</strong><p>{tradition.roots}</p></div></div>
            <p>{tradition.history}</p>
          </section>
          <section id="meaning" className="section-card">
            <h3>Смысл и символика</h3>
            {tradition.content?.quotes?.[0] && <blockquote>{tradition.content.quotes[0].text} — {tradition.content.quotes[0].source}</blockquote>}
            <p>{tradition.meaning}</p>
          </section>
          <section id="howto" className="section-card">
            <h3>Как проводится</h3>
            <p>{tradition.content?.intro}</p>
            <ContentRenderer content={tradition.content} />
          </section>
          <section id="regions" className="section-card warm">
            <h3>По регионам Казахстана</h3>
            <RegionTabs regionalVariations={tradition.regionalVariations} />
          </section>
          <section id="modern" className="section-card">
            <h3>В наши дни</h3>
            <p>{tradition.modernState}</p>
            <div className="cta-box">
              <p>Как организовать обряд → откройте в приложении Дәстүр</p>
              <div className="cta-links">
                <a href="https://apps.apple.com" target="_blank" rel="noreferrer">Скачать в App Store</a>
                <a href="https://play.google.com/store" target="_blank" rel="noreferrer">Скачать в Google Play</a>
              </div>
            </div>
          </section>
          <div className="pager">
            {prev ? <Link to={`/traditions/${prev.slug}`}>← {prev.title}</Link> : <span />}
            {next ? <Link to={`/traditions/${next.slug}`}>{next.title} →</Link> : <span />}
          </div>
        </article>
        <ArticleSidebar anchors={anchors} relatedTraditions={relatedTraditions} relatedServices={tradition.relatedServices || []} />
      </div>
    </div>
  )
}
