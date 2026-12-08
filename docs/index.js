/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	// The require scope
/******/ 	var __webpack_require__ = {};
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript && document.currentScript.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/************************************************************************/

;// ./src/situations.js
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
// Editorial situations for the recurring titles in the project's teaching dataset.
var situations = new Map([["После собеседования не назвали срок ответа", ["Собеседования", "После последнего собеседования вам обещали сообщить решение, но срок не назвали. Прошла неделя, ответа всё ещё нет.", null, "Напишите короткое письмо с просьбой уточнить дату решения. Если у вас есть другое предложение со сроком, сообщите об этом и продолжайте поиск, пока нет подтверждения."]], ["Тестовое просят выполнить на реальном клиентском проекте", ["Тестовые задания", "Компания просит выполнить тестовое для действующего клиента и сдать редактируемые исходники. Как будут использовать результат, пока не объяснили.", "testovoe", "Уточните, как будут оценивать и использовать результат. Предложите учебный пример или ограниченный по времени формат, а для работы, которую планируют использовать, обсудите оплату."]], ["Ментор на стажировке всё время занят", ["Начало карьеры", "Вам обещали еженедельные встречи с наставником. Три недели их переносили, а вашу работу уже оценивают по срокам и качеству.", null, "Попросите назначить ближайшую встречу и договоритесь, к кому обращаться за быстрым ревью. Приведите пример задачи, где отсутствие обратной связи мешает сроку."]], ["Тестовое задание на 12 часов без оплаты", ["Тестовые задания", "Перед собеседованием компания просит выполнить тестовое задание на 12 часов. Оплату за это время не предлагают.", "testovoe", "Длинное тестовое занимает время, даже если найма не будет. Спросите, зачем нужен такой объём, и предложите короткий пример или оплачиваемый пробный этап."]], ["HR пропал после трёх этапов собеседования", ["Собеседования", "Вы прошли три этапа собеседования. Рекрутер перестал отвечать, и вы так и не узнали, принято ли решение.", null, "Без срока обратной связи трудно планировать поиск работы. Напишите короткое письмо с просьбой сообщить статус и продолжайте рассматривать другие варианты."]], ["Попросили выйти в выходные без доплаты", ["Рабочее время", "Руководитель просит выйти в выходной. Доплаты за этот день не будет.", "pererabotki", "Выходной легко превращается в обычный рабочий день, если условия не оговорены заранее. Перед согласием уточните, сколько времени займёт задача и чем компенсируют выход."]], ["На испытательном сроке не оформили договор", ["Испытательный срок", "Вы уже начали работать, но на время испытательного срока компания предлагает обойтись без трудового договора.", "ispytatelnyy-srok", "Без письменных условий сложнее сверить, о чём вы договорились. Попросите зафиксировать обязанности, график и оплату до того, как продолжите работу."]], ["Руководитель пишет в Telegram в 23:00", ["Рабочее время", "В 23:00 руководитель пишет вам о рабочей задаче в Telegram. До начала следующего рабочего дня ещё несколько часов.", "pererabotki", "Позднее сообщение может быть удобным для отправителя, но создавать ожидание, что вы всё время на связи. Уточните, какие сообщения действительно срочные и когда от вас ждут ответа."]], ["Часть зарплаты платят в конверте", ["Оплата труда", "Компания предлагает платить часть оговорённой зарплаты официально, а остальное выдавать наличными без оформления.", "zarplata-v-konverte", "Если часть зарплаты выдают без оформления, сложнее подтвердить, какую сумму вам обещали и сколько ещё должны. До согласия попросите указать всю сумму и даты выплат в письменных условиях."]], ["Стажировку назвали волонтёрской и не платят", ["Начало карьеры", "На стажировке вы выполняете рабочие задачи команды. Компания называет стажировку волонтёрской и не платит за неё.", null, "Слово «волонтёрство» само по себе ничего не говорит о пользе стажировки для вас. Уточните, чему вы научитесь, кто будет наставником и сколько времени займут задачи. Если от вас ждут регулярной работы, обсудите оплачиваемый формат."]], ["Обязанности мидла за зарплату джуна", ["Оплата труда", "Вы устроились на позицию джуна, но вам дают задачи уровня мидла. Оплата остаётся прежней.", null, "Более сложные задачи могут помочь вырасти, но стоит заранее договориться, как это отразится на роли. Соберите примеры новой ответственности и обсудите с руководителем дату пересмотра уровня и оплаты."]], ["Уволили одним днём по соглашению сторон", ["Увольнение", "Работодатель предлагает подписать соглашение об увольнении и завершить работу в тот же день.", "uvolnenie", "Когда решение предлагают принять в тот же день, легко пропустить важные условия. Возьмите паузу, попросите копию предложения и уточните дату окончания работы, выплаты и порядок передачи дел."]], ["Не дают отпуск в первый год работы", ["Рабочее время", "Вы просите отпуск, но руководитель говорит, что в первый год работы его взять нельзя.", null, "Общий ответ про «первый год» не даёт понять, когда можно отдохнуть. Попросите пояснить причину отказа, предложить другие даты и подтвердить договорённость письменно."]]]);
function prepareCards(records, guides) {
  var usedTitles = new Set();
  var guidesBySlug = new Map(guides.map(function (guide) {
    return [guide.slug, guide];
  }));
  return records.flatMap(function (card) {
    var editorial = situations.get(card.title);
    if (!editorial) return [card];
    if (usedTitles.has(card.title)) return [];
    usedTitles.add(card.title);
    var _editorial = _slicedToArray(editorial, 4),
      theme = _editorial[0],
      excerpt = _editorial[1],
      articleSlug = _editorial[2],
      advice = _editorial[3];
    var related = guidesBySlug.get(articleSlug);
    return [_objectSpread(_objectSpread({}, card), {}, {
      excerpt: excerpt,
      advice: advice,
      topics: [{
        id: "editorial:".concat(theme),
        name: theme
      }],
      article_url: related === null || related === void 0 ? void 0 : related.url,
      article_title: related === null || related === void 0 ? void 0 : related.title
    })];
  });
}
;// ./src/illustrations/folder_large_yellow.svg
const folder_large_yellow_namespaceObject = __webpack_require__.p + "images/ad70157f8598c2862e2d.svg";
;// ./src/illustrations/folder_large_green.svg
const folder_large_green_namespaceObject = __webpack_require__.p + "images/363b3e8d3a02869dbce7.svg";
;// ./src/illustrations/folder_large_pink.svg
const folder_large_pink_namespaceObject = __webpack_require__.p + "images/b699451d66fd0081ee8f.svg";
;// ./src/illustrations/tag_clock.svg
const tag_clock_namespaceObject = __webpack_require__.p + "images/478c03ea7976cfb2767c.svg";
;// ./src/illustrations/filter_stage.svg
const filter_stage_namespaceObject = __webpack_require__.p + "images/da8b583c0ec024e48834.svg";
;// ./src/illustrations/stories/story-41.jpg
const story_41_namespaceObject = __webpack_require__.p + "images/85b5ed2d637c925bee5d.jpg";
;// ./src/illustrations/stories/story-6.jpg
const story_6_namespaceObject = __webpack_require__.p + "images/6d4fcf12e586ca120fd6.jpg";
;// ./src/illustrations/stories/story-42.jpg
const story_42_namespaceObject = __webpack_require__.p + "images/53162e1529507dc11d05.jpg";
;// ./src/illustrations/stories/story-25.jpg
const story_25_namespaceObject = __webpack_require__.p + "images/0e9fab933ef26526986a.jpg";
;// ./src/illustrations/stories/story-43.jpg
const story_43_namespaceObject = __webpack_require__.p + "images/6d7120cff8fe35635eca.jpg";
;// ./src/illustrations/stories/story-7.jpg
const story_7_namespaceObject = __webpack_require__.p + "images/b060fe3f505da4ff0d94.jpg";
;// ./src/illustrations/stories/story-10.jpg
const story_10_namespaceObject = __webpack_require__.p + "images/827525ab3ff6616ee246.jpg";
;// ./src/illustrations/stories/story-9.jpg
const story_9_namespaceObject = __webpack_require__.p + "images/6b7d1ab1d035e8f2eea5.jpg";
;// ./src/illustrations/stories/story-4.jpg
const story_4_namespaceObject = __webpack_require__.p + "images/a02cd4c67c0a4ac03f95.jpg";
;// ./src/illustrations/stories/story-33.jpg
const story_33_namespaceObject = __webpack_require__.p + "images/3b12e8f8607acca21423.jpg";
;// ./src/illustrations/stories/story-17.jpg
const story_17_namespaceObject = __webpack_require__.p + "images/da0dc0f14e93beaa9e96.jpg";
;// ./src/illustrations/stories/story-16.jpg
const story_16_namespaceObject = __webpack_require__.p + "images/96607c1f533d7a65725f.jpg";
;// ./src/card-art.js

















