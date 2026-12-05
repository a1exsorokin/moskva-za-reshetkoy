// Каталог объектов. Тексты и координаты имеют исследовательский статус.
// Для части объектов точная геопривязка не установлена: у них coords: null.

const places = [
  {
    "id": 1,
    "name": "2-я Градская больница",
    "type": "Другое",
    "period": "XIX–XX века",
    "description": "Бывшая городская больница; связь с местом заключения требует отдельного документального подтверждения.",
    "coords": null,
    "locationNote": null,
    "verification": "Нужно уточнить, какое именно учреждение и период имеются в виду: больница сама по себе не является тюрьмой."
  },
  {
    "id": 2,
    "name": "Андреевский монастырь (Москва)",
    "type": "Монастырь",
    "period": "XVII–XX века",
    "description": "Монастырские комплексы в разные периоды могли использоваться для размещения учреждений и содержания людей; конкретную функцию этого объекта необходимо подтвердить.",
    "coords": [
      55.7104,
      37.5736
    ],
    "locationNote": "ориентир",
    "verification": "Не следует автоматически называть монастырь тюрьмой без документа о конкретном использовании."
  },
  {
    "id": 3,
    "name": "Басманная полицейская часть",
    "type": "Полицейская часть",
    "period": "XVIII–XX века",
    "description": "Полицейские части имели арестные помещения для кратковременного содержания задержанных.",
    "coords": null,
    "locationNote": null,
    "verification": "Нужны точный адрес исторического здания и годы работы арестного помещения."
  },
  {
    "id": 4,
    "name": "Беклемишевская башня",
    "type": "Башня",
    "period": "XVI–XVII века",
    "description": "Кремлёвские башни и другие укрепления в старой Москве в отдельные периоды использовались для содержания узников.",
    "coords": [
      55.7478,
      37.6244
    ],
    "locationNote": "ориентир",
    "verification": "Функцию именно Беклемишевской башни как места заключения следует подтвердить отдельно."
  },
  {
    "id": 5,
    "name": "Благовещенская башня",
    "type": "Башня",
    "period": "XVI–XVII века",
    "description": "Объект входит в перечень исторических башен, для которых требуется проверить сведения об использовании в качестве места заключения.",
    "coords": [
      55.749,
      37.6154
    ],
    "locationNote": "ориентир",
    "verification": "Проверить историческую функцию и точную локализацию."
  },
  {
    "id": 6,
    "name": "Владыкинский концлагерь",
    "type": "Концлагерь",
    "period": "1915–1922",
    "description": "Лагерь у станции Владыкино на территории бывшей фабрики Моргунова. В 1915 году использовался для военнопленных; в 1920 году на его базе действовал лагерь принудительных работ.",
    "coords": [
      55.8505,
      37.5905
    ],
    "locationNote": "ориентир",
    "verification": "Исторические сведения требуют сверки с архивными документами; координата обозначает район станции Владыкино, не точное место фабрики."
  },
  {
    "id": 7,
    "name": "Воронцово (усадьба)",
    "type": "Другое",
    "period": "XVIII–XX века",
    "description": "Усадебный комплекс с длительной историей. Связь с заключением необходимо установить по конкретному периоду и документам.",
    "coords": [
      55.662,
      37.535
    ],
    "locationNote": "ориентир",
    "verification": "Не обозначать как тюрьму без подтверждения конкретного эпизода."
  },
  {
    "id": 8,
    "name": "Дом губернского правления",
    "type": "Другое",
    "period": "XVIII–XIX века",
    "description": "Административные здания могли включать помещения для временного содержания задержанных; требуется выяснить, о каком здании и губернском учреждении идёт речь.",
    "coords": null,
    "locationNote": null,
    "verification": "Название недостаточно для однозначной локализации."
  },
  {
    "id": 9,
    "name": "Зачатьевская башня (Китай-город)",
    "type": "Башня",
    "period": "XVI–XVII века",
    "description": "Историческое название и локализацию объекта необходимо проверить: возможна путаница с другими башнями и воротами Китай-города.",
    "coords": null,
    "locationNote": null,
    "verification": "Не ставить точку на карте до уточнения названия и источника."
  },
  {
    "id": 10,
    "name": "Зачатьевский монастырь",
    "type": "Монастырь",
    "period": "XVI–XX века",
    "description": "Исторический монастырь в центре Москвы. Возможное использование отдельных помещений для содержания людей требует документальной проверки.",
    "coords": [
      55.7425,
      37.6007
    ],
    "locationNote": "ориентир",
    "verification": "Монастырь не следует автоматически классифицировать как тюрьму."
  },
  {
    "id": 11,
    "name": "Здание ГУВД Москвы",
    "type": "Другое",
    "period": "XX век",
    "description": "Административное здание органов внутренних дел; для включения в атлас необходимо установить конкретное историческое использование как места содержания задержанных.",
    "coords": [
      55.7655,
      37.605
    ],
    "locationNote": "ориентир",
    "verification": "Уточнить адрес, название учреждения и период."
  },
  {
    "id": 12,
    "name": "Иоанно-Предтеченский монастырь (Москва)",
    "type": "Монастырь",
    "period": "1918–1922",
    "description": "В советский период на территории бывшего Ивановского женского монастыря действовал Ивановский лагерь особого назначения. Это один из наиболее значимых объектов ранней лагерной истории Москвы.",
    "coords": [
      55.7655,
      37.6408
    ],
    "locationNote": "ориентир",
    "verification": "В научной литературе лагерь описывается как действовавший не позднее 1919–1922 годов; сверять детали по исследованиям и архивам."
  },
  {
    "id": 13,
    "name": "Кожуховский концентрационный лагерь",
    "type": "Концлагерь",
    "period": "1918–1920-е годы",
    "description": "Один из лагерей раннего советского периода, упоминаемый в исследованиях лагерной системы Московского региона.",
    "coords": [
      55.69,
      37.68
    ],
    "locationNote": "районный ориентир",
    "verification": "Точный адрес и границы лагеря требуют архивной привязки."
  },
  {
    "id": 14,
    "name": "Тюрьма на Колымажном дворе",
    "type": "Тюрьма",
    "period": "XIX век",
    "description": "Пересыльная тюрьма на бывшем Колымажном дворе существовала до 1880-х годов. В источниках упоминаются побег Я. Домбровского в 1864 году и заключение П. Моисеенко в 1878 году.",
    "coords": [
      55.7477,
      37.6058
    ],
    "locationNote": "ориентир",
    "verification": "Историческое место связывают с районом Волхонки; точные границы двора проверить по старым планам."
  },
  {
    "id": 15,
    "name": "Константино-Еленинская башня",
    "type": "Башня",
    "period": "XVI–XVII века",
    "description": "Кремлёвская башня; сведения о её возможном использовании для содержания заключённых требуют отдельной проверки.",
    "coords": [
      55.7514,
      37.623
    ],
    "locationNote": "ориентир",
    "verification": "Не переносить на неё автоматически сведения о других кремлёвских тюрьмах."
  },
  {
    "id": 16,
    "name": "Концерн «Автоматика»",
    "type": "Другое",
    "period": "XX век",
    "description": "Современное название организации или площадки не позволяет установить историческую связь с местом заключения без уточнения адреса и периода.",
    "coords": null,
    "locationNote": null,
    "verification": "Нужны исходный адрес и источник, откуда взято название."
  },
  {
    "id": 17,
    "name": "Красный монетный двор",
    "type": "Другое",
    "period": "XVII–XVIII века",
    "description": "Исторический производственный комплекс; возможное использование помещений для заключения требует документального подтверждения.",
    "coords": [
      55.752,
      37.624
    ],
    "locationNote": "ориентир",
    "verification": "Уточнить, какой именно монетный двор и какое помещение имеются в виду."
  },
  {
    "id": 18,
    "name": "Крутицкое подворье",
    "type": "Другое",
    "period": "XVII–XX века",
    "description": "Исторический архитектурный комплекс. Для включения как места заключения необходимы сведения о конкретном учреждении и периоде.",
    "coords": [
      55.7297,
      37.658
    ],
    "locationNote": "ориентир",
    "verification": "Не считать тюрьмой только на основании архитектурной или административной истории."
  },
  {
    "id": 19,
    "name": "Московский авиационный завод № 39",
    "type": "Другое",
    "period": "XX век",
    "description": "Промышленная площадка; связь с заключёнными или принудительным трудом требует точного указания подразделения, периода и источника.",
    "coords": [
      55.8,
      37.52
    ],
    "locationNote": "районный ориентир",
    "verification": "Проверить историю предприятия и возможное использование труда заключённых."
  },
  {
    "id": 20,
    "name": "Мясницкая полицейская часть",
    "type": "Полицейская часть",
    "period": "XVIII–XX века",
    "description": "Полицейские части Москвы имели арестные помещения. Для этой части нужно установить адрес здания и подтверждённые годы использования.",
    "coords": null,
    "locationNote": null,
    "verification": "Точный адрес исторической части пока не установлен."
  },
  {
    "id": 21,
    "name": "Новопесковский концентрационный лагерь",
    "type": "Концлагерь",
    "period": "1918–1920-е годы",
    "description": "Упоминается среди московских лагерей раннего советского периода в исследовании лагерной системы Московского региона.",
    "coords": [
      55.744,
      37.575
    ],
    "locationNote": "районный ориентир",
    "verification": "Точное расположение и даты требуют сверки с архивными материалами."
  },
  {
    "id": 22,
    "name": "Новоспасский концентрационный лагерь",
    "type": "Концлагерь",
    "period": "1918–1920-е годы",
    "description": "Название связано с историческим районом Новоспасского монастыря; детали лагеря и точное место необходимо подтвердить исследовательскими источниками.",
    "coords": [
      55.7358,
      37.653
    ],
    "locationNote": "ориентир",
    "verification": "Уточнить, не смешивается ли объект с другими лагерями в районе."
  },
  {
    "id": 23,
    "name": "Ордынский концлагерь",
    "type": "Концлагерь",
    "period": "1918–1920-е годы",
    "description": "Упоминается в перечнях лагерей раннего советского периода; требуется установить точную площадку и хронологию.",
    "coords": [
      55.739,
      37.625
    ],
    "locationNote": "районный ориентир",
    "verification": "Координата условно обозначает район Ордынки, а не установленный адрес лагеря."
  },
  {
    "id": 24,
    "name": "Покровский концлагерь",
    "type": "Концлагерь",
    "period": "1918–1920-е годы",
    "description": "Один из лагерей, упоминаемых в контексте ранней лагерной системы Москвы; из московских лагерей осенью 1919 года заключённых переводили в другие лагеря.",
    "coords": [
      55.75,
      37.7
    ],
    "locationNote": "районный ориентир",
    "verification": "Необходимо установить, какой именно Покровский объект имеется в виду."
  },
  {
    "id": 25,
    "name": "Рождественский концлагерь",
    "type": "Концлагерь",
    "period": "1918–1920-е годы",
    "description": "Объект из перечней ранних московских лагерей; точное местоположение и история требуют проверки по архивным материалам.",
    "coords": [
      55.768,
      37.623
    ],
    "locationNote": "районный ориентир",
    "verification": "Координата обозначает район Рождественки, не точную территорию лагеря."
  },
  {
    "id": 26,
    "name": "Семёновский концлагерь",
    "type": "Концлагерь",
    "period": "1918–1920-е годы",
    "description": "Упоминается среди лагерей раннего советского периода. Для карточки необходимы точные данные о месте, сроках и контингенте.",
    "coords": [
      55.785,
      37.72
    ],
    "locationNote": "районный ориентир",
    "verification": "Проверить точное расположение в районе Семёновской."
  },
  {
    "id": 27,
    "name": "Сущёвская полицейская часть",
    "type": "Полицейская часть",
    "period": "XVIII–XX века",
    "description": "Полицейские части служили местами кратковременного содержания задержанных. Историю конкретного здания необходимо установить по городским справочникам и архивам.",
    "coords": null,
    "locationNote": null,
    "verification": "Нужны точный адрес и подтверждённые даты."
  },
  {
    "id": 28,
    "name": "Храм Трёх Святителей на Кулишках",
    "type": "Другое",
    "period": "XVII–XX века",
    "description": "Исторический храм в районе Кулишек. Его связь с заключением требует проверки; культовое здание не следует обозначать как тюрьму без документа.",
    "coords": [
      55.754,
      37.641
    ],
    "locationNote": "ориентир",
    "verification": "Установить конкретный эпизод и источник."
  },
  {
    "id": 29,
    "name": "Троицкая башня",
    "type": "Башня",
    "period": "XVI–XVII века",
    "description": "Кремлёвская башня. Для включения в карту тюремной истории необходимо проверить свидетельства о содержании заключённых именно в этой башне.",
    "coords": [
      55.7525,
      37.613
    ],
    "locationNote": "ориентир",
    "verification": "Сведения о тюрьмах в башнях Кремля нельзя автоматически приписывать каждой башне."
  },
  {
    "id": 30,
    "name": "Усадьба Баташёва",
    "type": "Другое",
    "period": "XVIII–XIX века",
    "description": "Усадебный комплекс с историей, которую следует изучить на предмет конкретного использования помещений для содержания людей.",
    "coords": [
      55.739,
      37.67
    ],
    "locationNote": "ориентир",
    "verification": "Уточнить, какая усадьба Баташёва имеется в виду и какие источники связывают её с заключением."
  },
  {
    "id": 31,
    "name": "Храм Девяти мучеников Кизических",
    "type": "Другое",
    "period": "XVII–XX века",
    "description": "Исторический храм; связь с местами заключения не установлена в рамках этой версии каталога и нуждается в проверке.",
    "coords": [
      55.77,
      37.587
    ],
    "locationNote": "ориентир",
    "verification": "Не классифицировать как тюрьму без надёжного подтверждения."
  },
  {
    "id": 32,
    "name": "Шестивратная башня",
    "type": "Башня",
    "period": "Средневековье — раннее Новое время",
    "description": "Название требует проверки по историческим планам и справочникам: без уточнения локализации нельзя достоверно определить объект.",
    "coords": null,
    "locationNote": null,
    "verification": "Нужны точное историческое название, местоположение и источник."
  }
];


