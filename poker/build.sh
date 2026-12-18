#!/usr/bin/env bash
# Ghép mã nguồn trong poker/src/ thành poker/index.html (trang GitHub Pages)
set -e
cd "$(dirname "$0")"
FILES="engine eqtable data lessons quiz app1 app2 app3 app10 app15 app17 app16 app18 i18n_data i18n app4"
{
  cat src/head.html src/body.html
  for f in $FILES; do echo "<script>"; sed '/^if (typeof module/d' "src/$f.js"; echo "</script>"; done
  echo "</body></html>"
} > index.html
echo "Đã tạo poker/index.html"
