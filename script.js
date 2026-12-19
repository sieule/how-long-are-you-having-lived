/* =========================================================
 * how-long-are-you-having-lived - i18n (vi/en/ja)
 * Từ điển mặc định được nhúng trực tiếp (không cần lang.json)
 * ========================================================= */

/* ---------- TỪ ĐIỂN MẶC ĐỊNH (thay cho lang.json) ---------- */
const DEFAULT_TRANSLATIONS = {
  vi: {
    page_title: "Bạn đã sống bao lâu rồi",
    heading: "Tính tổng thời gian bạn đã và đang sống",
    lang_label: "Ngôn ngữ",
    button_home: "Về trang chủ",
    label_dob_date: "Nhập ngày sinh của bạn:",
    label_dob_time: "Nhập giờ sinh (không bắt buộc):",
    button_calculate: "Tính",
    alert_invalid_date: "Vui lòng chọn ngày hợp lệ!",
    alert_future_date: "Ngày sinh không thể là ngày trong tương lai!",
    age_format: {
      prefix: "Tuổi của bạn là: ",
      separator: ", ",
      no_space_between: false,
      units: {
        year:   ["năm",   "năm"],
        month:  ["tháng", "tháng"],
        day:    ["ngày",  "ngày"],
        hour:   ["giờ",   "giờ"],
        minute: ["phút",  "phút"],
        second: ["giây",  "giây"]
      }
    },
    stats: {
      year:   "Tính bằng năm: {n}",
      month:  "Tính bằng tháng: {n}",
      day:    "Tính bằng ngày: {n}",
      hour:   "Tính bằng giờ: {n}",
      minute: "Tính bằng phút: {n}",
      second: "Tính bằng giây: {n}"
    }
  },
  en: {
    page_title: "How Long Have You Lived",
    heading: "Total Time You Have Lived",
    lang_label: "Language",
    button_home: "Back to Home",
    label_dob_date: "Enter your date of birth:",
    label_dob_time: "Enter your time of birth (optional):",
    button_calculate: "Calculate",
    alert_invalid_date: "Please select a valid date!",
    alert_future_date: "The date of birth cannot be in the future!",
    age_format: {
      prefix: "Your age is: ",
      separator: ", ",
      no_space_between: false,
      units: {
        year:   ["year",   "years"],
        month:  ["month",  "months"],
        day:    ["day",    "days"],
        hour:   ["hour",   "hours"],
        minute: ["minute", "minutes"],
        second: ["second", "seconds"]
      }
    },
    stats: {
      year:   "In years: {n}",
      month:  "In months: {n}",
      day:    "In days: {n}",
      hour:   "In hours: {n}",
      minute: "In minutes: {n}",
      second: "In seconds: {n}"
    }
  },
  ja: {
    page_title: "あなたの生存時間",
    heading: "生まれてからの総時間を計算",
    lang_label: "言語",
    button_home: "ホームに戻る",
    label_dob_date: "生年月日を入力:",
    label_dob_time: "出生時刻を入力（任意）:",
    button_calculate: "計算",
    alert_invalid_date: "有効な日付を選択してください！",
    alert_future_date: "生年月日は未来の日付にできません！",
    age_format: {
      prefix: "年齢: ",
      separator: "",
      no_space_between: true,
      units: {
        year:   ["年",     "年"],
        month:  ["ヶ月",   "ヶ月"],
        day:    ["日",     "日"],
        hour:   ["時間",   "時間"],
        minute: ["分",     "分"],
        second: ["秒",     "秒"]
      }
    },
    stats: {
      year:   "年換算: {n}",
      month:  "月換算: {n}",
      day:    "日換算: {n}",
      hour:   "時間換算: {n}",
      minute: "分換算: {n}",
      second: "秒換算: {n}"
    }
  }
};

/* ---------- STATE ---------- */
let translations = {};
let currentLang = localStorage.getItem('lang') || 'vi';

let intervalId = null;
let currentDob = null;   // Lưu Date sinh để re-render khi đổi ngôn ngữ

/* ====================== i18n ====================== */

/* Hỗ trợ key phẳng ("heading") và key lồng nhau ("stats.year") */
function t(key, params = {}) {
    if (!translations[currentLang]) return key;
    const parts = key.split('.');
    let val = translations[currentLang];
    for (const p of parts) {
        if (val == null) return key;
        val = val[p];
    }
    if (val == null || typeof val !== 'string') return key;
    return val.replace(/\{(\w+)\}/g, (_, k) => (params[k] != null ? params[k] : `{${k}}`));
}