let map;
const markers = new Map();
let markerObjects = [];

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, ch => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  }[ch]));
}

function mapSearchUrl(place) {
  return 'https://www.openstreetmap.org/search?query=' +
    encodeURIComponent(place.name + ', Москва');
}

function openDetails(id) {
  const place = places.find(item => item.id === id);
  if (!place) return;

  document.getElementById('detailType').textContent = place.type;
  document.getElementById('detailTitle').textContent = place.name;
  document.getElementById('detailPeriod').textContent = place.period;
  document.getElementById('detailText').innerHTML =
    `<p>${escapeHtml(place.description)}</p>` +
    (place.locationNote ? `<p><strong>Геопривязка:</strong> ${escapeHtml(place.locationNote)}.</p>` : '');
  document.getElementById('detailVerification').textContent =
    'Статус проверки: ' + place.verification;
  document.getElementById('mapSearch').href = mapSearchUrl(place);
  document.getElementById('detailDialog').showModal();

  if (map && Array.isArray(place.coords)) {
    map.flyTo({ center: [place.coords[1], place.coords[0]], zoom: 15 });
    const marker = markers.get(place.id);
    if (marker) marker.getElement().click();
  }
}

function createCards(list) {
  const container = document.getElementById('cards');
  container.innerHTML = '';
  document.getElementById('count').textContent =
    `${list.length} объектов в каталоге · ${list.filter(p => p.coords).length} точек с ориентировочной привязкой на карте`;

  list.forEach(place => {
    const article = document.createElement('article');
    article.className = 'card';

    const top = document.createElement('div');
    top.className = 'card-top';

    const number = document.createElement('span');
    number.className = 'card-number';
    number.textContent = `ОБЪЕКТ № ${String(place.id).padStart(2, '0')}`;

    const tag = document.createElement('span');
    tag.className = 'tag';
    tag.textContent = place.type;
    top.append(number, tag);

    const title = document.createElement('h3');
    title.textContent = place.name;

    const description = document.createElement('p');
    description.textContent = place.description;

    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Открыть карточку →';
    button.addEventListener('click', () => openDetails(place.id));

    article.append(top, title, description, button);
    container.appendChild(article);
  });
}

