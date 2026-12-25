// Project-specific result enhancement; the canonical shared shell is unchanged.
(() => {
  const original = window.renderMiniResult;
  window.renderMiniResult = editor => {
    original(editor);
    const chart = globalThis.MINI_PROJECT.result.chart;
    const result = editor.querySelector(".mini-result");
    if (!result || !chart) return;
    const figure = document.createElement("figure");
    figure.style.cssText = "margin:16px 0;max-width:864px";
    const img = document.createElement("img");
    img.src = chart.file;
    img.alt = chart.alt;
    img.width = chart.width;
    img.height = chart.height;
    img.style.cssText = "display:block;width:100%;height:auto;border-radius:4px";
    const caption = document.createElement("figcaption");
    caption.style.cssText = "margin-top:8px;font-size:13px";
    caption.textContent = "Actual PNG from the verified CSV run. ";
    const link = document.createElement("a");
    link.href = chart.file;
    link.textContent = "Open generated PNG";
    caption.append(link);
    figure.append(img, caption);
    const grid = result.querySelector(".mini-result-grid");
    result.insertBefore(figure, grid?.parentNode === result ? grid : result.firstChild);
  };
})();
