import { corePillars, projectFilters, projects } from './projects-data.js';

// 當前專案分類篩選狀態（預設 'all'）
let currentFilter = 'all';

// DOM 元素引用
const pillarsContainer = document.getElementById('pillars-container');
const filterBarContainer = document.getElementById('project-filter-bar');
const projectsContainer = document.getElementById('projects-container');

// 抽屜相關 DOM
const drawerBackdrop = document.getElementById('project-drawer');
const drawerCloseBtn = document.getElementById('drawer-close-btn');
const drawerCategory = document.getElementById('drawer-category');
const drawerTitle = document.getElementById('drawer-title');
const drawerMeta = document.getElementById('drawer-meta');
const drawerTechTags = document.getElementById('drawer-tech-tags');
const drawerSituation = document.getElementById('drawer-situation');
const drawerAction = document.getElementById('drawer-action');
const drawerResult = document.getElementById('drawer-result');
const drawerSummary = document.getElementById('drawer-summary');
const drawerGallery = document.getElementById('drawer-gallery-container');

/**
 * 從 URL 初始化篩選狀態，並向下相容舊書審連結參數 (?view=med)
 */
function initFilterFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const filterParam = params.get('filter');
  if (filterParam && projectFilters.some(f => f.key === filterParam)) {
    currentFilter = filterParam;
  } else {
    currentFilter = 'all';
  }
}

/**
 * 渲染四大核心能力矩陣
 */
function renderPillars() {
  if (!pillarsContainer) return;

  pillarsContainer.innerHTML = corePillars
    .map(
      pillar => `
      <div class="pillar-card">
        <div class="pillar-header">
          <span class="pillar-num">${pillar.num}</span>
          <span class="pillar-en">${pillar.enTitle}</span>
        </div>
        <h3 class="pillar-title">${pillar.zhTitle}</h3>
        <div class="pillar-tech">${pillar.tech}</div>
        <p class="pillar-desc">${pillar.desc}</p>
      </div>
    `
    )
    .join('');
}

/**
 * 渲染專案領域篩選列
 */
function renderFilterBar() {
  if (!filterBarContainer) return;

  filterBarContainer.innerHTML = projectFilters
    .map(filter => {
      const count =
        filter.key === 'all'
          ? projects.length
          : projects.filter(p => p.domain === filter.key).length;
      const isActive = filter.key === currentFilter;

      return `
        <button
          type="button"
          class="filter-pill ${isActive ? 'active' : ''}"
          data-filter="${filter.key}"
          role="tab"
          aria-selected="${isActive ? 'true' : 'false'}"
        >
          <span>${filter.label}</span>
          <span class="filter-count">${count}</span>
        </button>
      `;
    })
    .join('');

  filterBarContainer.querySelectorAll('.filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      const nextFilter = btn.dataset.filter;
      if (nextFilter && nextFilter !== currentFilter) {
        setFilter(nextFilter);
      }
    });
  });
}

/**
 * 切換專案篩選並重繪
 */
function setFilter(filterKey) {
  currentFilter = filterKey;

  const url = new URL(window.location);
  if (filterKey === 'all') {
    url.searchParams.delete('filter');
  } else {
    url.searchParams.set('filter', filterKey);
  }
  window.history.replaceState({}, '', url);

  renderFilterBar();
  renderProjects();
}

/**
 * 動態渲染專案清單
 */
function renderProjects() {
  if (!projectsContainer) return;

  const visibleProjects =
    currentFilter === 'all'
      ? projects
      : projects.filter(proj => proj.domain === currentFilter);

  projectsContainer.innerHTML = visibleProjects
    .map(proj => {
      const thumbnail =
        proj.images && proj.images.length > 0
          ? proj.images[0].src
          : 'assets/avatar.webp';

      const keywordsHtml = proj.keywords
        .map(
          (kw, idx) => `
          <span class="keyword-tag ${idx % 2 === 1 ? 'yellow-tag' : ''}">${kw}</span>
        `
        )
        .join('');

      const techString =
        proj.techStack.slice(0, 4).join(' / ') +
        (proj.techStack.length > 4 ? ' ...' : '');

      return `
        <article class="project-card" data-project-id="${proj.id}">
          <div class="project-card-badge">${proj.category}</div>
          <div class="project-thumbnail-wrapper">
            <img src="${thumbnail}" alt="${proj.title}" class="project-thumbnail" loading="lazy" decoding="async">
          </div>
          <div class="project-content">
            <div class="project-unit-period">
              <span>${proj.unit}</span>
              <span>·</span>
              <span>${proj.period}</span>
            </div>
            <h3 class="project-title">${proj.title}</h3>
            <p class="project-lead">${proj.lead}</p>
            <div class="project-keywords">
              ${keywordsHtml}
            </div>
            <div class="project-footer">
              <span class="tech-chips" title="${proj.techStack.join(', ')}">${techString}</span>
              <span class="view-detail-link">
                <span>詳細分析</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </span>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  projectsContainer.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', () => {
      openProjectDrawer(card.dataset.projectId);
    });
  });
}

/**
 * 開啟專案深度分析抽屜 (Project Deep Dive Drawer)
 */
function openProjectDrawer(projectId) {
  const proj = projects.find(p => p.id === projectId);
  if (!proj) return;

  drawerCategory.textContent = proj.category;
  drawerTitle.textContent = proj.title;
  drawerMeta.textContent = `${proj.unit} ｜ ${proj.period}`;

  if (drawerTechTags) {
    drawerTechTags.innerHTML = proj.techStack
      .map(tech => `<span class="drawer-tech-tag">${tech}</span>`)
      .join('');
  }

  drawerSituation.textContent = proj.sars.situation;
  drawerAction.textContent = proj.sars.action;
  drawerResult.textContent = proj.sars.result;
  drawerSummary.textContent = proj.sars.summary;

  if (proj.images && proj.images.length > 0) {
    drawerGallery.innerHTML = proj.images
      .map(
        img => `
        <div class="gallery-item">
          <img src="${img.src}" alt="${img.caption}" class="gallery-img" loading="lazy" decoding="async">
          <div class="gallery-caption">${img.caption}</div>
        </div>
      `
      )
      .join('');
  } else {
    drawerGallery.innerHTML =
      '<p style="color: var(--text-muted); font-size: 0.9rem;">暫無額外截圖</p>';
  }

  drawerBackdrop.classList.add('open');
  drawerBackdrop.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

/**
 * 關閉專案深度分析抽屜
 */
function closeProjectDrawer() {
  drawerBackdrop.classList.remove('open');
  drawerBackdrop.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.addEventListener('DOMContentLoaded', () => {
  initFilterFromUrl();
  renderPillars();
  renderFilterBar();
  renderProjects();

  if (drawerCloseBtn) {
    drawerCloseBtn.addEventListener('click', closeProjectDrawer);
  }

  if (drawerBackdrop) {
    drawerBackdrop.addEventListener('click', e => {
      if (e.target === drawerBackdrop) {
        closeProjectDrawer();
      }
    });
  }

  window.addEventListener('keydown', e => {
    if (e.key === 'Escape' && drawerBackdrop.classList.contains('open')) {
      closeProjectDrawer();
    }
  });
});