function updateCatalog() {
  const query = document.getElementById('search').value.trim().toLocaleLowerCase('ru');
  const type = document.getElementById('typeFilter').value;

  const filtered = places.filter(place => {
    const matchesText = (place.name + ' ' + place.description + ' ' + place.period)
      .toLocaleLowerCase('ru').includes(query);
    const matchesType = type === 'all' || place.type === type;
    return matchesText && matchesType;
  });

  createCards(filtered);
  renderMarkers(filtered);
}

function markerColor(type) {
  const colors = {
    'Тюрьма': '#74383d',
    'Концлагерь': '#9b493d',
    'Полицейская часть': '#6e655b',
    'Монастырь': '#9b8052',
    'Башня': '#536b75',
    'Другое': '#77716a'
  };
  return colors[type] || '#74383d';
}

function addMarker(place) {
  if (!Array.isArray(place.coords)) return;

  const el = document.createElement('button');
  el.type = 'button';
  el.className = 'history-marker';
  el.style.setProperty('--marker-color', markerColor(place.type));
  el.setAttribute('aria-label', place.name);
  el.title = place.name;
  el.innerHTML = '<span></span>';

  const popup = new maplibregl.Popup({ offset: 18, closeButton: true })
    .setHTML(
      `<div class="map-popup">` +
      `<strong>${escapeHtml(place.name)}</strong>` +
      `<span>${escapeHtml(place.type)} · ${escapeHtml(place.period)}</span>` +
      `<small>${escapeHtml(place.locationNote || 'Точное положение не установлено')}</small>` +
      `<button type="button" class="popup-detail" data-place-id="${place.id}">Открыть карточку</button>` +
      `</div>`
    );

  const marker = new maplibregl.Marker({ element: el, anchor: 'bottom' })
    .setLngLat([place.coords[1], place.coords[0]])
    .setPopup(popup)
    .addTo(map);

  el.addEventListener('click', () => {
    // Popup opens through the marker's native click behavior.
  });
  markers.set(place.id, marker);
  markerObjects.push(marker);
}