function loadLang() {
    translations = JSON.parse(JSON.stringify(DEFAULT_TRANSLATIONS));
    if (!translations[currentLang]) currentLang = 'vi';
}

function applyLanguage(lang) {
    if (!translations[lang]) lang = 'vi';
    currentLang = lang;
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;

    document.title = t('page_title');

    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });

    const sel = document.getElementById('langSelect');
    if (sel) sel.value = lang;

    // Nếu đang chạy interval → render lại ngay với ngôn ngữ mới
    if (currentDob && intervalId) {
        const now = new Date();
        if (currentDob <= now) renderTick(currentDob, now);
    }
}

/* ====================== SINH CÂU TUỔI ====================== */

/* Xây câu "Tuổi của bạn là: 25 năm, 3 tháng, ..." theo đúng ngữ pháp
 * từng ngôn ngữ (plural tiếng Anh, no-space tiếng Nhật). */
function buildAgeSentence(y, mo, d, h, mi, s) {
    const fmt = translations[currentLang].age_format;
    const sp = fmt.no_space_between ? '' : ' ';
    const pairs = [
        [y,  'year'],
        [mo, 'month'],
        [d,  'day'],
        [h,  'hour'],
        [mi, 'minute'],
        [s,  'second']
    ];
    const items = pairs.map(([n, key]) => {
        const [sing, plur] = fmt.units[key];
        return `${n}${sp}${n === 1 ? sing : plur}`;
    });
    return fmt.prefix + items.join(fmt.separator);
}

/* ====================== RENDER TICK ====================== */

function renderTick(dobDate, now) {
    let years   = now.getFullYear() - dobDate.getFullYear();
    let months  = now.getMonth()    - dobDate.getMonth();
    let days    = now.getDate()     - dobDate.getDate();
    let hours   = now.getHours()    - dobDate.getHours();
    let minutes = now.getMinutes()  - dobDate.getMinutes();
    let seconds = now.getSeconds()  - dobDate.getSeconds();

    if (seconds < 0) { seconds += 60; minutes--; }
    if (minutes < 0) { minutes += 60; hours--; }
    if (hours   < 0) { hours   += 24; days--; }
    if (days    < 0) {
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += prevMonth.getDate();
        months--;
    }
    if (months  < 0) { months += 12; years--; }

    const totalYears   = years;
    const totalMonths  = years * 12 + months;
    const totalDays    = Math.floor((now - dobDate) / 86400000);
    const totalHours   = Math.floor((now - dobDate) / 3600000);
    const totalMinutes = Math.floor((now - dobDate) / 60000);
    const totalSeconds = Math.floor((now - dobDate) / 1000);

    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = `
        <div class="output age-summary">${buildAgeSentence(years, months, days, hours, minutes, seconds)}</div>
        <div class="stats">
            <div class="output stat">${t('stats.year',   { n: totalYears })}</div>
            <div class="output stat">${t('stats.month',  { n: totalMonths })}</div>
            <div class="output stat">${t('stats.day',    { n: totalDays })}</div>
            <div class="output stat">${t('stats.hour',   { n: totalHours })}</div>
            <div class="output stat">${t('stats.minute', { n: totalMinutes })}</div>
            <div class="output stat">${t('stats.second', { n: totalSeconds })}</div>
        </div>
    `;
}

/* ====================== TÍNH TUỔI ====================== */

function calculateAge() {
    const dobDateInput = document.getElementById('dob-date').value;
    const dobTimeInput = document.getElementById('dob-time').value;

    if (!dobDateInput) {
        alert(t('alert_invalid_date'));
        return;
    }

    const dobDate = new Date(dobDateInput);
    if (dobTimeInput) {
        const [h, m] = dobTimeInput.split(':').map(Number);
        dobDate.setHours(h || 0, m || 0, 0, 0);
    }

    const now = new Date();
    if (dobDate > now) {
        alert(t('alert_future_date'));
        return;
    }

    if (intervalId) clearInterval(intervalId);
    currentDob = dobDate;

    const tick = () => renderTick(dobDate, new Date());
    tick();                                    // render ngay
    intervalId = setInterval(tick, 1000);      // cập nhật mỗi giây
}

/* ====================== INIT ====================== */

function init() {
    loadLang(); // đồng bộ

    document.getElementById('calculate-button')
        .addEventListener('click', calculateAge);

    // Enter trong ô input cũng tính
    ['dob-date', 'dob-time'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('keydown', e => {
            if (e.key === 'Enter') { e.preventDefault(); calculateAge(); }
        });
    });

    document.getElementById('langSelect')
        .addEventListener('change', e => applyLanguage(e.target.value));

    applyLanguage(currentLang);
}

init();