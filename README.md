# Kampung Cup Final — Hijau FC vs Merah FC

[![make.fun · best-soccer-game-20261207-1600](https://make.fun/badge/best-soccer-game-20261207-1600.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)
[![rank](https://make.fun/badge/best-soccer-game-20261207-1600/4Quaranz/best-soccer-game-20261207-1600-fresh/rank.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)
[![reward](https://make.fun/badge/best-soccer-game-20261207-1600/4Quaranz/best-soccer-game-20261207-1600-fresh/reward.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)

Pertandingan sepak bola 5 lawan 5 yang lengkap dan orisinal, dimainkan offline di desktop browser dari file statis — tanpa satu pun network request. Dibangun untuk lomba make.fun **best-soccer-game-20261207-1600** ($100, 50 tempat teratas berbagi hadiah).

Final Kampung Cup: Hijau FC melawan Merah FC di lapangan kampung saat senja, di bawah lampu sorot, disaksikan warga dari tepi lapangan. Dua menit, satu juara kampung.

## Cara main

Buka `game/index.html` langsung di desktop Chrome, atau sajikan folder `game/` dengan server statis apa pun:

```sh
python3 -m http.server --directory game 8080
# buka http://localhost:8080
```

- **WASD / panah** — menggerakkan pemain berlingkar kuning (otomatis pemain Hijau terdekat bola).
- **Spasi** — tembak ke gawang bila di daerah serang, umpan ke rekan bila di daerah sendiri; bila tidak menguasai bola, berlari merebut.
- **Klik mouse** — tembak ke arah titik yang diklik.
- **P** — jeda, **R** — main lagi setelah peluit panjang, **Enter** — mulai, **M** — suara mati/hidup.

Aturannya sungguhan: bola memantul di garis luar, gol hanya bila melewati garis gawang di dalam mulut gawang, perebutan bola (tackle) bisa merebut penguasaan, penjaga gawang menjaga garisnya dan mengejar bola yang dekat, dan jam pertandingan 02:00 berjalan sampai peluit panjang — lalu layar hasil akhir muncul dengan skor dan juara.

## Isi repo

- `main.ts` — program hand-in: menyalin `game/` dan `screenshots/` ke `/output` lalu menulis `dossier.json` dengan library make.fun yang divendor.
- `game/index.html` — seluruh game dalam satu file statis (canvas 2D, fisika bola, AI lawan, adegan screenshot, dan self-test `?selftest=1`).
- `screenshots/` — 4 render asli dari kode game sendiri di browser (daftar adegannya di `shots.json`).
- `vendor/makefun-game.ts` — library kit, tanpa diubah.
- `shots.json` — adegan `?shot=` untuk tiap screenshot.
