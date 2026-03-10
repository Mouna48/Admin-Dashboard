/* ================================
   DATA
   ================================ */
const ORDERS = [
  { id:'#4821', customer:'James Wilson',    product:'iPhone 15 Pro',      date:'Mar 10, 2026', amount:'$1,299', status:'completed' },
  { id:'#4820', customer:'Emily Chen',      product:'MacBook Air M3',     date:'Mar 10, 2026', amount:'$1,099', status:'processing' },
  { id:'#4819', customer:'Sarah Parker',    product:'Sony WH-1000XM5',   date:'Mar 09, 2026', amount:'$349',   status:'completed' },
  { id:'#4818', customer:'Carlos Herrera',  product:'Nike Air Max 270',   date:'Mar 09, 2026', amount:'$175',   status:'pending' },
  { id:'#4817', customer:'Mia Thompson',    product:'Samsung 4K Monitor', date:'Mar 08, 2026', amount:'$529',   status:'completed' },
  { id:'#4816', customer:'Ryan Kim',        product:'Dyson V15 Vacuum',   date:'Mar 08, 2026', amount:'$649',   status:'refunded' },
  { id:'#4815', customer:'Aisha Patel',     product:'iPad Pro 12.9"',     date:'Mar 07, 2026', amount:'$1,199', status:'completed' },
  { id:'#4814', customer:'Tom Bradley',     product:'Apple Watch S9',     date:'Mar 07, 2026', amount:'$399',   status:'processing' },
];

const USERS = [
  { name:'James Wilson',    email:'james.w@email.com',    location:'New York, US',    spent:'$8,420', orders:32, joined:'Jan 2024', status:'active',   color:'#4f9eff' },
  { name:'Sarah Parker',    email:'sarah.p@email.com',    location:'London, UK',      spent:'$6,890', orders:28, joined:'Feb 2024', status:'active',   color:'#a78bfa' },
  { name:'Michael Torres',  email:'m.torres@email.com',   location:'Madrid, ES',      spent:'$5,340', orders:21, joined:'Mar 2024', status:'active',   color:'#34d399' },
  { name:'Aisha Patel',     email:'aisha.p@email.com',    location:'Dubai, AE',       spent:'$4,210', orders:19, joined:'Apr 2024', status:'active',   color:'#fb923c' },
  { name:'Ryan Kim',        email:'ryan.k@email.com',     location:'Seoul, KR',       spent:'$3,780', orders:17, joined:'May 2024', status:'inactive', color:'#f87171' },
  { name:'Emily Chen',      email:'emily.c@email.com',    location:'Toronto, CA',     spent:'$2,940', orders:14, joined:'Jun 2024', status:'active',   color:'#a78bfa' },
  { name:'Carlos Herrera',  email:'c.herrera@email.com',  location:'Mexico City, MX', spent:'$2,110', orders:11, joined:'Jul 2024', status:'active',   color:'#4f9eff' },
  { name:'Mia Thompson',    email:'mia.t@email.com',      location:'Sydney, AU',      spent:'$1,890', orders:9,  joined:'Aug 2024', status:'inactive', color:'#34d399' },
];

const REVENUE_DATA = {
  monthly: {
    labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
    revenue: [42000,51000,38000,65000,59000,72000,68000,81000,76000,84000,79000,91000],
    orders:  [310,380,290,490,440,540,510,610,570,630,595,680],
  },
  weekly: {
    labels: ['W1','W2','W3','W4','W5','W6','W7','W8'],
    revenue: [18000,22000,19500,24000,21000,26000,23500,28000],
    orders:  [130,158,140,175,152,189,168,204],
  },
  daily: {
    labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
    revenue: [4200,5100,3800,6200,7400,8900,5600],
    orders:  [32,39,29,47,56,68,43],
  },
};

/* ================================
   THEME
   ================================ */
const html = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
let isDark = true;

themeToggle.addEventListener('click', () => {
  isDark = !isDark;
  html.setAttribute('data-theme', isDark ? 'dark' : 'light');
  themeIcon.textContent = isDark ? '☀' : '☾';
  updateChartTheme();
});

/* ================================
   SIDEBAR
   ================================ */
const sidebar = document.getElementById('sidebar');
const sidebarToggle = document.getElementById('sidebarToggle');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
let collapsed = false;

sidebarToggle.addEventListener('click', () => {
  collapsed = !collapsed;
  sidebar.classList.toggle('collapsed', collapsed);
});

mobileMenuBtn.addEventListener('click', () => {
  sidebar.classList.toggle('mobile-open');
});