function renderMarkers(list) {
  markerObjects.forEach(marker => marker.remove());
  markerObjects = [];
  markers.clear();
  if (!map || !map.loaded()) return;
  list.filter(place => Array.isArray(place.coords)).forEach(addMarker);
}

function initMap() {
  const mapElement = document.getElementById('map');
  if (!window.maplibregl) {
    mapElement.innerHTML = '<p class="map-error">Не удалось загрузить библиотеку карты. Проверьте подключение к интернету.</p>';
    return;
  }

  map = new maplibregl.Map({
    container: 'map',
    center: [37.6173, 55.7558],
    zoom: 10.5,
    style: {
      version: 8,
      sources: {
        osm: {
          type: 'raster',
          tiles: [
            'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
          ],
          tileSize: 256,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>'
        }
      },
      layers: [
        {
          id: 'osm-tiles',
          type: 'raster',
          source: 'osm',
          minzoom: 0,
          maxzoom: 19
        }
      ]
    },
    attributionControl: true
  });

  map.addControl(new maplibregl.NavigationControl(), 'top-right');
  map.addControl(new maplibregl.ScaleControl({ maxWidth: 120, unit: 'metric' }), 'bottom-left');

  map.on('load', () => renderMarkers(places));
  map.on('error', event => {
    // Keep the map usable if an individual tile fails; surface only style/load failures.
    if (event && event.error) console.warn('MapLibre:', event.error.message || event.error);
  });
}

document.getElementById('search').addEventListener('input', updateCatalog);
document.getElementById('typeFilter').addEventListener('change', updateCatalog);
document.getElementById('closeDialog').addEventListener('click', () => {
  document.getElementById('detailDialog').close();
});
document.getElementById('detailDialog').addEventListener('click', event => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});
document.getElementById('map').addEventListener('click', event => {
  const button = event.target.closest('.popup-detail');
  if (button) openDetails(Number(button.dataset.placeId));
});

createCards(places);
initMap();
