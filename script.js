function isTargetTablet() {
  const ua = navigator.userAgent || navigator.vendor || window.opera;
  const width = window.innerWidth;
  const height = window.innerHeight;

  // iPad Mini / iPad Pro (iOS 13+ MacIntel fix)
  const isiPad = /iPad/.test(ua) || (navigator.platform === 'MacIntel' && width >= 768 && width <= 1366);

  // Surface Duo (Android, dual-screen)
  const isSurfaceDuo = /Surface Duo/.test(ua);

  // Surface Pro 7 (Windows, touch screen, typical resolution)
  const isSurfacePro7 = /Windows/.test(ua) && width >= 900 && width <= 1366 && height >= 600 && height <= 912;

  // نمایش فقط برای تبلت‌های هدف
  return isiPad || isSurfaceDuo || isSurfacePro7;
}

function showTabletWarning() {
  if (isTargetTablet()) {
    document.getElementById('tablet-warning').style.display = 'flex';
  }
}

window.addEventListener('load', showTabletWarning);
window.addEventListener('resize', showTabletWarning);