import { localized } from "./locale.js";
import { products } from "./products.js";
import { kitContent } from "./kit-content.js";

const detail = document.querySelector("#kit-detail");
const status = document.querySelector("#kit-status");
const catalogLink = document.querySelector("#kit-catalog-link");
const key = new URLSearchParams(window.location.search).get("kit");

function localizeElement(element, attribute = null, koreanAttribute = "data-ko") {
  const english = attribute ? element.getAttribute(attribute) : element.textContent.trim();
  return localized(element.getAttribute(koreanAttribute) ?? english, english);
}

function fillList(selector, entries) {
  document.querySelector(selector).replaceChildren(...entries.map((entry) => {
    const li = document.createElement("li");
    li.textContent = localized(...entry);
    return li;
  }));
}

function showUnavailable() {
  status.textContent = localized(
    "교구재 정보를 열 수 없습니다. 전체 교구재에서 다시 선택해 주세요.",
    "This kit could not be loaded. Choose a kit from the catalog.",
  );
}

async function loadKit() {
  if (!key || !Object.hasOwn(kitContent, key)) {
    showUnavailable();
    document.addEventListener("site-language-change", showUnavailable);
    return;
  }

  try {
    // Use the catalog as the single source for existing card titles, images and summaries.
    const response = await fetch(new URL("kits.html", import.meta.url));
    if (!response.ok) throw new Error("Kit catalog unavailable");
    const catalog = new DOMParser().parseFromString(await response.text(), "text/html");
    const card = catalog.getElementById(key);
    if (!card?.matches(".product")) throw new Error("Kit missing from catalog");

    const supplemental = kitContent[key];
    const legacy = products[key === "first-mosfet" ? "history" : key];
    const title = card.querySelector("h3");
    const art = card.querySelector("img");
    const proposal = card.querySelector(".proposal");
    const image = document.querySelector("#kit-image");
    image.hidden = !art;
    if (art) {
      image.src = art.getAttribute("src");
      image.width = Number(art.getAttribute("width"));
      image.height = Number(art.getAttribute("height"));
    }

    const back = new URL(catalogLink.href);
    back.hash = card.closest(".shop-category").id;
    catalogLink.href = back.href;
    const reference = document.querySelector("#kit-reference");
    const referenceUrl = supplemental.reference?.url ?? legacy?.reference;
    if (referenceUrl) {
      reference.href = referenceUrl;
      reference.hidden = false;
    }
    document.querySelector("#kit-colors").hidden = !legacy?.componentColors;

    const diagrams = document.querySelector("#kit-diagrams");
    const figures = document.querySelector("#kit-diagram-figures");
    if (supplemental.diagrams) diagrams.hidden = false;

    function render() {
      const name = localizeElement(title);
      document.title = `${name} | Hands-On Semiconductor Labs`;
      document.querySelector("#kit-title").textContent = name;
      document.querySelector("#kit-type").textContent = localizeElement(card.querySelector(".product-type"));
      document.querySelector("#kit-summary").textContent = localizeElement(title.nextElementSibling);
      if (art) image.alt = localized(...(supplemental.alt ?? legacy?.alt ?? [name, name]));
      if (supplemental.diagrams) {
        figures.replaceChildren(...supplemental.diagrams.map(({ src, size, caption, alt }) => {
          const figure = document.createElement("figure");
          const link = document.createElement("a");
          const picture = document.createElement("img");
          const label = document.createElement("figcaption");
          link.href = localized(...src);
          link.target = "_blank";
          link.rel = "noopener";
          picture.src = link.href;
          [picture.width, picture.height] = size;
          picture.loading = "lazy";
          picture.alt = localized(...alt);
          label.textContent = localized(...caption);
          link.append(picture);
          figure.append(link, label);
          return figure;
        }));
      }
      if (supplemental.reference) reference.textContent = localized(...supplemental.reference.label);
      const designStatus = document.querySelector("#kit-design-status");
      if (proposal) {
        designStatus.textContent = localizeElement(proposal);
        designStatus.hidden = false;
      }
      fillList("#kit-goals", supplemental.goals ?? legacy.points);
      fillList("#kit-components", supplemental.components);
      fillList("#kit-assembly", supplemental.assembly);
    }

    render();
    detail.hidden = false;
    status.hidden = true;
    if (window.location.hash === "#kit-order") {
      document.querySelector("#kit-order").scrollIntoView({ behavior: "instant" });
    }
    document.addEventListener("site-language-change", render);
  } catch (error) {
    console.error(error);
    showUnavailable();
    document.addEventListener("site-language-change", showUnavailable);
  }
}

loadKit();
