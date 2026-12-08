import "./index.css";
import { prepareCards } from "./situations.js";
import { cardArt, collectionArt } from "./card-art.js";
import brandLogo from "./story-card/logo.svg";
import yesIcon from "./story-card/yes.svg";
import dependsIcon from "./story-card/depends.svg";
import noIcon from "./story-card/no.svg";

const collectionDefinitions = [
  { title: "Начало работы", description: "Собеседования, тестовые задания, стажировка и испытательный срок.", ids: [41, 6, 42, 25, 43, 7] },
  { title: "Деньги и рабочие границы", description: "Оплата, обязанности, время для отдыха и увольнение.", ids: [10, 9, 4, 33, 17, 16] }
];
const storyIds = [...new Set(collectionDefinitions.flatMap(collection => collection.ids))];
document.getElementById("brand-logo").src = brandLogo;
const apiUrl = `/api/v1/reflection_cards?ids=${storyIds.join(",")}`;
const choices = [
  ["decline", "Нет, неприемлемо", noIcon],
  ["accept", "Да, приемлемо", yesIcon],
  ["depends", "Зависит от условий", dependsIcon]
];
const verdicts = [
  ["normal", "Приемлемо", "green"],
  ["disputed", "Неоднозначно", "yellow"],
  ["abnormal", "Неприемлемо", "pink"]
];

const ui = Object.fromEntries(
  ["status", "retry", "deck", "front", "back", "progress", "progress-bar", "tags", "card-title",
    "back-title", "excerpt", "choices", "previous", "next", "change", "comparison", "resources",
    "site-link", "privacy-note", "advice", "personal-result", "swipe-preview", "summary", "summary-title",
    "result-value", "result-detail", "result-meaning", "share", "restart",
    "collections", "collections-title", "collection-list", "page-title", "all-collections",
    "summary-collections", "restart-summary", "card-art", "result-followup", "subscribe-link", "stories-link",
    "onboarding", "show-onboarding"]
    .map(id => [id, document.getElementById(id)])
);
const temporaryAnswers = new Map();
let cards = [];
let allCards = [];
let collections = [];
let links = {};
let position = 0;

// Keep short Russian words with the following word, including chains like «и не».
function typography(value) {
  return value.replace(/(?<![а-яёa-z0-9_])(в|во|к|ко|с|со|у|о|об|обо|от|ото|до|за|из|изо|на|по|под|подо|над|надо|без|для|при|про|и|а|но|не|ни)[ \t]+(?=\S)/giu, "$1\u00a0");
}

function element(tag, value, className) {
  const node = document.createElement(tag);
  if (value) node.textContent = typography(value);
  if (className) node.className = className;
  return node;
}

function renderArt(container, [rear, front, icon, frontLabel, rearLabel]) {
  const illustration = element("span", "", "art-composition");
  for (const [source, label, side] of [[rear, rearLabel, "rear"], [front, frontLabel, "front"]]) {
    const folder = element("span", "", `art-folder art-folder--${side}`);
    const image = element("img");
    image.src = source;
    image.alt = "";
    image.draggable = false;
    folder.append(image, element("span", label, "art-label"));
    illustration.append(folder);
  }
  const sticker = element("span", "", "art-sticker");
  const mark = element("img");
  mark.src = icon;
  mark.alt = "";
  mark.draggable = false;
  sticker.append(mark);
  illustration.append(sticker);
  container.replaceChildren(illustration);
}

function safeUrl(href) {
  try {
    const url = new URL(href);
    if (url.protocol === "https:" || url.protocol === "http:") return url.href;
  } catch {
    // Invalid links are omitted.
  }
  return null;
}

function addResource(label, href) {
  const url = safeUrl(href);
  if (!url) return;
  const link = element("a", "", "resource");
  link.href = url;
  link.append(element("span", label));
  const arrow = element("span", "", "arrow-icon arrow-icon--external");
  arrow.setAttribute("aria-hidden", "true");
  link.append(arrow);
  ui.resources.append(link);
}

function answerKey(card) {
  return `planerka:work-boundaries:v2:${new URL(card.story_url).origin}:${card.id}`;
}

