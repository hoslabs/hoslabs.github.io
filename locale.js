const languageKey = "hos-lab-language";
const languageButtons = [...document.querySelectorAll("[data-language]")];
const languageLinks = [...document.querySelectorAll("[data-language-link]")];

const localizableFields = [
  ["data-ko", null],
  ["data-ko-label", "aria-label"],
  ["data-ko-alt", "alt"],
  ["data-ko-content", "content"],
];

const translations = localizableFields.flatMap(([marker, attribute]) =>
  [...document.querySelectorAll(`[${marker}]`)].map((element) => ({
    korean: element.getAttribute(marker),
    english: attribute ? element.getAttribute(attribute) : element.textContent,
    update(value) {
      if (attribute) {
        element.setAttribute(attribute, value);
      } else {
        element.textContent = value;
      }
    },
  })),
);

export function localized(korean, english) {
  return document.documentElement.lang === "en" ? english : korean;
}

function readStoredLanguage() {
  try {
    return localStorage.getItem(languageKey);
  } catch {
    return null;
  }
}

function setLanguage(language, remember = false) {
  document.documentElement.lang = language;
  for (const entry of translations) {
    entry.update(localized(entry.korean, entry.english));
  }
  for (const button of languageButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  }
  for (const link of languageLinks) {
    const url = new URL(link.href);
    url.searchParams.set("lang", language);
    link.href = url;
  }

  if (remember) {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", language);
    window.history.replaceState(window.history.state, "", url);
    try {
      localStorage.setItem(languageKey, language);
    } catch {
      // The URL still preserves the language when storage is unavailable.
    }
  }

  document.dispatchEvent(new Event("site-language-change"));
}

const requested = new URLSearchParams(window.location.search).get("lang");
const initialLanguage = ["ko", "en"].includes(requested) ? requested : readStoredLanguage();
setLanguage(initialLanguage === "ko" ? "ko" : "en");

for (const button of languageButtons) {
  button.addEventListener("click", () => setLanguage(button.dataset.language, true));
}
