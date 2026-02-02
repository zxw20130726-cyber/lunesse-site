import './style.css'

const products = [
  {
    id: 'p1',
    name: '手工皮革钱包',
    price: '¥199',
    thumb: 'https://picsum.photos/seed/wallet/400/300',
    desc: '植鞣革，耐用耐看，送礼很合适。',
    details: '材质：植鞣革\n颜色：棕\n容量：6卡位 + 纸币夹层\n保养：避免长期浸水，定期上油。'
  },
  {
    id: 'p2',
    name: '极简台灯',
    price: '¥129',
    thumb: 'https://picsum.photos/seed/lamp/400/300',
    desc: '柔光不刺眼，适合桌面阅读。',
    details: '功率：5W\n色温：3000K\n供电：USB-C\n亮度：三档可调。'
  },
  {
    id: 'p3',
    name: '不锈钢保温杯',
    price: '¥99',
    thumb: 'https://picsum.photos/seed/cup/400/300',
    desc: '12小时保温，通勤必备。',
    details: '容量：480ml\n材质：304不锈钢\n保温：约12小时\n建议：首次使用热水预热杯体。'
  },
]

function escapeHtml(str) {
  return str.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

function renderList() {
  const cards = products.map(p => `
    <a class="card" href="#/product/${p.id}">
      <img class="thumb" src="${p.thumb}" alt="${escapeHtml(p.name)}" />
      <div class="card-body">
        <div class="title-row">
          <h3 class="name">${escapeHtml(p.name)}</h3>
          <span class="price">${escapeHtml(p.price)}</span>
        </div>
        <p class="desc">${escapeHtml(p.desc)}</p>
        <span class="cta">查看详情 →</span>
      </div>
    </a>
  `).join('')

  return `
    <header class="header">
      <h1>商品展示</h1>
      <p>点击任意商品进入详情页</p>
    </header>
    <main class="grid">
      ${cards}
    </main>
  `
}

function renderDetail(id) {
  const p = products.find(x => x.id === id)
  if (!p) {
    return `
      <div class="detail">
        <h2>没找到这个商品</h2>
        <a class="back" href="#/">← 返回首页</a>
      </div>
    `
  }

  return `
    <div class="detail">
      <a class="back" href="#/">← 返回首页</a>
      <div class="detail-card">
        <img class="detail-img" src="${p.thumb}" alt="${escapeHtml(p.name)}" />
        <div class="detail-info">
          <h2>${escapeHtml(p.name)}</h2>
          <div class="detail-price">${escapeHtml(p.price)}</div>
          <p class="detail-desc">${escapeHtml(p.desc)}</p>
          <pre class="detail-text">${escapeHtml(p.details)}</pre>
        </div>
      </div>
    </div>
  `
}

function router() {
  const hash = location.hash || '#/'
  // #/ 或 #/product/p1
  const m = hash.match(/^#\/product\/(.+)$/)
  const app = document.querySelector('#app')
  if (!app) return

  if (m) {
    app.innerHTML = renderDetail(m[1])
  } else {
    app.innerHTML = renderList()
  }
}

router()
window.addEventListener('hashchange', router)
