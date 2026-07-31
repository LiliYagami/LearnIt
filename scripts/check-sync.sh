#!/usr/bin/env bash
# Vérifie que data.js (cours) et epreuves.js (Banque d'épreuves) sont
# synchronisés avec les fichiers .md réellement présents sur le disque.
# Usage : bash scripts/check-sync.sh   (depuis n'importe quel dossier)
# Sortie non-nulle si une divergence est trouvée — utilisable comme
# vérif rapide avant un commit (voir CLAUDE.md).

set -uo pipefail
cd "$(dirname "$0")/.." || exit 1

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

status=0

report() {
  local title="$1" declared="$2" disk="$3"
  local missing_on_disk missing_in_decl
  missing_on_disk=$(comm -23 "$declared" "$disk")
  missing_in_decl=$(comm -13 "$declared" "$disk")
  if [ -n "$missing_on_disk" ]; then
    echo "-- $title : déclarés mais absents du disque --"
    echo "$missing_on_disk"
    status=1
  fi
  if [ -n "$missing_in_decl" ]; then
    echo "-- $title : présents sur le disque mais non déclarés --"
    echo "$missing_in_decl"
    status=1
  fi
}

# --- data.js (cours) ---
grep -o 'path: "[^"]*"' data.js | sed 's/path: "//;s/"$//' | sort > "$tmp/data_paths.txt"
find 0[0-7]_* -name "*.md" 2>/dev/null | sort > "$tmp/cours_disk.txt"
report "Cours (data.js)" "$tmp/data_paths.txt" "$tmp/cours_disk.txt"

# --- epreuves.js (Banque d'épreuves) ---
grep -oE '(enonce|corrige): "[^"]*"' epreuves.js | sed -E 's/^(enonce|corrige): "//;s/"$//' | sort -u > "$tmp/epreuves_paths.txt"
find 08_Banque_Epreuves -name "*.md" 2>/dev/null | sort > "$tmp/epreuves_disk.txt"
report "Banque d'épreuves (epreuves.js)" "$tmp/epreuves_paths.txt" "$tmp/epreuves_disk.txt"

if [ "$status" -eq 0 ]; then
  echo "OK : data.js, epreuves.js et le disque sont synchronisés."
fi

exit $status