var cardArt = new Map([[41, story_41_namespaceObject], [6, story_6_namespaceObject], [42, story_42_namespaceObject], [25, story_25_namespaceObject], [43, story_43_namespaceObject], [7, story_7_namespaceObject], [10, story_10_namespaceObject], [9, story_9_namespaceObject], [4, story_4_namespaceObject], [33, story_33_namespaceObject], [17, story_17_namespaceObject], [16, story_16_namespaceObject]]);
var collectionArt = [[folder_large_pink_namespaceObject, folder_large_yellow_namespaceObject, filter_stage_namespaceObject, "Первый опыт", "Поиск работы"], [folder_large_pink_namespaceObject, folder_large_green_namespaceObject, tag_clock_namespaceObject, "Рабочие будни", "Оплата и отдых"]];
;// ./src/story-card/logo.svg
const logo_namespaceObject = __webpack_require__.p + "images/1c0963c442f08f9d5db4.svg";
;// ./src/story-card/yes.svg
const yes_namespaceObject = __webpack_require__.p + "images/c88a4964e0eab6368732.svg";
;// ./src/story-card/depends.svg
const depends_namespaceObject = __webpack_require__.p + "images/86ef3d82a315a9455d14.svg";
;// ./src/story-card/no.svg
const no_namespaceObject = __webpack_require__.p + "images/1323806ae7511d94c860.svg";
;// ./src/index.js
function src_typeof(o) { "@babel/helpers - typeof"; return src_typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, src_typeof(o); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function src_ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function src_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? src_ownKeys(Object(t), !0).forEach(function (r) { src_defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : src_ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function src_defineProperty(e, r, t) { return (r = src_toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function src_toPropertyKey(t) { var i = src_toPrimitive(t, "string"); return "symbol" == src_typeof(i) ? i : i + ""; }
function src_toPrimitive(t, r) { if ("object" != src_typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != src_typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = src_unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function src_slicedToArray(r, e) { return src_arrayWithHoles(r) || src_iterableToArrayLimit(r, e) || src_unsupportedIterableToArray(r, e) || src_nonIterableRest(); }
function src_nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function src_iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function src_arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || src_unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function src_unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return src_arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? src_arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return src_arrayLikeToArray(r); }
function src_arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }







var collectionDefinitions = [{
  title: "Начало работы",
  description: "Собеседования, тестовые задания, стажировка и испытательный срок.",
  ids: [41, 6, 42, 25, 43, 7]
}, {
  title: "Деньги и рабочие границы",
  description: "Оплата, обязанности, время для отдыха и увольнение.",
  ids: [10, 9, 4, 33, 17, 16]
}];
var storyIds = _toConsumableArray(new Set(collectionDefinitions.flatMap(function (collection) {
  return collection.ids;
})));
document.getElementById("brand-logo").src = logo_namespaceObject;
var apiUrl = "/api/v1/reflection_cards?ids=".concat(storyIds.join(","));
var choices = [["decline", "Нет, неприемлемо", no_namespaceObject], ["accept", "Да, приемлемо", yes_namespaceObject], ["depends", "Зависит от условий", depends_namespaceObject]];
var verdicts = [["normal", "Приемлемо", "green"], ["disputed", "Неоднозначно", "yellow"], ["abnormal", "Неприемлемо", "pink"]];
var ui = Object.fromEntries(["status", "retry", "deck", "front", "back", "progress", "progress-bar", "tags", "card-title", "back-title", "excerpt", "choices", "previous", "next", "change", "comparison", "resources", "site-link", "privacy-note", "advice", "personal-result", "swipe-preview", "summary", "summary-title", "result-value", "result-detail", "result-meaning", "share", "restart", "collections", "collections-title", "collection-list", "page-title", "all-collections", "summary-collections", "restart-summary", "card-art", "result-followup", "subscribe-link", "stories-link", "onboarding", "show-onboarding"].map(function (id) {
  return [id, document.getElementById(id)];
}));
var temporaryAnswers = new Map();
var cards = [];
var allCards = [];
var collections = [];
var links = {};
var position = 0;
function src_element(tag, value, className) {
  var node = document.createElement(tag);
  if (value) node.textContent = value;
  if (className) node.className = className;
  return node;
}
function renderArt(container, _ref) {
  var _ref2 = src_slicedToArray(_ref, 5),
    rear = _ref2[0],
    front = _ref2[1],
    icon = _ref2[2],
    frontLabel = _ref2[3],
    rearLabel = _ref2[4];
  var illustration = src_element("span", "", "art-composition");
  for (var _i = 0, _arr = [[rear, rearLabel, "rear"], [front, frontLabel, "front"]]; _i < _arr.length; _i++) {
    var _arr$_i = src_slicedToArray(_arr[_i], 3),
      source = _arr$_i[0],
      label = _arr$_i[1],
      side = _arr$_i[2];
    var folder = src_element("span", "", "art-folder art-folder--".concat(side));
    var image = src_element("img");
    image.src = source;
    image.alt = "";
    image.draggable = false;
    folder.append(image, src_element("span", label, "art-label"));
    illustration.append(folder);
  }
  var sticker = src_element("span", "", "art-sticker");
  var mark = src_element("img");
  mark.src = icon;
  mark.alt = "";
  mark.draggable = false;
  sticker.append(mark);
  illustration.append(sticker);
  container.replaceChildren(illustration);
}
function safeUrl(href) {
  try {
    var url = new URL(href);
    if (url.protocol === "https:" || url.protocol === "http:") return url.href;
  } catch (_unused) {
    // Invalid links are omitted.
  }
  return null;
}
function addResource(label, href) {
  var url = safeUrl(href);
  if (!url) return;
  var link = src_element("a", "", "resource");
  link.href = url;
  link.append(src_element("span", label));
  var arrow = src_element("span", "↗");
  arrow.setAttribute("aria-hidden", "true");
  link.append(arrow);
  ui.resources.append(link);
}
function answerKey(card) {
  return "planerka:work-boundaries:v2:".concat(new URL(card.story_url).origin, ":").concat(card.id);
}
function answerFor(card) {
  var key = answerKey(card);
  if (temporaryAnswers.has(key)) return temporaryAnswers.get(key);
  try {
    return localStorage.getItem(key);
  } catch (_unused2) {
    return null;
  }
}
function saveAnswer(card, value) {
  var key = answerKey(card);
  temporaryAnswers.set(key, value);
  try {
    localStorage.setItem(key, value);
  } catch (_unused3) {
    ui["privacy-note"].textContent = "Браузер ограничил сохранение. Ответ доступен до обновления страницы.";
  }
}
function renderComparison(card, answer) {
  var _choices$find;
  var section = ui.comparison;
  section.replaceChildren();
  ui.advice.replaceChildren();
  var personalLabel = (_choices$find = choices.find(function (_ref3) {
    var _ref4 = src_slicedToArray(_ref3, 1),
      key = _ref4[0];
    return key === answer;
  })) === null || _choices$find === void 0 ? void 0 : _choices$find[1];
  ui["personal-result"].hidden = !personalLabel;
  ui["personal-result"].textContent = personalLabel ? "\u0412\u0430\u0448 \u043E\u0442\u0432\u0435\u0442: ".concat(personalLabel.toLowerCase()) : "";
  if (!personalLabel) {
    section.append(src_element("p", "Выберите ответ, чтобы увидеть, как читатели сайта оценили эту ситуацию.", "comparison-hint"));
    return;
  }
  if (card.advice) {
    ui.advice.append(src_element("h4", "Совет редакции"), src_element("p", card.advice));
  }
  var _card$community = card.community,
    total = _card$community.total,
    percentages = _card$community.percentages;
  if (!total) {
    section.append(src_element("p", "На сайте пока нет голосов по этой ситуации.", "comparison-hint"));
    return;
  }
  section.append(src_element("p", "\u0413\u043E\u043B\u043E\u0441\u0430 \u043D\u0430 \u0441\u0430\u0439\u0442\u0435 \xB7 ".concat(total), "note"));
  var list = src_element("ul", "", "breakdown");
  var _iterator = _createForOfIteratorHelper(verdicts),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var _step$value = src_slicedToArray(_step.value, 3),
        key = _step$value[0],
        label = _step$value[1],
        color = _step$value[2];
      var percent = percentages[key];
      var isPersonal = key === voteForAnswer[answer];
      var row = src_element("li");
      if (isPersonal) row.classList.add("breakdown-personal");
      var text = src_element("div", "", "bar-label");
      text.append(src_element("span", label), src_element("strong", "".concat(percent, "%")));
      var meter = src_element("div", "", "bar bar--".concat(color));
      meter.setAttribute("aria-hidden", "true");
      var fill = src_element("span");
      fill.style.width = percent === 0 ? "7px" : "".concat(percent, "%");
      meter.append(fill);
      row.append(text, meter);
      list.append(row);
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  section.append(list);
}
function renderResources(card) {
  ui.resources.replaceChildren();
  addResource("Читать историю и обсуждение", card.story_url);
  var topicIds = new Set(card.topics.map(function (topic) {
    return topic.id;
  }));
  var related = card.article_url ? card : allCards.find(function (candidate) {
    return candidate.article_url && candidate.topics.some(function (topic) {
      return topicIds.has(topic.id);
    });
  });
  if (related) {
    addResource(related.article_title, related.article_url);
  } else {
    addResource("Все практические рекомендации", links.articles_url);
  }
}
function flipTo(face) {
  var animate = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : true;
  var moveFocus = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : true;
  ui.front.hidden = face !== ui.front;
  ui.back.hidden = face !== ui.back;
  if (animate && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    face.animate([{
      transform: "rotateY(-86deg)",
      opacity: 0.3
    }, {
      transform: "rotateY(0)",
      opacity: 1
    }], {
      duration: 300,
      easing: "ease-out"
    });
  }
  if (moveFocus) face.querySelector("h2").focus({
    preventScroll: true
  });
}
function updateAnswer(value) {
  var card = cards[position];
  saveAnswer(card, value);
  renderComparison(card, value);
  flipTo(ui.back);
}
function renderCard() {
  var _ui$tags;
  var moveFocus = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
  var card = cards[position];
  var answer = answerFor(card);
  ui["card-title"].textContent = card.title;
  ui["back-title"].textContent = card.title;
  ui.excerpt.textContent = card.excerpt;
  var illustration = cardArt.get(card.id);
  ui["card-art"].hidden = !illustration;
  if (illustration) {
    var image = src_element("img", "", "question-illustration");
    image.src = illustration;
    image.alt = "";
    image.draggable = false;
    image.decoding = "async";
    ui["card-art"].replaceChildren(image);
  }
  (_ui$tags = ui.tags).replaceChildren.apply(_ui$tags, _toConsumableArray(card.topics.map(function (topic) {
    return src_element("span", topic.name, "tag");
  })));
  ui.progress.textContent = "\u041A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 ".concat(position + 1, " \u0438\u0437 ").concat(cards.length);
  ui["progress-bar"].max = cards.length;
  ui["progress-bar"].value = position + 1;
  ui.previous.hidden = position === 0;
  ui.next.textContent = position === cards.length - 1 ? "Посмотреть итог" : "Следующая карточка →";
  ui.choices.replaceChildren();
  var _iterator2 = _createForOfIteratorHelper(choices),
    _step2;
  try {
    var _loop = function _loop() {
      var _step2$value = src_slicedToArray(_step2.value, 3),
        value = _step2$value[0],
        label = _step2$value[1],
        iconUrl = _step2$value[2];
      var button = src_element("button", "", "choice choice--".concat(value));
      var icon = src_element("img");
      icon.src = iconUrl;
      icon.alt = "";
      button.append(icon, src_element("span", label));
      button.type = "button";
      button.setAttribute("aria-pressed", String(value === answer));
      button.addEventListener("click", function () {
        return updateAnswer(value);
      });
      ui.choices.append(button);
    };
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
      _loop();
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  renderComparison(card, answer);
  renderResources(card);
  flipTo(choices.some(function (_ref5) {
    var _ref6 = src_slicedToArray(_ref5, 1),
      key = _ref6[0];
    return key === answer;
  }) ? ui.back : ui.front, false, moveFocus);
}
var voteForAnswer = {
  accept: "normal",
  depends: "disputed",
  decline: "abnormal"
};
function showSummary() {
  var _comparable$find$card, _comparable$find;
  var comparable = cards.flatMap(function (card) {
    var answer = answerFor(card);
    if (!voteForAnswer[answer] || !card.community.total) return [];
    var percentages = card.community.percentages;
    var largestShare = Math.max.apply(Math, _toConsumableArray(verdicts.map(function (_ref7) {
      var _ref8 = src_slicedToArray(_ref7, 1),
        key = _ref8[0];
      return percentages[key];
    })));
    var leaders = verdicts.filter(function (_ref9) {
      var _ref0 = src_slicedToArray(_ref9, 1),
        key = _ref0[0];
      return percentages[key] === largestShare;
    });
    if (leaders.length !== 1) return [];
    return [{
      card: card,
      matches: leaders[0][0] === voteForAnswer[answer]
    }];
  });
  var matched = comparable.filter(function (item) {
    return item.matches;
  }).length;
  var total = comparable.length;
  if (total) {
    var percent = Math.round(matched * 100 / total);
    ui["result-value"].textContent = "".concat(percent, "%");
    ui["result-detail"].textContent = "Совпадение с мнением сообщества";
    ui["result-meaning"].textContent = percent >= 75 ? "Ваши ответы часто совпадали с самым популярным мнением читателей." : percent < 40 ? "Ваши ответы чаще отличались от самого популярного мнения читателей." : "В одних ситуациях ваши ответы совпали с самым популярным мнением читателей, в других — разошлись.";
  } else {
    ui["result-value"].textContent = "";
    ui["result-detail"].textContent = "Пока нет карточек с одним самым частым ответом на сайте.";
    ui["result-meaning"].textContent = "";
  }
  var discussionPrompt = "В обсуждении можно сравнить аргументы и понять, где проходят ваши рабочие границы.";
  ui["result-meaning"].textContent = [ui["result-meaning"].textContent, discussionPrompt].filter(Boolean).join("\n");
  var discussion = (_comparable$find$card = (_comparable$find = comparable.find(function (item) {
    return !item.matches;
  })) === null || _comparable$find === void 0 ? void 0 : _comparable$find.card) !== null && _comparable$find$card !== void 0 ? _comparable$find$card : cards[0];
  var url = safeUrl(discussion.comments_url);
  ui.share.hidden = !url;
  if (url) ui.share.href = url;
  ui.deck.hidden = true;
  ui.summary.hidden = false;
  ui["summary-title"].focus();
  ui.summary.scrollIntoView({
    block: "nearest"
  });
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
  ui["page-title"].textContent = collection.title;
  openCard(0);
  if (!onboardingSeen) ui.onboarding.showModal();
}
var onboardingKey = "planerka:swipe-onboarding:v1";
var onboardingSeen = false;
try {
  onboardingSeen = localStorage.getItem(onboardingKey) === "seen";
} catch (_unused4) {
  // The instructions can still be dismissed for the current visit.
}
ui.onboarding.addEventListener("close", function () {
  onboardingSeen = true;
  try {
    localStorage.setItem(onboardingKey, "seen");
  } catch (_unused5) {
    // Keep the dismissed state in memory.
  }
});
ui["show-onboarding"].addEventListener("click", function () {
  return ui.onboarding.showModal();
});
function showCollections() {
  var _ui$collectionList;
  var moveFocus = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : true;
  ui["page-title"].textContent = "Рабочие границы";
  ui.deck.hidden = true;
  ui.summary.hidden = true;
  ui.collections.hidden = false;
  (_ui$collectionList = ui["collection-list"]).replaceChildren.apply(_ui$collectionList, _toConsumableArray(collections.map(function (collection) {
    var button = src_element("button", "", "collection-tile");
    button.type = "button";
    var answered = collection.cards.filter(function (card) {
      return answerFor(card);
    }).length;
    var count = collection.cards.length;
    var progress = answered ? "\u041E\u0442\u0432\u0435\u0442\u044B: ".concat(answered, " \u0438\u0437 ").concat(count) : "".concat(count, " ").concat(count === 1 ? "карточка" : count < 5 ? "карточки" : "карточек");
    var cover = src_element("span", "", "card-art card-art--collection");
    cover.setAttribute("aria-hidden", "true");
    renderArt(cover, collection.cover);
    var content = src_element("span", "", "collection-copy");
    content.append(src_element("strong", collection.title), src_element("span", collection.description), src_element("small", progress));
    button.append(cover, content);
    button.addEventListener("click", function () {
      return startCollection(collection);
    });
    return button;
  })));
  if (moveFocus) ui["collections-title"].focus();
}
function restart() {
  if (!window.confirm("Сбросить сохранённые ответы и начать с первой карточки?")) return;
  var _iterator3 = _createForOfIteratorHelper(cards),
    _step3;
  try {
    for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
      var card = _step3.value;
      var key = answerKey(card);
      try {
        localStorage.removeItem(key);
        temporaryAnswers["delete"](key);
      } catch (_unused6) {
        temporaryAnswers.set(key, null);
      }
    }
  } catch (err) {
    _iterator3.e(err);
  } finally {
    _iterator3.f();
  }
  openCard(0);
  ui.onboarding.showModal();
}
function loadCards() {
  return _loadCards.apply(this, arguments);
}
function _loadCards() {
  _loadCards = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
    var _payload$guides, response, payload, byId, site, _t;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.p = _context.n) {
        case 0:
          ui.status.textContent = "Загружаем ситуации…";
          ui.retry.hidden = true;
          _context.p = 1;
          _context.n = 2;
          return fetch(apiUrl, {
            headers: {
              Accept: "application/json"
            },
            credentials: "omit"
          });
        case 2:
          response = _context.v;
          if (response.ok) {
            _context.n = 3;
            break;
          }
          throw new Error("HTTP ".concat(response.status));
        case 3:
          _context.n = 4;
          return response.json();
        case 4:
          payload = _context.v;
          allCards = prepareCards(payload.cards, (_payload$guides = payload.guides) !== null && _payload$guides !== void 0 ? _payload$guides : []);
          byId = new Map(allCards.map(function (card) {
            return [card.id, card];
          }));
          collections = collectionDefinitions.map(function (collection, index) {
            return src_objectSpread(src_objectSpread({}, collection), {}, {
              cover: collectionArt[index],
              cards: collection.ids.map(function (id) {
                return byId.get(id);
              }).filter(Boolean)
            });
          }).filter(function (collection) {
            return collection.cards.length;
          });
          links = payload.site;
          site = safeUrl(links.stories_url);
          if (site) {
            ui["site-link"].href = site;
            ui["site-link"].hidden = false;
            ui["stories-link"].href = site;
            ui["subscribe-link"].href = new URL("/#subscription_form", site).href;
            ui["result-followup"].hidden = false;
          }
          if (collections.length) {
            _context.n = 5;
            break;
          }
          ui.status.textContent = "В подборке пока нет опубликованных ситуаций.";
          return _context.a(2);
        case 5:
          ui.status.textContent = "";
          showCollections(false);
          _context.n = 7;
          break;
        case 6:
          _context.p = 6;
          _t = _context.v;
          ui.deck.hidden = true;
          ui.status.textContent = "Не удалось загрузить ситуации. Проверьте, запущена ли «Планёрка».";
          ui.retry.hidden = false;
        case 7:
          return _context.a(2);
      }
    }, _callee, null, [[1, 6]]);
  }));
  return _loadCards.apply(this, arguments);
}
var drag;
var swipeDistance = 70;
ui.front.addEventListener("pointerdown", function (event) {
  if (!event.isPrimary || event.button !== 0 || event.target.closest("button, a")) return;
  drag = {
    id: event.pointerId,
    x: event.clientX,
    y: event.clientY
  };
  ui.front.setPointerCapture(event.pointerId);
});
ui.front.addEventListener("pointermove", function (event) {
  var _drag;
  if (((_drag = drag) === null || _drag === void 0 ? void 0 : _drag.id) !== event.pointerId) return;
  var dx = event.clientX - drag.x;
  var dy = event.clientY - drag.y;
  if (Math.abs(dx) <= Math.abs(dy)) return;
  var offset = Math.max(-110, Math.min(110, dx));
  ui.front.style.setProperty("--swipe-offset", "".concat(offset, "px"));
  ui.front.style.setProperty("--swipe-tilt", "".concat(offset / 13, "deg"));
  ui["swipe-preview"].textContent = Math.abs(dx) > 24 ? dx > 0 ? "Приемлемо" : "Неприемлемо" : "";
});
function endSwipe(event) {
  var _drag2;
  if (((_drag2 = drag) === null || _drag2 === void 0 ? void 0 : _drag2.id) !== event.pointerId) return;
  var dx = event.clientX - drag.x;
  var dy = event.clientY - drag.y;
  drag = undefined;
  ui.front.style.removeProperty("--swipe-offset");
  ui.front.style.removeProperty("--swipe-tilt");
  ui["swipe-preview"].textContent = "";
  if (event.type === "pointerup" && Math.abs(dx) >= swipeDistance && Math.abs(dx) > Math.abs(dy) * 1.3) {
    updateAnswer(dx > 0 ? "accept" : "decline");
  }
}
for (var _i2 = 0, _arr2 = ["pointerup", "pointercancel", "lostpointercapture"]; _i2 < _arr2.length; _i2++) {
  var src_name = _arr2[_i2];
  ui.front.addEventListener(src_name, endSwipe);
}
ui.front.addEventListener("keydown", function (event) {
  if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  event.preventDefault();
  updateAnswer(event.key === "ArrowRight" ? "accept" : "decline");
});
ui.change.addEventListener("click", function () {
  return flipTo(ui.front);
});
ui.previous.addEventListener("click", function () {
  return openCard(position - 1);
});
ui.next.addEventListener("click", function () {
  return position === cards.length - 1 ? showSummary() : openCard(position + 1);
});
ui["all-collections"].addEventListener("click", function () {
  return showCollections();
});
ui["summary-collections"].addEventListener("click", function () {
  return showCollections();
});
ui.restart.addEventListener("click", restart);
ui["restart-summary"].addEventListener("click", restart);
ui.retry.addEventListener("click", loadCards);
loadCards();
/******/ })()
;