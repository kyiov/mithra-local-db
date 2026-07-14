# Mithra Local DB

Database lokal untuk game-game bot Mithra EX.

## Struktur

```
├── games/
│   ├── tebakgame.json       # Tebak judul game dari gambar
│   ├── tebakgenshin.json    # Tebak karakter Genshin Impact
│   ├── tebakdrakor.json     # Tebak judul drama Korea
│   └── pollingquiz.json     # Quiz pilihan ganda
├── kbbi_list.json            # Daftar kata KBBI
├── ulartangga_board.png      # Board ular tangga
├── uno_table_bg.jpg          # Background meja UNO
└── generate_cards.js         # Generator kartu
```

## Penggunaan

Clone ke `system/db/local/` di project Mithra EX:

```bash
git clone https://github.com/kyiov/mithra-local-db.git system/db/local
```

Atau tambahkan sebagai submodule:

```bash
git submodule add https://github.com/kyiov/mithra-local-db.git system/db/local
```

## Format Data

### tebakgame / tebakgenshin / tebakdrakor
```json
[{ "img": "url_gambar", "jawaban": "Jawaban" }]
```

### pollingquiz
```json
[{ "soal": "Pertanyaan?", "a": "...", "b": "...", "c": "...", "d": "...", "jawaban": "a" }]
```

## Kontribusi

Tambah soal baru dengan format yang sesuai, lalu buat PR.
