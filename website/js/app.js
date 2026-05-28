// Free Token Guide - Main Application
class App {
  constructor() {
    this.offers = [];
    this.filteredOffers = [];
    this.currentFilter = 'all';
    this.currentTab = 'idea';
    this.init();
  }

  async init() {
    await this.loadData();
    this.renderOffers();
    this.bindEvents();
    this.updateStats();
  }

  async loadData() {
    try {
      const response = await fetch('data/offers.json');
      this.offers = await response.json();
      this.filteredOffers = [...this.offers];
    } catch (err) {
      console.error('Failed to load offers:', err);
      this.offers = [];
      this.filteredOffers = [];
    }
  }

  updateStats() {
    const activeCount = this.offers.filter(o => o.status === 'active').length;
    const companyCount = new Set(this.offers.map(o => o.company)).size;
    const featuredCount = this.offers.filter(o => o.featured).length;

    document.getElementById('stat-active').textContent = activeCount;
    document.getElementById('stat-companies').textContent = companyCount;
    document.getElementById('stat-featured').textContent = featuredCount;
  }

  renderOffers() {
    const container = document.getElementById('offers-container');
    if (!this.filteredOffers.length) {
      container.innerHTML = '<div class="section-subtitle">暂无数据</div>';
      return;
    }

    container.innerHTML = this.filteredOffers.map(offer => this.createOfferCard(offer)).join('');

    // Bind card click events
    container.querySelectorAll('.offer-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = card.dataset.id;
        const offer = this.offers.find(o => o.id === id);
        if (offer) this.showModal(offer);
      });
    });
  }

  createOfferCard(offer) {
    const statusClass = {
      'active': 'status-active',
      'ending-soon': 'status-ending',
      'expired': 'status-expired',
      'upcoming': 'status-active'
    }[offer.status] || 'status-active';

    const statusText = {
      'active': '进行中',
      'ending-soon': '即将结束',
      'expired': '已过期',
      'upcoming': '即将开始'
    }[offer.status] || offer.status;

    const companyInitial = offer.companyEn ? offer.companyEn.charAt(0).toUpperCase() : offer.company.charAt(0);

    return `
      <div class="offer-card fade-in" data-id="${offer.id}">
        <div class="offer-header">
          <div class="offer-company">
            <div class="company-logo">${companyInitial}</div>
            ${offer.company}
          </div>
          <span class="offer-status ${statusClass}">${statusText}</span>
        </div>
        <h3 class="offer-title">${offer.title}</h3>
        <p class="offer-desc">${offer.description}</p>
        <div class="offer-meta">
          <span class="tag tag-type">${offer.type}</span>
          ${offer.tags.slice(0, 3).map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
        <div class="offer-amount">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>
          ${offer.amount}
        </div>
      </div>
    `;
  }

  filterOffers(type) {
    this.currentFilter = type;

    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.filter === type);
    });

    if (type === 'all') {
      this.filteredOffers = [...this.offers];
    } else if (type === 'featured') {
      this.filteredOffers = this.offers.filter(o => o.featured);
    } else {
      this.filteredOffers = this.offers.filter(o => o.type === type);
    }

    this.renderOffers();
  }

  searchOffers(query) {
    if (!query.trim()) {
      this.filterOffers(this.currentFilter);
      return;
    }
    const q = query.toLowerCase();
    this.filteredOffers = this.offers.filter(o =>
      o.title.toLowerCase().includes(q) ||
      o.company.toLowerCase().includes(q) ||
      o.description.toLowerCase().includes(q) ||
      o.tags.some(t => t.toLowerCase().includes(q))
    );
    this.renderOffers();
  }

  showModal(offer) {
    const modal = document.getElementById('offer-modal');
    const body = document.getElementById('modal-body');

    const statusText = {
      'active': '进行中',
      'ending-soon': '即将结束',
      'expired': '已过期',
      'upcoming': '即将开始'
    }[offer.status] || offer.status;

    const endDateText = offer.endDate
      ? new Date(offer.endDate).toLocaleDateString('zh-CN')
      : '长期有效';

    body.innerHTML = `
      <div style="margin-bottom: 1rem;">
        <span class="offer-status ${offer.status === 'active' ? 'status-active' : 'status-ending'}" style="margin-bottom: 0.5rem; display: inline-block;">${statusText}</span>
        <h2 style="font-size: 1.5rem; margin-bottom: 0.5rem;">${offer.title}</h2>
        <p style="color: var(--text-secondary);">${offer.description}</p>
      </div>

      <div class="modal-section">
        <div class="modal-section-title">基本信息</div>
        <table style="width: 100%; font-size: 0.9rem;">
          <tr><td style="padding: 0.5rem 0; color: var(--text-secondary); width: 100px;">厂商</td><td style="font-weight: 600;">${offer.company}</td></tr>
          <tr><td style="padding: 0.5rem 0; color: var(--text-secondary);">类型</td><td><span class="tag tag-type">${offer.type}</span></td></tr>
          <tr><td style="padding: 0.5rem 0; color: var(--text-secondary);">额度</td><td style="font-weight: 600; color: var(--primary);">${offer.amount}</td></tr>
          <tr><td style="padding: 0.5rem 0; color: var(--text-secondary);">有效期至</td><td>${endDateText}</td></tr>
          <tr><td style="padding: 0.5rem 0; color: var(--text-secondary);">标签</td><td>${offer.tags.map(t => `<span class="tag">${t}</span>`).join(' ')}</td></tr>
        </table>
      </div>

      ${offer.requirements && offer.requirements.length ? `
      <div class="modal-section">
        <div class="modal-section-title">申请条件</div>
        <ul style="list-style: none;">
          ${offer.requirements.map(r => `<li style="padding: 0.25rem 0; display: flex; align-items: center; gap: 0.5rem;"><span style="color: var(--warning);">⚑</span> ${r}</li>`).join('')}
        </ul>
      </div>
      ` : ''}

      ${offer.steps && offer.steps.length ? `
      <div class="modal-section">
        <div class="modal-section-title">申请步骤</div>
        <ul class="steps-list">
          ${offer.steps.map(step => `
            <li class="step-item">
              <div class="step-number">${step.order}</div>
              <div class="step-content">
                <h4>${step.title}</h4>
                <p>${step.content}</p>
                ${step.link ? `<a href="${step.link}" target="_blank" rel="noopener" class="step-link">访问链接 →</a>` : ''}
              </div>
            </li>
          `).join('')}
        </ul>
      </div>
      ` : ''}

      ${offer.notes ? `
      <div class="modal-section">
        <div class="modal-section-title">注意事项</div>
        <p style="font-size: 0.9rem; color: var(--text-secondary); background: var(--bg); padding: 1rem; border-radius: 8px;">${offer.notes}</p>
      </div>
      ` : ''}

      <div class="modal-section" style="display: flex; gap: 1rem; flex-wrap: wrap;">
        <a href="${offer.officialLink}" target="_blank" rel="noopener" class="btn btn-primary">
          访问官网申请
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        </a>
        ${offer.announcementLink ? `
        <a href="${offer.announcementLink}" target="_blank" rel="noopener" class="btn btn-secondary">
          查看官方公告
        </a>
        ` : ''}
      </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  closeModal() {
    const modal = document.getElementById('offer-modal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  switchTab(tabName) {
    this.currentTab = tabName;

    document.querySelectorAll('.tab').forEach(t => {
      t.classList.toggle('active', t.dataset.tab === tabName);
    });

    document.querySelectorAll('.tab-content').forEach(c => {
      c.classList.toggle('active', c.id === `tab-${tabName}`);
    });
  }

  bindEvents() {
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.filterOffers(btn.dataset.filter);
      });
    });

    // Search input
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchOffers(e.target.value);
      });
    }

    // Modal close
    document.getElementById('modal-close').addEventListener('click', () => this.closeModal());
    document.getElementById('offer-modal').addEventListener('click', (e) => {
      if (e.target.id === 'offer-modal') this.closeModal();
    });

    // Tabs
    document.querySelectorAll('.tab').forEach(tab => {
      tab.addEventListener('click', () => {
        this.switchTab(tab.dataset.tab);
      });
    });

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    // Escape to close modal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.closeModal();
    });
  }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.app = new App();
});
