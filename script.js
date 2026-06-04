const POSTS_DATA = [
  { id: 1,  title: 'Today', likes: 128, comments: 31, date: '2016-08-09', likes2: 67, comments2: 22, type: 'Image upload', uploadDate: '2016-04-11', image: 'images/1.webp' },
  { id: 2,  title: 'Today', likes: 128, comments: 31, date: '2016-08-09', likes2: 67, comments2: 22, type: 'Image upload', uploadDate: '2016-04-11', image: 'images/2.webp' },
  { id: 3,  title: 'Today', likes: 128, comments: 31, date: '2016-08-09', likes2: 67, comments2: 22, type: 'Image upload', uploadDate: '2016-04-11', image: 'images/3.webp' },
  { id: 4,  title: 'Today', likes: 128, comments: 31, date: '2016-08-09', likes2: 67, comments2: 22, type: 'Image upload', uploadDate: '2016-04-11', image: 'images/4.webp' },
  { id: 5,  title: 'Today', likes: 128, comments: 31, date: '2016-08-09', likes2: 67, comments2: 22, type: 'Image upload', uploadDate: '2016-04-11', image: 'images/5.webp' },
  { id: 6,  title: 'Today', likes: 128, comments: 31, date: '2016-08-09', likes2: 67, comments2: 22, type: 'Image upload', uploadDate: '2016-04-11', image: 'images/6.webp' },
  { id: 7,  title: 'Today', likes: 128, comments: 31, date: '2016-08-09', likes2: 67, comments2: 22, type: 'Image upload', uploadDate: '2016-04-11', image: 'images/7.webp' },
  { id: 8,  title: 'Today', likes: 128, comments: 31, date: '2016-08-09', likes2: 67, comments2: 22, type: 'Image upload', uploadDate: '2016-04-11', image: 'images/8.webp' },
  { id: 9,  title: 'Today', likes: 128, comments: 31, date: '2016-08-09', likes2: 67, comments2: 22, type: 'Image upload', uploadDate: '2016-04-11', image: 'images/9.webp' },
  { id: 10, title: 'Today', likes: 128, comments: 31, date: '2016-08-09', likes2: 67, comments2: 22, type: 'Image upload', uploadDate: '2016-04-11', image: 'images/10.webp' },
  { id: 11, title: 'Today', likes: 128, comments: 31, date: '2016-08-09', likes2: 67, comments2: 22, type: 'Image upload', uploadDate: '2016-04-11', image: 'images/11.webp' },
  { id: 12, title: 'Today', likes: 128, comments: 31, date: '2016-08-09', likes2: 67, comments2: 22, type: 'Image upload', uploadDate: '2016-04-11', image: 'images/12.webp' },
  { id: 13, title: 'Today', likes: 128, comments: 31, date: '2016-08-09', likes2: 67, comments2: 22, type: 'Image upload', uploadDate: '2016-04-11', image: 'images/13.webp' },
  { id: 14, title: 'Today', likes: 128, comments: 31, date: '2016-08-09', likes2: 67, comments2: 22, type: 'Image upload', uploadDate: '2016-04-11', image: 'images/14.webp' },
];

const HEART_SVG = `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1.5 6.3C1.49991 5.76177 1.6071 5.22893 1.8153 4.73261C2.02351 4.23629 2.32855 3.78644 2.71261 3.40937C3.09667 3.03229 3.55203 2.73555 4.05209 2.53649C4.55215 2.33742 5.08687 2.24003 5.625 2.25C6.26172 2.24662 6.89189 2.3786 7.47374 2.6372C8.05559 2.8958 8.57584 3.27511 9 3.75C9.42416 3.27511 9.94441 2.8958 10.5263 2.6372C11.1081 2.3786 11.7383 2.24662 12.375 2.25C12.9131 2.24003 13.4479 2.33742 13.9479 2.53649C14.448 2.73555 14.9033 3.03229 15.2874 3.40937C15.6714 3.78644 15.9765 4.23629 16.1847 4.73261C16.3929 5.22893 16.5001 5.76177 16.5 6.3C16.5 10.317 11.7157 13.35 9 15.75C6.29025 13.3297 1.5 10.32 1.5 6.3Z" fill="black"/>
</svg>`;
const COMMENT_SVG = `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M16.5 3C16.5 2.175 15.825 1.5 15 1.5H3C2.175 1.5 1.5 2.175 1.5 3V12C1.5 12.825 2.175 13.5 3 13.5H13.5L16.5 16.5V3Z" fill="black"/>
</svg>`;

