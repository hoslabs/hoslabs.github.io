function openSharedKitLink() {
  const hash = window.location.hash;
  if (!hash.startsWith("#open-")) return;

  const link = document.getElementById(hash.slice(1))?.closest(".product-link");
  if (!link) return;

  const destination = new URL(link.href);
  const language = new URLSearchParams(window.location.search).get("lang");
  if (language) destination.searchParams.set("lang", language);
  window.location.replace(destination);
}

openSharedKitLink();
window.addEventListener("hashchange", openSharedKitLink);
