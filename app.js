const feed = document.querySelector('main');
const nav = document.querySelector('nav');
const today = document.querySelector('#today');
today.textContent = new Date().toLocaleDateString('ko-KR', {
  year:'numeric', month:'long', day:'numeric', weekday:'long'
});
const number = n => String(n).padStart(2, '0');
let size, timer;
const editions = { 정치:'POLITICS', 경제:'ECONOMY', 사회:'SOCIETY', IT:'TECH', 스포츠:'SPORTS', 월봉:'WOLBONG' };
const saved = document.querySelector('#saved');
const detail = document.querySelector('#detail');
const home = document.querySelector('#home');
const likes = document.querySelector('#likes');
const storageKey = 'light-magazine.likes.v1';
// 순서가 바뀌어도 유지되는 원문 URL을 고유 ID로 사용합니다.
const byId = new Map(articles.map(item => [item.url, item]));
const liked = new Map();
let homeFilter = '전체', savedFilter = '전체';
try {
  const records = JSON.parse(localStorage.getItem(storageKey) || '[]');
  if (Array.isArray(records)) {
    for (const row of records) {
      if (byId.has(row?.id) && Number.isSafeInteger(row.savedAt) && row.savedAt > 0) {
        liked.set(row.id, row.savedAt);
      }
    }
  }
} catch { /* 손상된 기록은 무시합니다. */ }
const buffer = 3;
// 스크롤 방향에 상관없이 현재 기사 주변의 사진만 미리 불러옵니다.
function loadPhoto(img) {
  if (!img.dataset.src || img.hasAttribute('src')) return;
  img.loading = 'eager';
  img.src = img.dataset.src;
}
const covers = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting || !entry.target.isConnected) continue;
    const img = entry.target;
    loadPhoto(img);
    covers.unobserve(img);
  }
}, {root:feed, rootMargin:'120% 0px'});

function makeArticle(data, savedIds = null) {
  const card = document.querySelector('template').content.firstElementChild.cloneNode(true);
  const find = selector => card.querySelector(selector);
  find('strong').textContent = data.category;
  find('.edition').textContent = editions[data.category];
  // 홈에서는 반복 이동용 인덱스만 유지하고 커버에 순번을 넣지 않습니다.
  if (savedIds) updateSavedCount(card, data.url, savedIds);
  else find('.count').remove();
  find('h2').textContent = data.title;
  find('time').dateTime = data.date;
  find('time').textContent = data.date.replaceAll('-', '. ') + '.';
  const img = find('img');
  const credit = find('.credit');
  const noPhoto = () => {
    img.hidden = credit.hidden = true;
    find('small').textContent = '사진 없음';
  };
  if (data.photo) {
    const photo = data.photo;
    img.onerror = noPhoto;
    img.dataset.src = photo.path;
    img.alt = photo.alt;
    img.style.objectPosition = photo.position;
    if (photo.portrait) find('.cover').classList.add('portrait');
    find('small').textContent = photo.event ? '현장 사진' : '자료사진';
    const link = (text, url) => {
      const a = document.createElement('a');
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = text;
      return a;
    };
    credit.append(photo.alt + ' · ' + photo.author + ' / ', link(photo.provider, photo.source),
      ' · ', link(photo.license, photo.terms), ' · WebP 변환 및 화면 맞춤');
  } else noPhoto();
  find('p').textContent = data.body;
  find('em').textContent = data.source;
  find('footer a').href = data.url;
  find('.next').onclick = () => move(1);
  bindLike(find('.like'), data.url);
  bindCover(find('.cover'), data.url);
  return card;
}

function showCategory(category) {
  homeFilter = category;
  const switching = size && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const list = articles.filter(item => category === '전체' || item.category === category);
  size = list.length;
  for (const button of nav.children) {
    button.setAttribute('aria-pressed', button.textContent === category);
  }
  covers.disconnect();
  if (!size) {
    feed.replaceChildren(emptyMessage('아직 등록된 기사가 없습니다.'));
    return;
  }
  // 목록 양끝에 세 장씩만 복제해 반복 이동에 사용합니다.
  const cards = Array.from({length:size + 2 * buffer}, (_, i) => {
    const index = ((i - buffer) % size + size) % size;
    return makeArticle(list[index]);
  });
  feed.replaceChildren(...cards);
  jumpTo(topOf(buffer));
  cards.forEach((card,i) => {
    const img = card.querySelector('img');
    if (Math.abs(i - buffer) <= 1) loadPhoto(img);
    else if (img.dataset.src) covers.observe(img);
  });
  // 위치를 보정할 때는 애니메이션을 실행하지 않습니다.
  if (switching) feed.animate([{opacity:0.55}, {opacity:1}], 190);
}