const INITIAL_COUNT = { list: 9, grid: 8 };
let currentView = 'list';
let visibleCount = INITIAL_COUNT.list;
let fpFrom, fpTo;

const postsList = document.getElementById('postsList');
const loadMoreBtn = document.getElementById('loadMore');

function formatPostDate(iso) {
  const [y, m, d] = iso.split('-');
  return `${parseInt(d, 10)}-${m}-${y}`;
}

function renderPostRow(post, index = 0) {
  return `
    <div class="post-row" data-date="${post.date}" style="--i:${index}">
      <img class="post-thumb" src="${post.image}" alt="${post.title}" width="86" height="86">
      <div class="post-cols">
        <div class="post-col">
          <div class="post-col__title">${post.title}</div>
          <div class="post-col__stats">
            <span class="stat">${HEART_SVG} ${post.likes}</span>
            <span class="stat">${COMMENT_SVG} ${post.comments}</span>
          </div>
        </div>
        <div class="post-col--center">
          <div class="post-col__title">${formatPostDate(post.date)}</div>
          <div class="post-col__stats">
            <span class="stat">${HEART_SVG} ${post.likes2}</span>
            <span class="stat">${COMMENT_SVG} ${post.comments2}</span>
          </div>
        </div>
        <div class="post-col post-col--right">
          <div class="post-col__title">${post.type}</div>
          <div class="post-col__sub">${formatPostDate(post.uploadDate)}</div>
        </div>
      </div>
    </div>`;
}

function renderAll() {
  postsList.innerHTML = POSTS_DATA.map((post, i) => renderPostRow(post, i)).join('');
  updateVisible();
}

function updateVisible() {
  postsList.querySelectorAll('.post-row').forEach((row, i) => {
    row.classList.toggle('post-row--hidden', i >= visibleCount);
  });
  applyDateFilter();
  loadMoreBtn.style.display = visibleCount >= POSTS_DATA.length ? 'none' : '';
}

function applyDateFilter() {
  const fromDate = fpFrom && fpFrom.selectedDates.length ? fpFrom.selectedDates[0] : null;
  const toDate   = fpTo   && fpTo.selectedDates.length   ? fpTo.selectedDates[0]   : null;

  postsList.querySelectorAll('.post-row:not(.post-row--hidden)').forEach(row => {
    const d = new Date(row.dataset.date);
    const visible = (!fromDate || d >= fromDate) && (!toDate || d <= toDate);
    row.style.display = visible ? '' : 'none';
  });
}

function setView(view) {
  currentView = view;
  visibleCount = INITIAL_COUNT[view];
  postsList.classList.toggle('view-grid', view === 'grid');
  postsList.classList.toggle('view-list', view === 'list');
  document.querySelectorAll('.vs-btn').forEach(btn => {
    btn.classList.toggle('vs-btn--active', btn.dataset.view === view);
  });
  renderAll();
}

function setupViewSwitcher() {
  document.querySelectorAll('.vs-btn').forEach(btn => {
    btn.addEventListener('click', () => setView(btn.dataset.view));
  });
}

function setupLoadMore() {
  loadMoreBtn.addEventListener('click', () => {

    const hidden = Array.from(postsList.querySelectorAll('.post-row--hidden')).slice(0, 4);
    hidden.forEach((row, i) => {
      row.classList.remove('post-row--hidden');
      row.style.setProperty('--i', i);
      row.style.animation = 'none';
      void row.offsetWidth;
      row.style.animation = '';
    });
    visibleCount = Math.min(POSTS_DATA.length, visibleCount + hidden.length);
    applyDateFilter();
    loadMoreBtn.style.display = visibleCount >= POSTS_DATA.length ? 'none' : '';
  });
}

function setupDatepickers() {
  const config = {
    dateFormat: 'd_m_Y',
    prevArrow: '&laquo;',
    nextArrow: '&raquo;',
    onChange: applyDateFilter,
    disableMobile: true,
    locale: {
      weekdays: {
        shorthand: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
        longhand:  ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      },
    },
  };

  fpFrom = flatpickr('#date-from', config);
  fpTo   = flatpickr('#date-to',   config);

  document.getElementById('open-from').addEventListener('click', () => fpFrom.open());
  document.getElementById('open-to').addEventListener('click',   () => fpTo.open());

  document.getElementById('clear-from').addEventListener('click', () => { fpFrom.clear(); applyDateFilter(); });
  document.getElementById('clear-to').addEventListener('click',   () => { fpTo.clear();   applyDateFilter(); });
}

function init() {
  setupDatepickers();
  setupLoadMore();
  setupViewSwitcher();
  setView('list');
}

init();