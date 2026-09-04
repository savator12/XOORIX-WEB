/**
 * XOORIX Client-Side Data Loader & DOM Binder
 * Fetches structured data from fetch_data.php or data/xoorix-data.json
 * and dynamically populates website components.
 */

(function () {
  'use strict';

  const DATA_ENDPOINTS = [
    './fetch_data.php',
    './data/xoorix-data.json'
  ];

  async function loadXoorixData() {
    let data = null;
    let lastError = null;

    for (const endpoint of DATA_ENDPOINTS) {
      try {
        const res = await fetch(endpoint, { cache: 'no-cache' });
        if (res.ok) {
          data = await res.json();
          console.log(`[XOORIX] Loaded data from: ${endpoint}`);
          break;
        }
      } catch (err) {
        lastError = err;
      }
    }

    if (!data) {
      console.warn('[XOORIX] Failed loading dynamic endpoint, checking window.DEFAULT_XOORIX_DATA', lastError);
      if (window.DEFAULT_XOORIX_DATA) {
        data = window.DEFAULT_XOORIX_DATA;
      } else {
        return;
      }
    }

    window.XoorixData = data;
    renderXoorixSite(data);

    // Trigger custom event so other scripts can adapt
    document.dispatchEvent(new CustomEvent('xoorix:data-loaded', { detail: data }));
  }

  function renderXoorixSite(data) {
    if (!data) return;

    // 1. Company & Branding
    if (data.company) {
      document.title = `${data.company.name} - ${data.company.tagline}`;
      
      const logoImgs = document.querySelectorAll('.xoorix-logo, .xoorix-hero-logo');
      logoImgs.forEach(img => {
        img.src = data.company.logoUrl || './images/xoorix/logo.png';
        img.alt = `${data.company.name} Logo`;
      });

      const brandNames = document.querySelectorAll('.xoorix-brand-name');
      brandNames.forEach(el => {
        if (!el.querySelector('img')) {
          el.textContent = data.company.name;
        }
      });

      const taglines = document.querySelectorAll('.xoorix-tagline');
      taglines.forEach(el => {
        el.textContent = data.company.tagline;
      });

      const descriptions = document.querySelectorAll('.xoorix-description');
      descriptions.forEach(el => {
        el.textContent = data.company.shortDescription;
      });
    }

    // 2. About Section
    if (data.about) {
      const aboutLead = document.getElementById('xoorix-about-lead');
      if (aboutLead) aboutLead.textContent = data.about.lead;

      const aboutSec = document.getElementById('xoorix-about-secondary');
      if (aboutSec) aboutSec.textContent = data.about.secondary;

      const aboutMission = document.getElementById('xoorix-about-mission');
      if (aboutMission) aboutMission.textContent = data.about.mission;
    }

    // 3. Stats / Counters
    if (Array.isArray(data.stats)) {
      data.stats.forEach(stat => {
        const counterEl = document.querySelector(`[data-xoorix-stat="${stat.key}"]`);
        if (counterEl) {
          counterEl.setAttribute('data-target', stat.numericValue);
          counterEl.setAttribute('data-display-suffix', stat.value.replace(/[0-9]/g, ''));
          counterEl.textContent = stat.value;
        }
      });
    }

    // 4. Services
    const servicesContainer = document.getElementById('xoorix-services-container');
    if (servicesContainer && Array.isArray(data.services)) {
      servicesContainer.innerHTML = data.services.map((service) => {
        return `
          <div class="col-lg-3 col-sm-6 mb-4">
            <div class="xoorix-service-card text-center">
              <div class="xoorix-service-icon-wrapper">
                <i class="fa ${service.icon}"></i>
              </div>
              <h6 class="xoorix-service-title">${service.title}</h6>
              <p class="xoorix-service-desc">${service.description}</p>
            </div>
          </div>
        `;
      }).join('');
    }

    // 5. Team
    const teamContainer = document.getElementById('xoorix-team-container');
    if (teamContainer && Array.isArray(data.team)) {
      teamContainer.innerHTML = data.team.map(member => `
        <div class="col-lg-3 col-md-6 mb-4">
          <div class="card xoorix-team-card">
            <div class="image">
              <img src="${member.photo}" alt="${member.name}" onerror="this.src='${member.remotePhoto}'">
            </div>
            <div class="info">
              <h3>${member.name}</h3>
              <span>${member.role}</span>
              <p class="xoorix-bio">${member.bio || ''}</p>
              <div class="icons">
                ${member.linkedin && member.linkedin !== '#' ? `<a href="${member.linkedin}" target="_blank" rel="noopener" class="fab fa-linkedin" aria-label="LinkedIn"></a>` : ''}
                ${member.email ? `<a href="mailto:${member.email}" class="fas fa-envelope" aria-label="Email"></a>` : ''}
                <a href="${data.company?.website || 'https://xoorix.com'}/team" target="_blank" rel="noopener" class="fas fa-globe" aria-label="Website Profile"></a>
              </div>
            </div>
          </div>
        </div>
      `).join('');
    }

    // 6. Blog / Insights
    const blogContainer = document.getElementById('xoorix-blog-container');
    if (blogContainer && Array.isArray(data.blog)) {
      blogContainer.innerHTML = data.blog.map(post => `
        <div class="col-lg-4 col-md-6 mb-4">
          <div class="card xoorix-blog-card h-100">
            <div class="blog-img-wrapper">
              <img src="${post.image}" class="card-img-top" alt="${post.title}">
              <span class="badge badge-cyan">${post.category}</span>
            </div>
            <div class="card-body d-flex flex-column">
              <small class="text-muted mb-2"><i class="fa fa-calendar-alt mr-1"></i> ${post.date}</small>
              <h5 class="card-title">${post.title}</h5>
              <p class="card-text flex-grow-1">${post.excerpt}</p>
              <a href="${post.url}" target="_blank" rel="noopener" class="btn btn-outline-cyan btn-sm mt-3">Read More <i class="fa fa-arrow-right ml-1"></i></a>
            </div>
          </div>
        </div>
      `).join('');
    }

    // 7. Values
    const valuesContainer = document.getElementById('xoorix-values-container');
    if (valuesContainer && Array.isArray(data.values)) {
      valuesContainer.innerHTML = data.values.map(val => `
        <div class="col-md-3 col-sm-6 mb-4">
          <div class="xoorix-value-card">
            <div class="value-icon"><i class="fa ${val.icon}"></i></div>
            <h5>${val.title}</h5>
            <p>${val.description}</p>
          </div>
        </div>
      `).join('');
    }

    // 8. Contact Information
    if (data.contact) {
      const emailLinks = document.querySelectorAll('.xoorix-contact-email');
      emailLinks.forEach(el => {
        el.textContent = data.contact.email;
        if (el.tagName === 'A') el.href = `mailto:${data.contact.email}`;
      });

      const phoneLinks = document.querySelectorAll('.xoorix-contact-phone');
      phoneLinks.forEach(el => {
        el.textContent = data.contact.phone;
        if (el.tagName === 'A') el.href = `tel:${data.contact.phone.replace(/[^0-9+]/g, '')}`;
      });

      const addressEls = document.querySelectorAll('.xoorix-contact-address');
      addressEls.forEach(el => {
        el.textContent = data.contact.address;
      });

      const copyrightEls = document.querySelectorAll('.xoorix-copyright');
      copyrightEls.forEach(el => {
        el.textContent = data.contact.copyright || `© ${new Date().getFullYear()} XOORIX. All rights reserved.`;
      });
    }

    // Live status badge
    const statusBadge = document.getElementById('xoorix-sync-badge');
    if (statusBadge) {
      statusBadge.innerHTML = `
        <span class="badge badge-success" title="Synced from ${data.source} at ${data.fetchedAt}">
          <i class="fa fa-sync-alt fa-spin mr-1" style="animation-duration: 4s;"></i> Live from ${new URL(data.source || 'https://xoorix.com').hostname}
        </span>
      `;
    }
  }

  // Load when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadXoorixData);
  } else {
    loadXoorixData();
  }

  // Make load function available globally for manual reload
  window.refreshXoorixData = loadXoorixData;
})();
