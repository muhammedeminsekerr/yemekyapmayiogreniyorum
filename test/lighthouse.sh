#!/usr/bin/env bash
# Sitenin bütün sayfalarını Lighthouse ile mobil ve masaüstü olarak ölçer, puanları tablo halinde yazar.
# Gerekenler: Node.js ve Chrome/Chromium.  Kullanım:  bash test/lighthouse.sh [site-adresi]
set -euo pipefail
SITE="${1:-https://muhammedeminsekerr.github.io/yemekyapmayiogreniyorum/}"
KLASOR="$(mktemp -d)"
SAYFALAR=(index.html tarifler.html "tarif.html?id=menemen" menu.html kesfet.html rehber.html iletisim.html)

printf '%-10s %-24s %6s %6s %6s %6s\n' "Cihaz" "Sayfa" "Perf." "Erişim" "Uygul." "SEO"
for sayfa in "${SAYFALAR[@]}"; do
  for cihaz in mobil masaustu; do
    rapor="$KLASOR/$cihaz-$(echo "$sayfa" | tr '.?=' '---').json"
    ek=()
    [ "$cihaz" = masaustu ] && ek=(--preset=desktop)
    npx --yes lighthouse@12 "$SITE$sayfa" --quiet --output=json --output-path="$rapor" \
      --chrome-flags="--headless=new --no-sandbox ${CHROME_EK_AYARLARI:-}" "${ek[@]}" > /dev/null 2>&1
    node -e "
      const r = require('$rapor').categories;
      const p = (k) => Math.round(r[k].score * 100);
      console.log('$cihaz'.padEnd(10), '$sayfa'.padEnd(24), ...['performance', 'accessibility', 'best-practices', 'seo'].map((k) => String(p(k)).padStart(6)));
    "
  done
done
echo "Ayrıntılı raporlar: $KLASOR"
