import { Copy, Share2 } from 'lucide-react'
import { bataCategories } from '../data/bata'

export default function BataPage() {
  const copy = async (text) => navigator.clipboard.writeText(text)
  const share = async (text) => {
    if (navigator.share) await navigator.share({ text })
  }

  return (
    <div className="container page">
      <h1>Бата</h1>
      {bataCategories.map((cat) => (
        <section key={cat.id} className="section-card">
          <h2>{cat.title}</h2>
          {cat.items.map((item) => (
            <article key={item.id} className="bata-item">
              <pre>{item.kz}</pre>
              <p>{item.ru}</p>
              <div className="cta-links">
                <button onClick={() => copy(item.kz)}><Copy size={14} /> Скопировать</button>
                <button onClick={() => share(item.kz)}><Share2 size={14} /> Поделиться</button>
              </div>
            </article>
          ))}
        </section>
      ))}
    </div>
  )
}
