
import React, { useState } from \"react\";
export default function PBProCarWebsite({ site }) {
  const [open, setOpen] = useState(null);
  return (
    <div className=\"min-h-screen bg-neutral-50 text-neutral-900\">
      <header className=\"sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/80 border-b border-neutral-200\">
        <div className=\"mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between\">
          <div className=\"flex items-center gap-3\">
            <div className=\"h-9 w-9 bg-gradient-to-br from-sky-400 via-cyan-500 to-indigo-600 rounded-xl shadow-inner\" />
            <div>
              <p className=\"text-lg font-bold tracking-wide\">{site.brand}</p>
              <p className=\"text-[11px] text-neutral-500 -mt-1\">{site.tagline}</p>
            </div>
          </div>
          <nav className=\"hidden md:flex items-center gap-6 text-sm\">
            <a href=\"#services\" className=\"hover:text-sky-600\">服務</a>
            <a href=\"#products\" className=\"hover:text-sky-600\">自有產品</a>
            <a href=\"#wholesale\" className=\"hover:text-sky-600\">批發合作</a>
            <a href=\"#about\" className=\"hover:text-sky-600\">關於我們</a>
            <a href=\"#contact\" className=\"hover:text-sky-600\">聯絡</a>
          </nav>
          <div className=\"flex items-center gap-3\">
            <a href={site.contact.lineUrl} className=\"hidden sm:inline-flex px-3 py-2 rounded-xl text-sm border border-neutral-300 hover:border-sky-500 hover:text-sky-700\">
              加入 LINE 詢價
            </a>
            <a href={site.contact.shopeeUrl} className=\"inline-flex px-3 py-2 rounded-xl text-sm bg-neutral-900 text-white hover:bg-neutral-800\">
              Shopee 線上選購
            </a>
          </div>
        </div>
      </header>
      <section className=\"relative overflow-hidden\">
        <div className=\"absolute inset-0 -z-10\">
          <div className=\"absolute -top-24 -left-40 h-96 w-96 bg-sky-200 blur-3xl opacity-70 rounded-full\" />
          <div className=\"absolute -bottom-24 -right-40 h-[28rem] w-[28rem] bg-indigo-200 blur-3xl opacity-60 rounded-full\" />
        </div>
        <div className=\"mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid lg:grid-cols-2 gap-10 items-center\">
          <div>
            <h1 className=\"text-3xl sm:text-5xl font-extrabold leading-tight\">
              {site.slogan} <span className=\"bg-gradient-to-r from-sky-500 to-indigo-600 bg-clip-text text-transparent\">| {site.brand}</span>
            </h1>
            <p className=\"mt-4 text-base sm:text-lg text-neutral-700 max-w-xl\">
              專業汽車美容與鍍膜品牌，從深度清潔、拋光到頂級鍍膜與玻璃護理；
              50 坪恆溫空間、一天只服務一台車，細節到位，品質優先。
            </p>
            <div className=\"mt-6 flex flex-wrap gap-3\">
              <a href=\"#contact\" className=\"px-5 py-3 rounded-2xl bg-neutral-900 text-white hover:bg-neutral-800 text-sm sm:text-base\">線上預約 / 詢價</a>
              <a href=\"#services\" className=\"px-5 py-3 rounded-2xl border border-neutral-300 hover:border-sky-500 text-sm sm:text-base\">查看服務方案</a>
            </div>
          </div>
          <div className=\"relative\">
            <div className=\"aspect-[4/3] rounded-3xl shadow-2xl bg-neutral-100 border border-white overflow-hidden\">
              {site.heroImage ? (
                <img src={site.heroImage} alt=\"PB Pro Car\" className=\"h-full w-full object-cover\"/>
              ) : (
                <div className=\"h-full w-full grid place-items-center text-neutral-500 text-sm\">放 hero.jpg 到 /public/images</div>
              )}
            </div>
          </div>
        </div>
      </section>
      <section className=\"border-y border-neutral-200 bg-white\">
        <div className=\"mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center\">
          {site.stats.map(([a,b]) => (
            <div key={a}>
              <p className=\"text-2xl font-extrabold\">{a}</p>
              <p className=\"text-xs text-neutral-600 mt-1\">{b}</p>
            </div>
          ))}
        </div>
      </section>
      <section id=\"services\" className=\"mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16\">
        <div className=\"flex items-end justify-between gap-6\">
          <div>
            <h2 className=\"text-2xl sm:text-3xl font-bold\">服務項目</h2>
            <p className=\"mt-2 text-neutral-600 max-w-2xl\">從基礎清潔到高端防護，依你的車況與需求客製化搭配，透明報價、明確時程。</p>
          </div>
          <a href=\"#contact\" className=\"hidden sm:inline-flex text-sm px-4 py-2 rounded-xl border border-neutral-300 hover:border-sky-500\">取得估價</a>
        </div>
        <div className=\"mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6\">
          {site.services.map((s, i) => (
            <div key={i} className=\"rounded-2xl border border-neutral-200 bg-white p-6 hover:shadow-lg transition\">
              <div className=\"h-10 w-10 rounded-xl bg-neutral-900/90 mb-4\" />
              <h3 className=\"text-lg font-semibold\">{s.title}</h3>
              <p className=\"mt-1 text-sm text-neutral-600\">{s.desc}</p>
              <ul className=\"mt-4 flex flex-wrap gap-2 text-xs\">
                {s.bullets.map((b) => (
                  <li key={b} className=\"px-2.5 py-1 rounded-full bg-neutral-100 border border-neutral-200\">{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <section id=\"products\" className=\"bg-white border-y border-neutral-200\">
        <div className=\"mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16\">
          <h2 className=\"text-2xl sm:text-3xl font-bold\">自有品牌產品</h2>
          <p className=\"mt-2 text-neutral-600 max-w-2xl\">門市同款配方，讓你在家也能維持專業級光澤。可零售／整箱批發，亦提供客製標籤。</p>
          <div className=\"mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6\">
            {site.products.map((p) => (
              <div key={p.name} className=\"group rounded-2xl border border-neutral-200 bg-gradient-to-b from-white to-neutral-50 p-6 hover:shadow-lg transition\">
                <div className=\"aspect-[4/3] rounded-xl border border-neutral-200 bg-neutral-100 mb-4 overflow-hidden grid place-items-center\">
                  {p.image ? (
                    <img src={p.image} alt={p.name} className=\"h-full w-full object-cover\"/>
                  ) : (
                    <span className=\"text-xs text-neutral-500\">替換為產品照</span>
                  )}
                </div>
                <div className=\"flex items-start justify-between gap-4\">
                  <div>
                    <h3 className=\"text-lg font-semibold\">{p.name}</h3>
                    <p className=\"text-xs mt-0.5 text-sky-700\">{p.tag}</p>
                    <p className=\"text-sm mt-2 text-neutral-600\">{p.desc}</p>
                  </div>
                </div>
                <div className=\"mt-4 flex gap-2\">
                  <a href={site.contact.shopeeUrl} className=\"px-3 py-2 rounded-xl text-sm bg-neutral-900 text-white hover:bg-neutral-800\">立即選購</a>
                  <a href=\"#wholesale\" className=\"px-3 py-2 rounded-xl text-sm border border-neutral-300 hover:border-sky-500\">批發洽談</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id=\"wholesale\" className=\"mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16\">
        <div className=\"rounded-3xl border border-neutral-200 bg-gradient-to-br from-sky-50 to-indigo-50 p-8 sm:p-10\">
          <div className=\"grid lg:grid-cols-2 gap-8 items-center\">
            <div>
              <h2 className=\"text-2xl sm:text-3xl font-bold\">批發與合作夥伴</h2>
              <p className=\"mt-3 text-neutral-700\">一桶起享批發價，可客製配方／標籤／包裝。支援聯名、分潤、培訓與行銷素材，共同拓展在地市場。</p>
              <ul className=\"mt-4 grid sm:grid-cols-2 gap-3 text-sm\">
                {[\"一桶起批 · 快速出貨\",\"可客製配方與包裝\",\"教育訓練與技術轉移\",\"行銷素材與社群輔導\"].map((b) => (
                  <li key={b} className=\"px-3 py-2 bg-white/70 border border-neutral-200 rounded-xl\">{b}</li>
                ))}
              </ul>
              <div className=\"mt-6 flex gap-3\">
                <a href=\"#contact\" className=\"px-4 py-2 rounded-xl bg-neutral-900 text-white hover:bg-neutral-800\">成為合作夥伴</a>
                <a href={site.contact.lineUrl} className=\"px-4 py-2 rounded-xl border border-neutral-300 hover:border-sky-500\">LINE 詢問</a>
              </div>
            </div>
            <div className=\"aspect-[4/3] rounded-2xl bg-white/60 border border-white grid place-items-center\">
              <span className=\"text-xs text-neutral-500\">放合作門檻 / 流程圖 / 教學照</span>
            </div>
          </div>
        </div>
      </section>
      <section className=\"bg-white border-y border-neutral-200\">
        <div className=\"mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16\">
          <h2 className=\"text-2xl sm:text-3xl font-bold\">門市與施工空間</h2>
          <p className=\"mt-2 text-neutral-600\">乾淨、明亮、低塵的專業場域，讓每次施工更穩定、可控。</p>
          <div className=\"mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4\">
            {site.galleryImages.map((src, i) => (
              <div key={i} className=\"aspect-[4/3] rounded-2xl bg-neutral-100 border border-neutral-200 overflow-hidden\">
                {src ? <img src={src} alt={\"照片\\"+(i+1)} className=\"h-full w-full object-cover\"/> : null}
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className=\"mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16\">
        <div className=\"grid lg:grid-cols-3 gap-6\">
          <div className=\"lg:col-span-1\">
            <h2 className=\"text-2xl sm:text-3xl font-bold\">真實好評</h2>
            <p className=\"mt-2 text-neutral-600\">來自車主與合作夥伴的聲音，持續督促我們把每個細節做到更好。</p>
          </div>
          <div className=\"lg:col-span-2 grid sm:grid-cols-2 gap-6\">
            {site.testimonials.map((t) => (
              <figure key={t.name} className=\"rounded-2xl border border-neutral-200 bg-white p-6\">
                <blockquote className=\"text-neutral-700\">“{t.quote}”</blockquote>
                <figcaption className=\"mt-4 text-sm text-neutral-500\">— {t.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <section id=\"about\" className=\"bg-white border-y border-neutral-200\">
        <div className=\"mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid lg:grid-cols-2 gap-10 items-center\">
          <div>
            <h2 className=\"text-2xl sm:text-3xl font-bold\">關於 {site.brand}</h2>
            <p className=\"mt-3 text-neutral-700\">
              我們是一群對汽車抱有極致潔癖與審美要求的職人團隊，十餘年累積上千台實作經驗；
              堅持以科學工法與穩定流程，替每台車打造專屬的保護與光澤。
            </p>
            <ul className=\"mt-4 grid sm:grid-cols-2 gap-3 text-sm\">
              {[\"流程標準化 · 品質穩定\",\"透明報價 · 明確交期\",\"軟水洗車 · 低塵環境\",\"教育訓練 · 產學共好\"].map((b) => (
                <li key={b} className=\"px-3 py-2 rounded-xl border border-neutral-200\">{b}</li>
              ))}
            </ul>
          </div>
          <div className=\"aspect-[4/3] rounded-2xl bg-neutral-100 border border-neutral-200 overflow-hidden\">
            {site.aboutImage ? <img src={site.aboutImage} alt=\"關於我們\" className=\"h-full w-full object-cover\"/> : null}
          </div>
        </div>
      </section>
      <section className=\"mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16\">
        <h2 className=\"text-2xl sm:text-3xl font-bold\">常見問題</h2>
        <div className=\"mt-6 divide-y divide-neutral-200 rounded-2xl border border-neutral-200 bg-white\">
          {site.faqs.map((f, idx) => (
            <div key={f.q} className=\"p-5 sm:p-6\">
              <button onClick={() => setOpen(open === idx ? null : idx)} className=\"w-full flex items-center justify-between text-left\">
                <span className=\"font-medium\">{f.q}</span>
                <span className=\"text-xl leading-none\">{open === idx ? \"−\" : \"+\"}</span>
              </button>
              {open === idx && <p className=\"mt-3 text-sm text-neutral-700\">{f.a}</p>}
            </div>
          ))}
        </div>
      </section>
      <section id=\"contact\" className=\"bg-white border-y border-neutral-200\">
        <div className=\"mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid lg:grid-cols-2 gap-10\">
          <div>
            <h2 className=\"text-2xl sm:text-3xl font-bold\">線上預約 / 聯絡我們</h2>
            <p className=\"mt-2 text-neutral-700\">留下聯絡方式與車況，我們將提供初步方案與估價。也可直接加 LINE 與我們聊聊。</p>
            <form className=\"mt-6 grid grid-cols-1 gap-4\" onSubmit={(e)=>e.preventDefault()}>
              <div className=\"grid sm:grid-cols-2 gap-4\">
                <input className=\"w-full rounded-xl border border-neutral-300 px-4 py-3\" placeholder=\"姓名\" />
                <input className=\"w-full rounded-xl border border-neutral-300 px-4 py-3\" placeholder=\"手機 / LINE ID\" />
              </div>
              <input className=\"w-full rounded-xl border border-neutral-300 px-4 py-3\" placeholder=\"車款 / 年份 / 顏色\" />
              <textarea className=\"w-full rounded-xl border border-neutral-300 px-4 py-3 h-32\" placeholder=\"想做的項目、可配合時間…\" />
              <div className=\"flex flex-wrap gap-3\">
                <button type=\"submit\" className=\"px-5 py-3 rounded-2xl bg-neutral-900 text-white hover:bg-neutral-800\">送出需求</button>
                <a href={\"tel:\"+site.contact.phone} className=\"px-5 py-3 rounded-2xl border border-neutral-300 hover:border-sky-500\">電話洽詢</a>
                <a href={site.contact.lineUrl} className=\"px-5 py-3 rounded-2xl border border-neutral-300 hover:border-sky-500\">加入 LINE</a>
              </div>
              <p className=\"text-xs text-neutral-500\">＊新手友善：只要編輯 src/content.json 就能調整文字與連結。</p>
            </form>
          </div>
          <div className=\"grid gap-4\">
            <div className=\"rounded-2xl border border-neutral-200 p-6\">
              <h3 className=\"font-semibold\">門市資訊</h3>
              <p className=\"text-sm text-neutral-600 mt-2\">地址：{site.contact.address}</p>
              <p className=\"text-sm text-neutral-600\">營業時間：{site.contact.hours}</p>
              <p className=\"text-sm text-neutral-600\">電話：{site.contact.phone}</p>
              <div className=\"mt-4 flex gap-3\">
                <a href={site.contact.mapsUrl} className=\"px-4 py-2 rounded-xl bg-neutral-900 text-white hover:bg-neutral-800 text-sm\">Google Map 導航</a>
                <a href={\"mailto:\"+site.contact.email} className=\"px-4 py-2 rounded-xl border border-neutral-300 hover:border-sky-500 text-sm\">{site.contact.email}</a>
              </div>
            </div>
            <div className=\"aspect-video rounded-2xl bg-neutral-100 border border-neutral-200 overflow-hidden grid place-items-center\">
              {site.heroImage ? <img src={site.heroImage} alt=\"門市\" className=\"h-full w-full object-cover\"/> : <span className=\"text-xs text-neutral-500\">嵌入 Google Map / 影片</span>}
            </div>
          </div>
        </div>
      </section>
      <footer className=\"bg-neutral-950 text-neutral-300\">
        <div className=\"mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 grid md:grid-cols-4 gap-8\">
          <div>
            <div className=\"flex items-center gap-3\">
              <div className=\"h-9 w-9 bg-gradient-to-br from-sky-500 via-cyan-500 to-indigo-600 rounded-xl\" />
              <p className=\"font-bold\">{site.brand}</p>
            </div>
            <p className=\"text-xs mt-3 text-neutral-400\">專業汽車美容與鍍膜品牌 | {site.tagline}</p>
          </div>
          <div>
            <p className=\"font-semibold\">服務</p>
            <ul className=\"mt-3 space-y-2 text-sm\">
              <li><a href=\"#services\" className=\"hover:text-white\">洗車與去汙</a></li>
              <li><a href=\"#services\" className=\"hover:text-white\">精緻拋光</a></li>
              <li><a href=\"#services\" className=\"hover:text-white\">頂級鍍膜</a></li>
              <li><a href=\"#services\" className=\"hover:text-white\">玻璃護理 / TPU</a></li>
            </ul>
          </div>
          <div>
            <p className=\"font-semibold\">產品</p>
            <ul className=\"mt-3 space-y-2 text-sm\">
              {site.products.map(p=> <li key={p.name}><a href=\"#products\" className=\"hover:text-white\">{p.name}</a></li>)}
            </ul>
          </div>
          <div>
            <p className=\"font-semibold\">聯絡</p>
            <ul className=\"mt-3 space-y-2 text-sm\">
              <li><a href={\"mailto:\"+site.contact.email} className=\"hover:text-white\">{site.contact.email}</a></li>
              <li><a href={\"tel:\"+site.contact.phone} className=\"hover:text-white\">{site.contact.phone}</a></li>
              <li><a href={site.contact.lineUrl} className=\"hover:text-white\">LINE 官方</a></li>
              <li><a href={site.contact.shopeeUrl} className=\"hover:text-white\">Shopee 蝦皮</a></li>
            </ul>
          </div>
        </div>
        <div className=\"border-t border-neutral-800\">
          <div className=\"mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 text-xs text-neutral-500 flex flex-col sm:flex-row items-center justify-between gap-2\">
            <p>© {new Date().getFullYear()} PB Pro Car. All rights reserved.</p>
            <p>pbprocar.com</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
