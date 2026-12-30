# Boost X Daily — Ronde 30 Desember 2026

[![make.fun competition](https://make.fun/badge/boost-x-daily-20261230-2000.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000)
[![make.fun rank](https://make.fun/badge/boost-x-daily-20261230-2000/gemarizkyu/boost-x-daily-20261230-2000-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000/leaderboard)
[![make.fun reward](https://make.fun/badge/boost-x-daily-20261230-2000/gemarizkyu/boost-x-daily-20261230-2000-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000/leaderboard)

Entry ini mengumpulkan empat quote post dari akun @Breecilla untuk ronde
Boost X Daily tanggal 30 Desember 2026, dengan play code
`makefun-pear-sweater-banister` tercantum di setiap post.

## Isi entry

Keempat URL quote post disimpan di `POSTS.json` dalam format daftar
`posts`. Post-post tersebut dijaga tetap publik selama masa scoring
supaya bisa diverifikasi oleh penilai.

## Menjalankan validator

Validator `main.ts` hanya memakai standard library Node.js. Ia membaca
`POSTS.json` dari folder `MAKEFUN_BOT_DIR` (atau folder saat ini bila
variabel itu tidak diset), memeriksa bahwa isinya 1–4 URL status X yang
unik dari akun yang sama, lalu menulis manifest yang sama ke folder
`MAKEFUN_OUTPUT_DIR` (atau folder saat ini).

```sh
MAKEFUN_OUTPUT_DIR=/tmp/boost-x-out node main.ts
```

Perintah di atas mencetak jumlah post yang lolos validasi dan keluar
dengan kode 0 bila semua pemeriksaan berhasil.

<sub>Entered on [make.fun](https://make.fun/r/yyra59b6)</sub>
