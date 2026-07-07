const isMobile = {
  Android: function() {
    return navigator.userAgent.match(/Android/i);
  },
  BlackBerry: function() {
    return navigator.userAgent.match(/BlackBerry/i);
  },
  iOS: function() {
    return navigator.userAgent.match(/iPhone|iPad|iPod/i);
  },
  Opera: function() {
    return navigator.userAgent.match(/Opera Mini/i);
  },
  Windows: function() {
    return navigator.userAgent.match(/IEMobile/i);
  },
  any: function() {
    return isMobile.Android() || isMobile.BlackBerry() || isMobile.iOS() || isMobile.Opera() || isMobile.Windows();
  }
};
function pickBestVideoSource(videoEl) {
  let variants;
  try {
    variants = JSON.parse(videoEl.getAttribute("data-variants") || "[]");
  } catch {
    variants = [];
  }
  if (!variants.length) return null;
  const vtest = document.createElement("video");
  const prefersWebm = vtest.canPlayType('video/webm; codecs="vp9"') === "probably" || vtest.canPlayType("video/webm") === "probably";
  const fmt = prefersWebm ? "webm" : "mp4";
  const vh = Math.max(document.documentElement.clientHeight, window.innerHeight || 0);
  const dpr = window.devicePixelRatio || 1;
  let wanted = vh * (dpr >= 1.5 ? 1 : 0.85);
  const conn = navigator.connection || navigator.webkitConnection || navigator.mozConnection;
  const saveData = conn?.saveData === true;
  const slow = saveData || ["slow-2g", "2g", "3g"].includes(conn?.effectiveType || "");
  if (slow) wanted = Math.min(wanted, 480);
  const sorted = [...variants].sort((a, b) => b.h - a.h);
  const choice = sorted.find((v) => v.h <= wanted) || sorted[sorted.length - 1];
  const src = choice?.src?.[fmt] || choice?.src?.mp4 || choice?.src?.webm;
  if (!src) return null;
  const type = src.endsWith(".webm") ? "video/webm" : "video/mp4";
  return { src, type };
}
function applyBestSource(videoEl) {
  const best = pickBestVideoSource(videoEl);
  if (!best) return;
  [...videoEl.querySelectorAll("source")].forEach((n) => n.remove());
  const s = document.createElement("source");
  s.src = best.src;
  s.type = best.type;
  videoEl.appendChild(s);
  videoEl.muted = true;
  videoEl.autoplay = true;
  videoEl.playsInline = true;
  videoEl.setAttribute("muted", "");
  videoEl.setAttribute("playsinline", "");
  videoEl.setAttribute("webkit-playsinline", "");
  videoEl.load();
  const p = videoEl.play?.();
  if (p && typeof p.then === "function") {
    p.catch(() => {
      const resume = () => {
        videoEl.play().catch(() => {
        });
        window.removeEventListener("pointerdown", resume);
        window.removeEventListener("touchstart", resume);
        window.removeEventListener("click", resume);
        window.removeEventListener("keydown", resume);
      };
      window.addEventListener("pointerdown", resume, { once: true });
      window.addEventListener("touchstart", resume, { once: true });
      window.addEventListener("click", resume, { once: true });
      window.addEventListener("keydown", resume, { once: true });
    });
  }
}
function initSmartVideos() {
  document.querySelectorAll("video[data-variants]").forEach(applyBestSource);
  const conn = navigator.connection || navigator.webkitConnection || navigator.mozConnection;
  if (conn) {
    conn.addEventListener?.("change", () => {
      document.querySelectorAll("video[data-variants]").forEach(applyBestSource);
    });
  }
  let rid;
  const onResize = () => {
    cancelAnimationFrame(rid);
    rid = requestAnimationFrame(() => {
      document.querySelectorAll("video[data-variants]").forEach(applyBestSource);
    });
  };
  window.addEventListener("resize", onResize);
  window.addEventListener("orientationchange", onResize);
}
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initSmartVideos, { once: true });
} else {
  initSmartVideos();
}
export {
  isMobile as i
};