// Close sidebar on outside click (mobile)
document.addEventListener('click', (e) => {
  if (window.innerWidth <= 768 &&
      !sidebar.contains(e.target) &&
      !mobileMenuBtn.contains(e.target)) {
    sidebar.classList.remove('mobile-open');
  }
});

// Nav items
document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
    item.classList.add('active');
    const page = item.dataset.page;
    const title = page.charAt(0).toUpperCase() + page.slice(1);
    document.getElementById('pageTitle').textContent = title;
    document.getElementById('breadcrumbCurrent').textContent = title;
    if (window.innerWidth <= 768) sidebar.classList.remove('mobile-open');
  });
});

/* ================================
   NOTIFICATIONS
   ================================ */
const notifBtn = document.getElementById('notifBtn');
const notifPanel = document.getElementById('notifPanel');
const notifDot = document.getElementById('notifDot');
const markRead = document.getElementById('markRead');

notifBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  notifPanel.classList.toggle('open');
});

document.addEventListener('click', (e) => {
  if (!document.getElementById('notifWrap').contains(e.target)) {
    notifPanel.classList.remove('open');
  }
});

markRead.addEventListener('click', () => {
  document.querySelectorAll('.notif-item.unread').forEach(n => n.classList.remove('unread'));
  notifDot.style.display = 'none';
});

/* ================================
   SPARKLINES
   ================================ */
const sparkData = [
  [[20,35,25,45,30,55,40,60,50,75],[52,211,153]],
  [[30,25,40,35,55,45,60,50,70,65],[79,158,255]],
  [[60,50,55,40,45,35,30,40,35,25],[248,113,113]],
  [[15,25,20,35,30,45,40,55,50,60],[251,146,60]],
];

sparkData.forEach(([data, rgb], i) => {
  const canvas = document.getElementById(`spark${i}`);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const color = `rgb(${rgb.join(',')})`;
  const grad = ctx.createLinearGradient(0, 0, 0, 36);
  grad.addColorStop(0, `rgba(${rgb.join(',')},0.3)`);
  grad.addColorStop(1, `rgba(${rgb.join(',')},0)`);

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: data.map((_,i) => i),
      datasets: [{
        data,
        borderColor: color,
        borderWidth: 2,
        fill: true,
        backgroundColor: grad,
        tension: 0.4,
        pointRadius: 0,
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false }, tooltip: { enabled: false } },
      scales: { x: { display: false }, y: { display: false } },
      animation: { duration: 1200, easing: 'easeInOutQuart' },
    }
  });
});

/* ================================
   REVENUE CHART
   ================================ */
let revenueChart;
let currentRange = 'monthly';

function getChartColors() {
  return {
    grid: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)',
    text: isDark ? '#64748b' : '#94a3b8',
  };
}

function buildRevenueChart(range) {
  const { labels, revenue, orders } = REVENUE_DATA[range];
  const { grid, text } = getChartColors();

  const ctx = document.getElementById('revenueChart').getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 300);
  grad.addColorStop(0, 'rgba(79,158,255,0.25)');
  grad.addColorStop(1, 'rgba(79,158,255,0)');

  const cfg = {
    type: 'bar',
    data: {
      labels,
      datasets: [
        {
          label: 'Revenue ($)',
          data: revenue,
          backgroundColor: grad,
          borderColor: '#4f9eff',
          borderWidth: 2,
          borderRadius: 6,
          borderSkipped: false,
          type: 'bar',
          yAxisID: 'y',
          order: 2,
        },
        {
          label: 'Orders',
          data: orders,
          borderColor: '#a78bfa',
          borderWidth: 2.5,
          fill: false,
          tension: 0.4,
          pointRadius: 4,
          pointBackgroundColor: '#a78bfa',
          pointBorderColor: isDark ? '#171b26' : '#fff',
          pointBorderWidth: 2,
          type: 'line',
          yAxisID: 'y2',
          order: 1,
        }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: 'top',
          align: 'end',
          labels: { color: text, font: { size: 12, family: 'Plus Jakarta Sans' }, boxWidth: 12, usePointStyle: true }
        },
        tooltip: {
          backgroundColor: isDark ? '#1e2235' : '#fff',
          titleColor: isDark ? '#e2e8f0' : '#1e2235',
          bodyColor: text,
          borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
          borderWidth: 1,
          padding: 12,
          cornerRadius: 8,
          callbacks: {
            label: (ctx) => {
              if (ctx.dataset.label === 'Revenue ($)') return ` $${ctx.raw.toLocaleString()}`;
              return ` ${ctx.raw} orders`;
            }
          }
        }
      },
      scales: {
        x: { grid: { color: grid }, ticks: { color: text, font: { size: 11 } }, border: { color: grid } },
        y: {
          position: 'left',
          grid: { color: grid },
          ticks: { color: text, font: { size: 11 }, callback: v => '$' + (v/1000).toFixed(0) + 'k' },
          border: { color: grid }
        },
        y2: {
          position: 'right',
          grid: { display: false },
          ticks: { color: '#a78bfa', font: { size: 11 } },
          border: { color: grid }
        }
      }
    }
  };

  if (revenueChart) {
    revenueChart.data = cfg.data;
    revenueChart.options = cfg.options;
    revenueChart.update('active');
  } else {
    revenueChart = new Chart(ctx, cfg);
  }
}
buildRevenueChart('monthly');

