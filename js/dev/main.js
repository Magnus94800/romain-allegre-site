import { i as isMobile } from "./common.min.js";
(function polyfill() {
  const relList = document.createElement("link").relList;
  if (relList && relList.supports && relList.supports("modulepreload")) return;
  for (const link of document.querySelectorAll('link[rel="modulepreload"]')) processPreload(link);
  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type !== "childList") continue;
      for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
    }
  }).observe(document, {
    childList: true,
    subtree: true
  });
  function getFetchOpts(link) {
    const fetchOpts = {};
    if (link.integrity) fetchOpts.integrity = link.integrity;
    if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
    if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
    else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
    else fetchOpts.credentials = "same-origin";
    return fetchOpts;
  }
  function processPreload(link) {
    if (link.ep) return;
    link.ep = true;
    const fetchOpts = getFetchOpts(link);
    fetch(link.href, fetchOpts);
  }
})();
function customCursor() {
  const wrapper = document.querySelector("[data-anim-cursor]");
  if (wrapper && !isMobile.any()) {
    let mouseActions = function(e) {
      if (e.type === "mouseout") {
        cursor.style.opacity = 0;
      } else if (e.type === "mousemove") {
        cursor.style.removeProperty("opacity");
        if (e.target.closest("button") || e.target.closest("a") || e.target.closest("input") || window.getComputedStyle(e.target).cursor !== "none" && window.getComputedStyle(e.target).cursor !== "default") {
          cursor.classList.add("--hover");
        } else {
          cursor.classList.remove("--hover");
        }
      } else if (e.type === "mousedown") {
        cursor.classList.add("--active");
      } else if (e.type === "mouseup") {
        cursor.classList.remove("--active");
      }
      if (cursorPointer) {
        cursorPointer.style.transform = `translate3d(
					${e.clientX - cursorPointerStyle.width / 2}px,
					${e.clientY - cursorPointerStyle.height / 2}px,
					0
				)`;
      }
      if (cursorShadow) {
        cursorShadow.style.transform = `translate3d(
					${e.clientX - cursorShadowStyle.width / 2}px,
					${e.clientY - cursorShadowStyle.height / 2}px,
					0
				)`;
      }
    };
    const isShadowTrue = document.querySelector("[data-anim-cursor-shadow]");
    const cursor = document.createElement("div");
    cursor.classList.add("anim-cursor");
    cursor.style.opacity = 0;
    cursor.insertAdjacentHTML(
      "beforeend",
      `<span class="anim-cursor__pointer"></span>`
    );
    if (isShadowTrue) {
      cursor.insertAdjacentHTML(
        "beforeend",
        `<span class="anim-cursor__shadow"></span>`
      );
    }
    wrapper.append(cursor);
    const cursorPointer = document.querySelector(".anim-cursor__pointer");
    const cursorPointerStyle = {
      width: cursorPointer.offsetWidth,
      height: cursorPointer.offsetHeight
    };
    let cursorShadow, cursorShadowStyle;
    if (isShadowTrue) {
      cursorShadow = document.querySelector(".anim-cursor__shadow");
      cursorShadowStyle = {
        width: cursorShadow.offsetWidth,
        height: cursorShadow.offsetHeight
      };
    }
    wrapper.addEventListener("mouseup", mouseActions);
    wrapper.addEventListener("mousedown", mouseActions);
    wrapper.addEventListener("mousemove", mouseActions);
    wrapper.addEventListener("mouseout", mouseActions);
  }
}
document.querySelector("[data-anim-cursor]") ? window.addEventListener("load", customCursor) : null;
