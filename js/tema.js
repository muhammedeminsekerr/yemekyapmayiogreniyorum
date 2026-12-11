/* =========================================================
   tema.js – Sayfa çizilmeden önce kayıtlı temayı uygular.
   <head> içinde "defer" olmadan yüklenir; böylece karanlık
   temayı seçen kullanıcı sayfa açılırken beyaz bir parlama görmez.
   ========================================================= */
(function temaTercihiniUygula() {
  let tercih = null;
  try {
    tercih = JSON.parse(localStorage.getItem('mc-tema'));
  } catch (hata) {
    tercih = null;
  }
  const sistemKoyuMu = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (tercih === 'koyu' || (tercih === null && sistemKoyuMu)) {
    document.documentElement.classList.add('koyu');
  }
})();