// Range buttons
document.querySelectorAll('.chart-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.chart-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentRange = btn.dataset.range;
    buildRevenueChart(currentRange);
  });
});

/* ================================
   CATEGORY DONUT CHART
   ================================ */
let categoryChart;
function buildCategoryChart() {
  const ctx = document.getElementById('categoryChart').getContext('2d');
  const cfg = {
    type: 'doughnut',
    data: {
      labels: ['Electronics','Clothing','Home & Garden','Other'],
      datasets: [{
        data: [38,27,21,14],
        backgroundColor: ['#4f9eff','#a78bfa','#34d399','#fb923c'],
        borderWidth: 0,
        hoverOffset: 8,
      }]
    },
    options: {
      cutout: '72%',
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: isDark ? '#1e2235' : '#fff',
          titleColor: isDark ? '#e2e8f0' : '#1e2235',
          bodyColor: '#94a3b8',
          borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
          borderWidth: 1,
          padding: 10,
          cornerRadius: 8,
          callbacks: { label: ctx => ` ${ctx.label}: ${ctx.raw}%` }
        }
      },
      animation: { animateRotate: true, duration: 1200 },
    }
  };
  if (categoryChart) { categoryChart.destroy(); }
  categoryChart = new Chart(ctx, cfg);
}
buildCategoryChart();

function updateChartTheme() {
  buildRevenueChart(currentRange);
  buildCategoryChart();
}

/* ================================
   ORDERS TABLE
   ================================ */
function renderOrders(data) {
  const tbody = document.getElementById('ordersBody');
  tbody.innerHTML = data.map(o => `
    <tr>
      <td>${o.id}</td>
      <td>${o.customer}</td>
      <td>${o.product}</td>
      <td>${o.date}</td>
      <td style="font-family:var(--mono);font-weight:600;color:var(--text)">${o.amount}</td>
      <td><span class="badge badge-${o.status}">${o.status.charAt(0).toUpperCase()+o.status.slice(1)}</span></td>
      <td>
        <div class="action-btns">
          <button class="action-btn" title="View">👁</button>
          <button class="action-btn" title="Edit">✏</button>
        </div>
      </td>
    </tr>
  `).join('');
}
renderOrders(ORDERS);

// Status filter
document.getElementById('statusFilter').addEventListener('change', function() {
  const val = this.value;
  const filtered = val === 'all' ? ORDERS : ORDERS.filter(o => o.status === val);
  renderOrders(filtered);
});

// Column sort
let sortState = { col: null, asc: true };
document.querySelectorAll('.sortable').forEach(th => {
  th.addEventListener('click', () => {
    const col = th.dataset.col;
    sortState.asc = sortState.col === col ? !sortState.asc : true;
    sortState.col = col;
    const sorted = [...ORDERS].sort((a, b) => {
      let av = a[col], bv = b[col];
      if (col === 'amount') { av = parseFloat(av.replace(/[$,]/g,'')); bv = parseFloat(bv.replace(/[$,]/g,'')); }
      return sortState.asc ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1);
    });
    renderOrders(sorted);
    document.querySelectorAll('.sort-icon').forEach(i => i.textContent = '↕');
    th.querySelector('.sort-icon').textContent = sortState.asc ? '↑' : '↓';
  });
});

/* ================================
   USERS TABLE
   ================================ */
const colors = ['#4f9eff','#a78bfa','#34d399','#fb923c','#f87171','#a78bfa','#4f9eff','#34d399'];

function renderUsers(data) {
  const tbody = document.getElementById('usersBody');
  tbody.innerHTML = data.map((u, i) => `
    <tr>
      <td>
        <div class="user-cell">
          <div class="user-thumb" style="background:${u.color}">${u.name.charAt(0)}</div>
          <div class="user-cell-info">
            <strong>${u.name}</strong>
            <span>${u.email.split('@')[1]}</span>
          </div>
        </div>
      </td>
      <td style="font-size:12px">${u.email}</td>
      <td>${u.location}</td>
      <td style="font-family:var(--mono);font-weight:600;color:var(--text)">${u.spent}</td>
      <td style="text-align:center;font-family:var(--mono)">${u.orders}</td>
      <td style="font-size:12px;color:var(--text3)">${u.joined}</td>
      <td><span class="badge badge-${u.status}">${u.status.charAt(0).toUpperCase()+u.status.slice(1)}</span></td>
      <td>
        <div class="action-btns">
          <button class="action-btn" title="View">👁</button>
          <button class="action-btn" title="Edit">✏</button>
          <button class="action-btn danger" title="Delete">✕</button>
        </div>
      </td>
    </tr>
  `).join('');
}
renderUsers(USERS);

