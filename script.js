const app = document.getElementById('app');

const sectionTitles = {
  home: 'главная',
  literature: 'ремесло в литературе',
  voices: 'голоса мастеров',
  visual: 'увидеть и понять'
};

function searchTemplate() {
  return `
    <div class="search-wrap">
      <form class="search-form" id="searchForm">
        <input id="searchInput" type="search" placeholder="найти слово в словаре" autocomplete="off" aria-label="поиск слова">
        <button type="submit" aria-label="найти">найти</button>
      </form>
    </div>`;
}

function placeholderTemplate(title) {
  return `
    ${searchTemplate()}
    <section class="placeholder">
      <div>
        <h1>${title}</h1>
        <p>будет позже</p>
      </div>
    </section>`;
}

function pisarixaTemplate() {
  return `
    ${searchTemplate()}
    <section class="lexicon-page">
      <div class="lexicon-main">
        <h1 class="entry-title">писариха</h1>
        <div class="entry-caption">существительное, <b>женский род</b>, одушевлённое, единственное число, первое склонение</div>

        <table class="declension-table">
          <thead>
            <tr><th>падеж</th><th>единственное число</th><th>множественное число</th></tr>
          </thead>
          <tbody>
            <tr><td>именительный</td><td>писариха</td><td>писарихи</td></tr>
            <tr><td>родительный</td><td>писарихи</td><td>писарих</td></tr>
            <tr><td>дательный</td><td>писарихе</td><td>писарихам</td></tr>
            <tr><td>винительный</td><td>писариху</td><td>писарих</td></tr>
            <tr><td>творительный</td><td>писарихой</td><td>писарихами</td></tr>
            <tr><td>предложный</td><td>писарихе</td><td>писарихах</td></tr>
          </tbody>
        </table>

        <section class="lexicon-section">
          <h2>толкование</h2>
          <p><b>историческое название женщины-мастерицы нижегородского подносного промысла, занимающейся художественной росписью металлических подносов.</b></p>
          <p>писарихи стали важными участницами подносного промысла во второй половине xix века. постепенно они сменили мужчин-живописцев и освоили технику махового письма — нанесение элементов цветочной росписи одним свободным движением кисти. их деятельность связана с распространением цветочных композиций в нижнетагильской лаковой росписи по металлу.</p>
        </section>

        <section class="lexicon-section">
          <h2>однокоренные слова</h2>
          <p><b>писарь</b> — человек, занимающийся переписыванием документов, ведением записей и писарским делом.</p>
          <p><b>писарский</b> — относящийся к писарю или его деятельности.</p>
        </section>
      </div>

      <aside class="lexicon-aside">
        <blockquote>
          «постепенно мужчин-живописцев сменили женщины — „писарихи“, освоившие живую и эмоциональную цветочную роспись в технике махового письма в один мазок»
        </blockquote>
        <figure class="craft-photo">
          <img src="craft-photo.jpg" alt="женщина-мастер за работой">
        </figure>
      </aside>
    </section>`;
}

function dictionaryTemplate() {
  return pisarixaTemplate();
}

function laterTemplate(query) {
  return `
    ${searchTemplate()}
    <section class="placeholder">
      <div>
        <h1>по запросу «${escapeHtml(query)}»</h1>
        <p>будет позже</p>
      </div>
    </section>`;
}

function escapeHtml(value) {
  return value.replace(/[&<>'"]/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  })[character]);
}

function setActive(route) {
  document.querySelectorAll('.main-nav a').forEach(link => {
    link.classList.toggle('active', link.dataset.nav === route);
  });
}

function render() {
  const route = location.hash.slice(1) || 'pisarixa';

  if (route === 'pisarixa') {
    app.innerHTML = pisarixaTemplate();
    setActive('dictionary');
  } else if (route === 'home') {
    app.innerHTML = placeholderTemplate(sectionTitles.home);
    setActive('');
  } else if (route === 'dictionary') {
    app.innerHTML = dictionaryTemplate();
    setActive('dictionary');
  } else if (route.startsWith('later:')) {
    app.innerHTML = laterTemplate(decodeURIComponent(route.slice(6)));
    setActive('dictionary');
  } else if (sectionTitles[route]) {
    app.innerHTML = placeholderTemplate(sectionTitles[route]);
    setActive(route);
  } else {
    app.innerHTML = placeholderTemplate('раздел');
    setActive('');
  }

  const form = document.getElementById('searchForm');
  form?.addEventListener('submit', event => {
    event.preventDefault();
    const query = document.getElementById('searchInput').value.trim().toLowerCase();
    if (query === 'писариха') {
      location.hash = 'pisarixa';
    } else if (query) {
      location.hash = 'later:' + encodeURIComponent(query);
    } else {
      location.hash = 'dictionary';
    }
  });
}

window.addEventListener('hashchange', render);
render();