// 내부 위치 보정 중에는 중간 기사의 스냅 지점을 건너뜁니다.
function jumpTo(y) {
  feed.style.scrollSnapType = 'none';
  feed.scrollTo({top:y, behavior:'instant'});
  void feed.offsetHeight;
  feed.style.scrollSnapType = '';
}

function topOf(index) {
  return feed.children[index].offsetTop - feed.firstElementChild.offsetTop;
}
function current() {
  let index = 0;
  while (index + 1 < feed.childElementCount && topOf(index + 1) <= feed.scrollTop + 1) index++;
  return index;
}
// 스크롤이 멈추면 같은 기사, 같은 문단 위치로 복귀합니다.
function centerFeed() {
  clearTimeout(timer);
  if (!size || feed.inert) return;
  const index = current();
  const target = buffer + ((index - buffer) % size + size) % size;
  if (target !== index) {
    // 복제본에서 실제 기사로 돌아올 때도 같은 그림을 즉시 사용합니다.
    const img = feed.children[target].querySelector('img');
    loadPhoto(img);
    jumpTo(feed.scrollTop + topOf(target) - topOf(index));
  }
}
feed.onscroll = () => {
  clearTimeout(timer);
  if (!('onscrollend' in feed)) timer = setTimeout(centerFeed, 180);
};
feed.addEventListener('scrollend', centerFeed);