// User search
document.getElementById('userSearch').addEventListener('input', function() {
  const q = this.value.toLowerCase();
  const filtered = USERS.filter(u =>
    u.name.toLowerCase().includes(q) ||
    u.email.toLowerCase().includes(q) ||
    u.location.toLowerCase().includes(q)
  );
  renderUsers(filtered);
  document.getElementById('usersCount').textContent = `Showing ${filtered.length} of 1,294 users`;
});

// Add User button (demo)
document.getElementById('addUserBtn').addEventListener('click', () => {
  const btn = document.getElementById('addUserBtn');
  btn.textContent = '✓ Added!';
  btn.style.background = 'var(--green)';
  btn.style.borderColor = 'var(--green)';
  setTimeout(() => {
    btn.textContent = '+ Add User';
    btn.style.background = '';
    btn.style.borderColor = '';
  }, 2000);
});

/* ================================
   LIVE ACTIVITY TICKER
   ================================ */
const newEvents = [
  { color: 'dot-green',  text: '<strong>Order #4822</strong> placed by Sophie L.' },
  { color: 'dot-blue',   text: '<strong>Lucas Martin</strong> registered' },
  { color: 'dot-orange', text: 'Low stock alert: <strong>AirPods Pro</strong>' },
  { color: 'dot-purple', text: '<strong>Newsletter</strong> sent to 12,400 subscribers' },
  { color: 'dot-green',  text: '<strong>Payment</strong> confirmed — Order #4823 · $899' },
];

let eventIdx = 0;
setInterval(() => {
  const list = document.getElementById('activityList');
  const evt = newEvents[eventIdx % newEvents.length];
  eventIdx++;

  const item = document.createElement('div');
  item.className = 'activity-item';
  item.style.opacity = '0';
  item.style.transform = 'translateX(-12px)';
  item.innerHTML = `
    <div class="act-line"></div>
    <div class="act-dot ${evt.color}"></div>
    <div class="act-body">
      <p>${evt.text}</p>
      <span>Just now</span>
    </div>
  `;
  list.insertBefore(item, list.firstChild);

  // Fade in
  requestAnimationFrame(() => {
    item.style.transition = 'opacity 0.4s, transform 0.4s';
    item.style.opacity = '1';
    item.style.transform = 'translateX(0)';
  });

  // Remove last if too many
  const items = list.querySelectorAll('.activity-item');
  if (items.length > 7) {
    const last = items[items.length - 1];
    last.style.opacity = '0';
    setTimeout(() => last.remove(), 300);
  }

  // Update "X min ago" of older items
  const timeEls = list.querySelectorAll('.act-body span');
  timeEls.forEach((el, i) => {
    if (i === 0) el.textContent = 'Just now';
    else if (i <= 2) el.textContent = `${i} min ago`;
  });

}, 6000);

/* ================================
   SEARCH SHORTCUT
   ================================ */
document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault();
    document.getElementById('searchInput').focus();
  }
});

/* ================================
   COUNTER ANIMATION
   ================================ */
function animateCount(el, target, prefix='', suffix='') {
  const start = 0;
  const duration = 1400;
  const startTime = performance.now();
  const isDecimal = target % 1 !== 0;

  function update(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 4);
    const current = start + (target - start) * ease;
    el.textContent = prefix + (isDecimal ? current.toFixed(1) : Math.floor(current).toLocaleString()) + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

// Run counter animations on load
const statValues = [
  { id: null, el: document.querySelectorAll('.stat-value')[0], val: 84230, prefix: '$', suffix: '' },
  { id: null, el: document.querySelectorAll('.stat-value')[1], val: 3842, prefix: '', suffix: '' },
  { id: null, el: document.querySelectorAll('.stat-value')[2], val: 1294, prefix: '', suffix: '' },
  { id: null, el: document.querySelectorAll('.stat-value')[3], val: 219, prefix: '$', suffix: '' },
];

setTimeout(() => {
  statValues.forEach(({ el, val, prefix, suffix }) => {
    if (el) animateCount(el, val, prefix, suffix);
  });
}, 200);
