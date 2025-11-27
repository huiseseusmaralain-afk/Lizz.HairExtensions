#!/usr/bin/env bash
mkdir -p img
set -e
echo "Este script descarga imágenes públicas de ejemplo a ./img/ (si quieres que incluya otras, sube tus fotos)"
# URLs de ejemplo (puedes editarlas)
URL1="https://m.media-amazon.com/images/I/81eAFe%2BC5nL.jpg"
URL2="https://rpzl.com/cdn/shop/products/4-30_1500-150_1_e0a44df3-d17b-4c0d-8b05-d4624fe79a9e.jpg?v=1655410555"
URL3="https://http2.mlstatic.com/D_NQ_NP_823531-MLV80471793870_112024-O.webp"
URL4="https://http2.mlstatic.com/D_Q_NP_2X_771516-MLV25627687230_052017-N.webp"
URL5="https://image.made-in-china.com/365f3j00vskfchetApoN/Extensi-n-de-cabello-humano-Kbeth-con-clip-para-mujeres-afroamericanas-tejido-Remy-largo-libre-de-enredos-lacio-y-rizado-100-extensiones-de-cabello-humano-de-color-negro-y-marr-n-sin-procesar.webp"
URL6="https://m.media-amazon.com/images/I/714AN3wt8eL._AC_UF1000,1000_QL80_.jpg"
URL7="https://i.pinimg.com/originals/3c/8e/5d/3c8e5d0e4a2a8a6c0b9ca1bd9b2c3b9a.jpg"
URL8="https://i.pinimg.com/564x/1b/2a/3c/1b2a3c2f7d9d8e0e1b2c3a4b5c6d7e8f.jpg"
OUT1="img/prod-1.jpg"
OUT2="img/prod-2.jpg"
OUT3="img/prod-3.webp"
OUT4="img/prod-4.webp"
OUT5="img/prod-5.webp"
OUT6="img/prod-6.jpg"
OUT7="img/prod-7.jpg"
OUT8="img/prod-8.jpg"
dl() {
  local url="$1"
  local out="$2"
  if command -v wget >/dev/null 2>&1; then
    wget -q --show-progress -O "$out" "$url"
  elif command -v curl >/dev/null 2>&1; then
    echo "Usando curl para descargar $url"
    curl -L --progress-bar -o "$out" "$url"
  else
    echo "Error: ni wget ni curl están instalados. Instala uno e inténtalo de nuevo."
    exit 1
  fi
}
dl "$URL1" "$OUT1"
dl "$URL2" "$OUT2"
dl "$URL3" "$OUT3"
dl "$URL4" "$OUT4"
dl "$URL5" "$OUT5"
dl "$URL6" "$OUT6"
dl "$URL7" "$OUT7"
dl "$URL8" "$OUT8"
echo "Descarga completada. Archivos en ./img/"
