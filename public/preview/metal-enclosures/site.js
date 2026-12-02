const config = window.siteConfig;
const select = selector => document.querySelector(selector);
const form = select("#form");
const phone = select("#business-phone");
phone.textContent = config.phone;
phone.href = "tel:+7" + config.phone.replace(/\D/g, "").slice(-10);
const email = select("#business-email");
email.textContent = config.email;
email.href = "mailto:" + config.email;
document.title = config.title + " | " + config.brand;
select('meta[name="description"]').content = config.description;
select("#intro").textContent = config.description;
document.querySelectorAll("[data-brand]").forEach(el => el.textContent = config.brand);
const menu = select("#menu");
function toggleMenu(open) {
  select("#nav").classList.toggle("open",open);
  menu.setAttribute("aria-expanded",open);
}
menu.onclick = () => toggleMenu(menu.getAttribute("aria-expanded") !== "true");
select("#nav").onclick = () => toggleMenu(false);
document.addEventListener("keydown",event => { if(event.key === "Escape") toggleMenu(false); });
for (const [title,id,summary,active] of config.categories) {
  if (!active) continue;
  const item = document.createElement("a");
  item.className = "product";
  item.href = "#contact";
  item.setAttribute("aria-label",title + " — подготовить запрос на расчёт");
  item.innerHTML = '<img alt="" loading="lazy"><span class="copy"><b></b><small></small></span>';
  item.querySelector("img").src = "assets/" + id + ".png";
  item.querySelector("b").textContent = title;
  item.querySelector("small").textContent = summary;
  item.onclick = () => { if(!form.elements.task.value.trim()) form.elements.task.value = title + ". "; };
  select("#products").append(item);
}
for (const [question,answer] of [
 ["Можно начать без чертежей?","Да. Опишите назначение, размеры и состав оборудования. По этому заданию обсудим проектирование и подготовку образца."],
 ["Можно заказать один корпус?","Да, от одной штуки. При расчёте учитываются подготовка документации и сложность изготовления."],
 ["Кто поставляет комплектующие?","Поставку компонентов, состав сборки и перечень проверок согласуем по каждому заказу."],
 ["Как согласовать конфиденциальность?","До передачи закрытых чертежей обсудите порядок доступа к документации и условия NDA."],
 ["Сколько стоит пробный образец?","Для расчёта нужны габариты, материал, требования к покрытию и состав работ."],
 ["Как внести изменения в серию?","Передайте новую версию КД и перечень изменений. До запуска следующей партии согласуем расчёт и документацию."]
]) {
 const details = document.createElement("details");
 details.innerHTML = "<summary></summary><p></p>";
 details.firstChild.textContent = question;
 details.lastChild.textContent = answer;
 select("#faq").append(details);
}
form.onsubmit = event => {
 event.preventDefault();
 select("output").textContent = "Поля заполнены. Это демонстрация: заявка и файл не отправлены.";
};
form.oninput = () => select("output").textContent = "";

const works = [
  ["terminal", "Корпус напольного терминала", "Чёрная лицевая панель с окном под экран на оранжевой стойке."],
  ["sections", "Двухрядный секционный корпус", "Открытые отсеки двух размеров в окрашенном металлическом корпусе."],
  ["green", "Уличная стойка с урной", "Двухцветный корпус с наклонной крышкой и приёмным отверстием."],
  ["cabinet", "Корпус фандомата", "Две запираемые двери и вырезы под оборудование."],
  ["locker", "Постамат с экраном", "Ячейки разной высоты и встроенная панель управления."],
  ["blue", "Секционный корпус", "Синие облицовочные панели и открытые монтажные проёмы."],
  ["red", "Модуль с кодовой панелью", "Ряды металлических дверец с бордовым покрытием."],
  ["frame", "Каркас с обшивкой", "Открытая рама с внутренними полками и панелями."],
  ["panels", "Лицевые панели", "Партия гнутых панелей с вырезами до окраски."]
];
for (const [id, title, description] of works) {
  const card = document.createElement("article");
  card.className = "work";
  card.innerHTML = '<a class="studio"><img loading="lazy"></a><div><h3></h3><p></p></div>';
  const image = card.querySelector("img");
  image.src = "assets/works/" + id + ".webp";
  image.alt = title + " — студийная обработка по фотографии";
  card.querySelector(".studio").href = image.src;
  card.querySelector("h3").textContent = title;
  card.querySelector("p").textContent = description;
  select("#gallery").append(card);
}

const film = select(".factory-film");
const track = film.querySelector(".film-track");
const toggle = film.querySelector(".film-toggle");
const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
const duplicate = track.firstElementChild.cloneNode(true);
duplicate.setAttribute("aria-hidden", "true");
duplicate.querySelectorAll("a").forEach(link => link.tabIndex = -1);
function applyMotionPreference() {
  if (motionPreference.matches) duplicate.remove();
  else track.append(duplicate);
  film.classList.toggle("running", !motionPreference.matches);
  toggle.hidden = motionPreference.matches;
}
applyMotionPreference();
motionPreference.addEventListener("change", applyMotionPreference);
toggle.onclick = () => {
  const paused = film.classList.toggle("paused");
  toggle.textContent = paused ? "▶" : "Ⅱ";
  toggle.title = paused ? "Продолжить движение фотографий" : "Приостановить движение фотографий";
  toggle.setAttribute("aria-label", toggle.title);
};