function answerFor(card) {
  const key = answerKey(card);
  if (temporaryAnswers.has(key)) return temporaryAnswers.get(key);
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function saveAnswer(card, value) {
  const key = answerKey(card);
  temporaryAnswers.set(key, value);
  try {
    localStorage.setItem(key, value);
  } catch {
    ui["privacy-note"].textContent = typography("Браузер ограничил сохранение. Ответ доступен до обновления страницы.");
  }
}

function renderComparison(card, answer) {
  const section = ui.comparison;
  section.replaceChildren();
  ui.advice.replaceChildren();
  const personalLabel = choices.find(([key]) => key === answer)?.[1];
  ui["personal-result"].hidden = !personalLabel;
  ui["personal-result"].textContent = typography(personalLabel ? `Ваш ответ: ${personalLabel.toLowerCase()}` : "");
  if (!personalLabel) {
    section.append(element("p", "Выберите ответ, чтобы увидеть, как читатели сайта оценили эту ситуацию.", "comparison-hint"));
    return;
  }
  if (card.advice) {
    ui.advice.append(
      element("h4", "Совет редакции"),
      element("p", card.advice)
    );
  }
  const { total, percentages } = card.community;
  if (!total) {
    section.append(element("p", "На сайте пока нет голосов по этой ситуации.", "comparison-hint"));
    return;
  }

  section.append(element("p", `Голоса на сайте · ${total}`, "note"));
  const list = element("ul", "", "breakdown");
  for (const [key, label, color] of verdicts) {
    const percent = percentages[key];
    const isPersonal = key === voteForAnswer[answer];
    const row = element("li");
    if (isPersonal) row.classList.add("breakdown-personal");
    const text = element("div", "", "bar-label");
    text.append(element("span", label), element("strong", `${percent}%`));
    const meter = element("div", "", `bar bar--${color}`);
    meter.setAttribute("aria-hidden", "true");
    const fill = element("span");
    fill.style.width = percent === 0 ? "7px" : `${percent}%`;
    meter.append(fill);
    row.append(text, meter);
    list.append(row);
  }
  section.append(list);
}

function renderResources(card) {
  ui.resources.replaceChildren();
  addResource("Читать историю и обсуждение", card.story_url);
  const topicIds = new Set(card.topics.map(topic => topic.id));
  const related = card.article_url ? card : allCards.find(candidate =>
    candidate.article_url && candidate.topics.some(topic => topicIds.has(topic.id)));
  if (related) {
    addResource(related.article_title, related.article_url);
  } else {
    addResource("Все практические рекомендации", links.articles_url);
  }
}

function flipTo(face, animate = true, moveFocus = true) {
  ui.front.hidden = face !== ui.front;
  ui.back.hidden = face !== ui.back;
  if (animate && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    face.animate(
      [{ transform: "rotateY(-86deg)", opacity: 0.3 }, { transform: "rotateY(0)", opacity: 1 }],
      { duration: 300, easing: "ease-out" }
    );
  }
  if (moveFocus) face.querySelector("h2").focus({ preventScroll: true });
}

function updateAnswer(value) {
  const card = cards[position];
  saveAnswer(card, value);
  renderComparison(card, value);
  flipTo(ui.back);
}

function renderCard(moveFocus = false) {
  const card = cards[position];
  const answer = answerFor(card);
  ui["card-title"].textContent = typography(card.title);
  ui["back-title"].textContent = typography(card.title);
  ui.excerpt.textContent = typography(card.excerpt);
  const illustration = cardArt.get(card.id);
  ui["card-art"].hidden = !illustration;
  if (illustration) {
    const image = element("img", "", "question-illustration");
    image.src = illustration;
    image.alt = "";
    image.draggable = false;
    image.decoding = "async";
    ui["card-art"].replaceChildren(image);
  }
  ui.tags.replaceChildren(...card.topics.map(topic => element("span", topic.name, "tag")));
  ui.progress.textContent = typography(`Карточка ${position + 1} из ${cards.length}`);
  ui["progress-bar"].max = cards.length;
  ui["progress-bar"].value = position + 1;
  ui.previous.hidden = position === 0;
  ui.next.textContent = position === cards.length - 1 ? "Посмотреть итог" : "Следующая карточка";
  if (position < cards.length - 1) {
    const arrow = element("span", "", "arrow-icon");
    arrow.setAttribute("aria-hidden", "true");
    ui.next.append(arrow);
  }
  ui.choices.replaceChildren();

  for (const [value, label, iconUrl] of choices) {
    const button = element("button", "", `choice choice--${value}`);
    const icon = element("img");
    icon.src = iconUrl;
    icon.alt = "";
    button.append(icon, element("span", label));
    button.type = "button";
    button.setAttribute("aria-pressed", String(value === answer));
    button.addEventListener("click", () => updateAnswer(value));
    ui.choices.append(button);
  }

  renderComparison(card, answer);
  renderResources(card);
  flipTo(choices.some(([key]) => key === answer) ? ui.back : ui.front, false, moveFocus);
}

const voteForAnswer = { accept: "normal", depends: "disputed", decline: "abnormal" };

function showSummary() {
  const comparable = cards.flatMap(card => {
    const answer = answerFor(card);
    if (!voteForAnswer[answer] || !card.community.total) return [];
    const percentages = card.community.percentages;
    const largestShare = Math.max(...verdicts.map(([key]) => percentages[key]));
    const leaders = verdicts.filter(([key]) => percentages[key] === largestShare);
    if (leaders.length !== 1) return [];
    return [{ card, matches: leaders[0][0] === voteForAnswer[answer] }];
  });

  const matched = comparable.filter(item => item.matches).length;
  const total = comparable.length;
  if (total) {
    const percent = Math.round(matched * 100 / total);
    ui["result-value"].textContent = typography(`${percent}%`);
    ui["result-detail"].textContent = typography("Совпадение с мнением сообщества");
    ui["result-meaning"].textContent = typography(percent >= 75
      ? "Ваши ответы часто совпадали с самым популярным мнением читателей."
      : percent < 40
        ? "Ваши ответы чаще отличались от самого популярного мнения читателей."
        : "В одних ситуациях ваши ответы совпали с самым популярным мнением читателей, в других — разошлись.");
  } else {
    ui["result-value"].textContent = typography("");
    ui["result-detail"].textContent = typography("Пока нет карточек с одним самым частым ответом на сайте.");
    ui["result-meaning"].textContent = typography("");
  }

  const discussionPrompt = "В обсуждении можно сравнить аргументы и понять, где проходят ваши рабочие границы.";
  ui["result-meaning"].textContent = typography([ui["result-meaning"].textContent, discussionPrompt].filter(Boolean).join("\n"));

  const discussion = comparable.find(item => !item.matches)?.card ?? cards[0];
  const url = safeUrl(discussion.comments_url);
  ui.share.hidden = !url;
  if (url) ui.share.href = url;
  ui.deck.hidden = true;
  ui.summary.hidden = false;
  ui["summary-title"].focus();
  ui.summary.scrollIntoView({ block: "nearest" });
}

function openCard(index) {
  position = index;
  ui.collections.hidden = true;
  ui.summary.hidden = true;
  ui.deck.hidden = false;
  renderCard(true);
}

function startCollection(collection) {
  cards = collection.cards;
  ui["page-title"].textContent = typography(collection.title);
  openCard(0);
  if (!onboardingSeen) ui.onboarding.showModal();
}

const onboardingKey = "planerka:swipe-onboarding:v1";
let onboardingSeen = false;
try {
  onboardingSeen = localStorage.getItem(onboardingKey) === "seen";
} catch {
  // The instructions can still be dismissed for the current visit.
}
ui.onboarding.addEventListener("close", () => {
  onboardingSeen = true;
  try {
    localStorage.setItem(onboardingKey, "seen");
  } catch {
    // Keep the dismissed state in memory.
  }
});
ui["show-onboarding"].addEventListener("click", () => ui.onboarding.showModal());

function showCollections(moveFocus = true) {
  ui["page-title"].textContent = typography("Рабочие границы");
  ui.deck.hidden = true;
  ui.summary.hidden = true;
  ui.collections.hidden = false;
  ui["collection-list"].replaceChildren(...collections.map(collection => {
    const button = element("button", "", "collection-tile");
    button.type = "button";
    const answered = collection.cards.filter(card => answerFor(card)).length;
    const count = collection.cards.length;
    const progress = answered ? `Ответы: ${answered} из ${count}`
      : `${count} ${count === 1 ? "карточка" : count < 5 ? "карточки" : "карточек"}`;
    const cover = element("span", "", "card-art card-art--collection");
    cover.setAttribute("aria-hidden", "true");
    renderArt(cover, collection.cover);
    const content = element("span", "", "collection-copy");
    content.append(element("strong", collection.title), element("span", collection.description), element("small", progress));
    button.append(cover, content);
    button.addEventListener("click", () => startCollection(collection));
    return button;
  }));
  if (moveFocus) ui["collections-title"].focus();
}

function restart() {
  if (!window.confirm("Сбросить сохранённые ответы и начать с первой карточки?")) return;
  for (const card of cards) {
    const key = answerKey(card);
    try {
      localStorage.removeItem(key);
      temporaryAnswers.delete(key);
    } catch {
      temporaryAnswers.set(key, null);
    }
  }
  openCard(0);
  ui.onboarding.showModal();
}

async function loadCards() {
  ui.status.textContent = typography("Загружаем ситуации…");
  ui.retry.hidden = true;
  try {
    const response = await fetch(apiUrl, {
      headers: { Accept: "application/json" },
      credentials: "omit"
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const payload = await response.json();
    allCards = prepareCards(payload.cards.filter(card => card.community.total > 0), payload.guides ?? []);
    const byId = new Map(allCards.map(card => [card.id, card]));
    collections = collectionDefinitions.map((collection, index) => ({
      ...collection,
      cover: collectionArt[index],
      cards: collection.ids.map(id => byId.get(id)).filter(Boolean)
    })).filter(collection => collection.cards.length);
    links = payload.site;
    const site = safeUrl(links.stories_url);
    if (site) {
      ui["site-link"].href = site;
      ui["site-link"].hidden = false;
      ui["stories-link"].href = site;
      ui["subscribe-link"].href = new URL("/#subscription_form", site).href;
      ui["result-followup"].hidden = false;
    }
    if (!collections.length) {
      ui.status.textContent = typography("В подборке пока нет опубликованных ситуаций.");
      return;
    }
    ui.status.textContent = typography("");
    showCollections(false);
  } catch {
    ui.deck.hidden = true;
    ui.status.textContent = typography("Не удалось загрузить ситуации. Проверьте, запущена ли «Планёрка».");
    ui.retry.hidden = false;
  }
}

let drag;
const swipeDistance = 70;

ui.front.addEventListener("pointerdown", event => {
  if (!event.isPrimary || event.button !== 0 || event.target.closest("button, a")) return;
  drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
  ui.front.setPointerCapture(event.pointerId);
});

ui.front.addEventListener("pointermove", event => {
  if (drag?.id !== event.pointerId) return;
  const dx = event.clientX - drag.x;
  const dy = event.clientY - drag.y;
  if (Math.abs(dx) <= Math.abs(dy)) return;
  const offset = Math.max(-110, Math.min(110, dx));
  ui.front.style.setProperty("--swipe-offset", `${offset}px`);
  ui.front.style.setProperty("--swipe-tilt", `${offset / 13}deg`);
  ui["swipe-preview"].textContent = typography(Math.abs(dx) > 24 ? (dx > 0 ? "Приемлемо" : "Неприемлемо") : "");
});

function endSwipe(event) {
  if (drag?.id !== event.pointerId) return;
  const dx = event.clientX - drag.x;
  const dy = event.clientY - drag.y;
  drag = undefined;
  ui.front.style.removeProperty("--swipe-offset");
  ui.front.style.removeProperty("--swipe-tilt");
  ui["swipe-preview"].textContent = typography("");
  if (event.type === "pointerup" && Math.abs(dx) >= swipeDistance && Math.abs(dx) > Math.abs(dy) * 1.3) {
    updateAnswer(dx > 0 ? "accept" : "decline");
  }
}

for (const name of ["pointerup", "pointercancel", "lostpointercapture"]) {
  ui.front.addEventListener(name, endSwipe);
}
ui.front.addEventListener("keydown", event => {
  if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  event.preventDefault();
  updateAnswer(event.key === "ArrowRight" ? "accept" : "decline");
});

ui.change.addEventListener("click", () => flipTo(ui.front));
ui.previous.addEventListener("click", () => openCard(position - 1));
ui.next.addEventListener("click", () => position === cards.length - 1 ? showSummary() : openCard(position + 1));
ui["all-collections"].addEventListener("click", () => showCollections());
ui["summary-collections"].addEventListener("click", () => showCollections());
ui.restart.addEventListener("click", restart);
ui["restart-summary"].addEventListener("click", restart);
ui.retry.addEventListener("click", loadCards);
loadCards();
