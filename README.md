# Grafik Indonesia Tahun 2024

## Studi Kasus

Project ini menggunakan BPS API sebagai sumber data. Data yang di gunakan adalah data [Penduduk, Laju Pertumbuhan Penduduk, Distribusi Persentase Penduduk, Kepadatan Penduduk, Rasio Jenis Kelamin Penduduk Menurut Provinsi, 2024](https://www.bps.go.id/id/statistics-table/3/V1ZSbFRUY3lTbFpEYTNsVWNGcDZjek53YkhsNFFUMDkjMyMwMDAw/jumlah-penduduk--laju-pertumbuhan-penduduk--distribusi-persentase-penduduk--kepadatan-penduduk--rasio-jenis-kelamin-penduduk-menurut-provinsi.html?year=2024). Dimana untuk mengakses api tersebut memerlukan API Key. Tetapi project ini juga menyediakan fitur untuk membaca data dari excel jika kesulitan untuk mendapatkan API Key. Dimana file tersebut bisa di dapatkan di web tersebut.

## Requirement

1. Project ini menggukan react js + vite
2. Menggunakan Chart js untuk menampilkan data dalam bentuk chart.
3. Menampilkan data kedalam list
4. Data bersumber dari BPS (dengan [API Key](https://webapi.bps.go.id/developer/))
5. Jika poin 4 tidak bisa dilakukan, maka data bisa diimport ke dalam web dalam format excel sesuai file yang ada [disini](https://www.bps.go.id/id/statistics-table/3/V1ZSbFRUY3lTbFpEYTNsVWNGcDZjek53YkhsNFFUMDkjMyMwMDAw/jumlah-penduduk--laju-pertumbuhan-penduduk--distribusi-persentase-penduduk--kepadatan-penduduk--rasio-jenis-kelamin-penduduk-menurut-provinsi.html?year=2024)
6. User bisa memilih jenis kategori data (default belum terpilih)
7. Terdapat fitur search yang akan memfilter list data. User bisa memilih apakah hasil filter akan diterapkan ke chart dengan mencentang checkbox

## Running the Project Locally

buat file `.env` dengan menyalin file [`sampleenv`](sampleenv), isi variable yang tersedia sesuai dengan data yang diperlukan<br>

Install package untuk pertama kali

```bash
npm install
# or
yarn install
```

Untuk memulai development server:

```bash
npm run dev
# or
yarn dev
```

Secara default, project akan berjalan di:

```bash
http://localhost:5173
```

> Anda dapat mengubah port lewat vite.config.ts or dengan menjalankan:
> `npx vite --port=4000`