function move(direction) {
  if (!size || feed.inert) return;
  centerFeed();
  const index = current();
  const top = topOf(index);
  const bottom = topOf(index + 1) - feed.clientHeight;
  let goal = topOf(index + direction);
  // 긴 기사에서는 남은 내용을 먼저 보여 줍니다.
  const step = feed.clientHeight * 0.85;
  if (direction > 0 && feed.scrollTop < bottom - 2) goal = Math.min(bottom, feed.scrollTop + step);
  if (direction < 0 && feed.scrollTop > top + 2) goal = Math.max(top, feed.scrollTop - step);
  feed.scrollTo({top:goal, behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
}
document.onkeydown = event => {
  if (feed.inert || !size) return;
  if (['ArrowDown','ArrowUp'].includes(event.key)) {
    event.preventDefault();
    move(event.key === 'ArrowDown' ? 1 : -1);
  }
};
document.querySelectorAll('aside button').forEach((button,i) => button.onclick = () => move(i ? 1 : -1));
for (const category of ['전체', ...Object.keys(editions)]) {
  const button = document.createElement('button');
  button.textContent = category;
  button.onclick = () => {
    if (!feed.inert) return showCategory(category);
    savedFilter = category;
    showPage(true);
    saved.scrollTop = 0;
  };
  nav.append(button);
}
showCategory('전체');

function updateHeart(button) {
  const on = liked.has(button.dataset.id);
  button.setAttribute('aria-pressed', on);
  button.setAttribute('aria-label', on ? '좋아요 취소' : '좋아요');
}

function bindLike(button, id) {
  button.dataset.id = id;
  updateHeart(button);
  button.onclick = () => setLike(id, !liked.has(id));
}

function setLike(id, on) {
  if (liked.has(id) === on) return;
  if (on) liked.set(id, Date.now());
  else liked.delete(id);
  try {
    localStorage.setItem(storageKey, JSON.stringify(
      Array.from(liked, ([id, savedAt]) => ({id, savedAt}))
    ));
  } catch {
    document.querySelector('#notice').textContent = '브라우저 저장이 차단되어 현재 화면에서만 유지됩니다.';
  }
  // 반복 스크롤용 복제본과 상세 화면에도 동시에 반영합니다.
  document.querySelectorAll('.like').forEach(button => {
    if (button.dataset.id !== id) return;
    updateHeart(button);
    button.classList.toggle('beat', on);
  });
  if (feed.inert) renderSaved();
}

function bindCover(cover, id) {
  let start, last, touchTime = -Infinity;
  function register() {
    setLike(id, true);
    const heart = cover.querySelector('.burst');
    heart.classList.remove('pop');
    void heart.getBoundingClientRect();
    heart.classList.add('pop');
  }
  cover.ondblclick = event => {
    if (event.timeStamp - touchTime > 600) register();
  };
  // 기본 스크롤을 막지 않고 짧은 탭 두 번만 판별합니다.
  cover.onpointerdown = event => {
    if (event.pointerType !== 'touch') return;
    if (event.isPrimary) start = event;
    else start = last = null;
  };
  cover.onpointercancel = () => { start = last = null; };
  cover.onpointerup = event => {
    if (!start || start.pointerId !== event.pointerId) return;
    const distance = point => Math.hypot(point.clientX-event.clientX, point.clientY-event.clientY);
    touchTime = event.timeStamp;
    if (touchTime - start.timeStamp > 280 || distance(start) > 12) last = null;
    else if (last && touchTime - last.timeStamp < 330 && distance(last) < 36) {
      register();
      last = null;
    } else last = event;
    start = null;
  };
}

function emptyMessage(message) {
  const box = document.createElement('p');
  box.className = 'empty';
  box.textContent = message;
  return box;
}

function updateSavedCount(card, id, ids) {
  const index = ids.indexOf(id);
  const count = card.querySelector('.count');
  // 읽던 기사를 취소하면 목록에서 빠지므로 다시 저장할 때까지 순번을 숨깁니다.
  count.hidden = index < 0;
  count.querySelector('b').textContent = index < 0 ? '' : number(index + 1);
  count.querySelector('span').textContent = number(ids.length);
}

function renderSaved() {
  const ids = [...liked.keys()].reverse()
    .filter(id => savedFilter === '전체' || byId.get(id).category === savedFilter)
    .sort((a,b) => liked.get(b) - liked.get(a));
  const currentCard = detail.querySelector('article');
  if (currentCard) updateSavedCount(currentCard, currentCard.querySelector('.like').dataset.id, ids);
  const heading = document.createElement('h2');
  heading.textContent = '좋아요한 뉴스 · ' + ids.length + '건';
  const rows = ids.map(id => {
    const item = byId.get(id);
    const row = document.createElement('div');
    row.className = 'saved-row';
    const open = document.createElement('button');
    const img = new Image();
    img.alt = '';
    img.loading = 'lazy';
    if (item.photo) {
      img.src = item.photo.path;
      img.style.objectPosition = item.photo.position;
      img.onerror = () => img.hidden = true;
    } else img.hidden = true;
    const title = document.createElement('span');
    const info = document.createElement('span');
    info.textContent = item.category + ' · ' + item.date.replaceAll('-', '. ') +
      (item.photo && !item.photo.event ? ' · 자료사진' : '');
    title.append(info, item.title);
    open.append(img, title);
    open.onclick = () => readSaved(item, ids);
    const heart = document.querySelector('template').content.querySelector('.like').cloneNode(true);
    bindLike(heart, id);
    row.append(open, heart);
    return row;
  });
  saved.replaceChildren(heading, ...rows);
  if (!ids.length) saved.append(emptyMessage(liked.size
    ? '이 분야에 좋아요한 뉴스가 없습니다.'
    : '아직 좋아요한 뉴스가 없습니다. 홈에서 하트를 눌러 보세요.'));
}

function readSaved(item, ids) {
  const article = makeArticle(item, ids);
  loadPhoto(article.querySelector('img'));
  article.querySelector('.next').remove();
  const back = document.createElement('button');
  back.textContent = '← 좋아요 목록';
  back.onclick = () => showPage(true);
  detail.replaceChildren(back, article);
  saved.inert = true;
  detail.hidden = false;
  detail.scrollTop = 0;
  back.focus({preventScroll:true});
}

// 홈을 다시 만들지 않아 선택한 분야와 스크롤 위치가 유지됩니다.
function showPage(isSaved) {
  detail.hidden = true;
  detail.replaceChildren();
  saved.inert = false;
  saved.hidden = !isSaved;
  feed.inert = isSaved;
  home.setAttribute('aria-current', isSaved ? 'false' : 'page');
  likes.setAttribute('aria-current', isSaved ? 'page' : 'false');
  for (const button of nav.children) {
    button.setAttribute('aria-pressed', button.textContent === (isSaved ? savedFilter : homeFilter));
  }
  if (isSaved) renderSaved();
  else centerFeed();
}
home.onclick = () => showPage(false);
likes.onclick = () => showPage(true);
