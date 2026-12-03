# Pantauan sewa sekitar masjid Ihrish dan koridor SCBD

Worker [rental_multi_crawler.py](../scripts/rental_multi_crawler.py) menjalankan pencarian pada **Pinhome, Jendela360, Realoka, Brighton, Jakarta Prime, Mamikos, dan Rukita**, maksimal dua situs bersamaan. Jakarta Prime merupakan sumber broker tambahan, bukan portal agregator nasional. Setiap situs mempunyai adapter, state, robots, dan pembatasan request sendiri; kegagalan satu situs tidak menghentikan sumber lain. [Konfigurasi masjid](../research/rental-crawl-sources.json) mencakup semua 78 lokasi dalam snapshot Ihrish 31 Oktober 2026, sedangkan [konfigurasi sumber](../research/rental-crawl-providers.json) mengatur kawasan dan jatah tiap situs. Beberapa masjid berbagi kawasan sehingga halaman cukup diambil sekali.

| Sumber        | Hasil yang dapat digunakan                                              | Batas utama                                                                                                                                                        |
| ------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Pinhome       | Harga/periode dan pin perkiraan dari detail iklan                       | Pusat administratif dan duplikat ditahan                                                                                                                           |
| Jendela360    | Opsi pembayaran 1/3/6/12 bulan dan titik gedung                         | Harga tampilan dapat berbeda dari harga periode; tanggal pembaruan tidak selalu tersedia                                                                           |
| Realoka       | Harga bulanan/tahunan dan kawasan tertulis                              | Tanpa titik terbukti, hanya menjadi penawaran kawasan                                                                                                              |
| Brighton      | Penawaran sewa, harga, tanggal dan kawasan dari JSON-LD                 | Periode harus eksplisit; koordinat iklan banner tidak dipakai; query pagination dilarang robots                                                                    |
| Jakarta Prime | Harga sewa bulanan/tahunan dan kawasan dari JSON-LD                     | Jakarta Selatan/Pusat dan kategori rumah; USD, tanah, harga tidak konsisten, dan stok tidak aktif ditahan; tanpa pin unit terbukti hanya menjadi penawaran kawasan |
| Mamikos       | Kos dari sitemap kota, harga pembayaran, aturan penghuni dan pin publik | Harga yang berbeda antarfield, kamar penuh, pemilik tidak aktif, atau izin pasutri/anak belum terbukti ditahan; pin tetap perkiraan                                |
| Rukita        | Kos dari sitemap publik, harga tipe kamar tersedia dan titik gedung     | Harga global, kamar penuh, harga/periode ambigu dan struktur berubah ditahan; kapasitas tipe terpisah dari aturan pasutri/anak                                     |

Rumah123 dan Properti1 mengembalikan HTTP403 pada pemeriksaan server, sedangkan kategori OLX timeout. Ketiganya belum dijadwalkan otomatis; pembatasan akses tidak diakali.

Pemeriksaan tambahan 3 November 2026: kategori 99.co ditolak HTTP403; robots Dot Property, Lamudi, dan Sewa-Apartemen.net juga ditolak HTTP403. Situs tersebut tetap sumber manual. Hasil pencarian web yang dapat dibaca tidak membuktikan server worker dapat mengambil halaman secara terjadwal.

Fokus masjid mencakup **72 masjid Ihrish di Jabodetabek**, termasuk Bekasi, Tangerang/Tangerang Selatan, Jakarta, Bogor dan Depok. Enam referensi di luar wilayah katalog tetap ada dalam inventori 78.

Fokus angkutan menambahkan **23 stasiun dan halte** pada koridor menuju SCBD. Kelurahan pencarian mencakup, antara lain, Blok M dan Lebak Bulus pada MRT, Palmerah dan Sudimara pada KRL arah Tangerang Selatan, Duri dan Batu Ceper arah Tangerang, Kranji arah Bekasi, Harjamukti pada LRT arah Depok, serta CSW dan Ciledug pada TransJakarta Koridor 13. Acuan unit memakai radius garis lurus **1,2 km dari stasiun** atau **700 m dari halte**. Tabel sewa memberi tautan rute angkutan umum ke SCBD dan rute jalan kaki dari pin hunian ke stasiun atau halte. Acuan koridor berasal dari [MRT Jakarta](https://www.jakartamrt.co.id/sites/default/files/2025-07/MRT%20Jakarta%20-%20SR%202024%20-%20250602.pdf), [KAI Commuter](https://commuterline.id/files/download/documents/Pedoman-Naik-KRL-KAI-Commuter_compressed.pdf), [LRT Jabodebek](https://lrtjabodebek.kai.id/informasi-peta-rute), dan [TransJakarta](https://www.transjakarta.co.id/rute).

Prioritas masjid memakai jarak ke **KRL**: hingga 1,5 km didahulukan, hingga 3 km menjadi alternatif, lalu kawasan yang lebih jauh. Dalam tiap kelompok, jumlah kegiatan yang tercatat pada snapshot Ihrish didahulukan, kemudian jarak stasiun. Angka kegiatan berasal dari snapshot **31 Oktober 2026**, mencakup entri batal dan tidak membuktikan frekuensi rutin atau jadwal saat ini. Nilai nol/tidak tersedia bukan bukti masjid sepi. Jumlah ini merupakan petunjuk pemeringkatan, bukan klaim kegiatan terkini. Lihat [direktori Ihrish](https://ihrish.app/masjid/) untuk pemeriksaan berikutnya. Stasiun rencana tidak dipakai. Semua jarak garis lurus; posisi pintu masuk, rute berjalan, waktu tempuh, dan jadwal layanan belum dibuktikan. Jarak masjid–KRL juga tidak menggantikan pemeriksaan jarak hunian–KRL.

Crawler mendahulukan harga hingga **Rp4 juta/bulan** dan memakai plafon **Rp5 juta/bulan** untuk kandidat. Penawaran di atas plafon dan dengan harga tak diketahui masuk laporan pemeriksaan. Label anggaran adalah `preferred`, `stretch`, `unknown`, dan `over-budget`. Pembanding sewa tahunan adalah harga dibagi 12. Tabel, peta sewa, dan katalog riset menerapkan plafon yang sama serta menampilkan periode dan minimum pembayaran asli.

## Fokus per masjid

Inventori acuan hanya **78 masjid pada daftar Ihrish yang sedang digunakan**. `activeMosqueIds` memilih 72 target dalam Jabodetabek; enam di luar wilayah tetap tersimpan. `activeDetailsPerMosque` sekarang **dua detail per masjid/provider**, menggantikan jatah 12 pada fase VCM. Laporan mencatat scope aktif terpisah dari inventori, mode prioritas dan batas anggaran. ID target dan fokus master wajib sama persis dengan inventori tersebut; masjid/sarana lain di peta tidak menjadi target. [Pemeriksaan OLX dan Facebook Marketplace](../research/masjid/sumber-lokal-olx-facebook-2026-11-04.md) tetap terpisah sebagai sumber manual sampai akses dan ketepatan filter lokasinya dibuktikan.

Pencarian Pinhome memakai **kelurahan sekitar masing-masing dari 78 masjid**, bukan lagi kategori seluruh kecamatan. Konfigurasi `focusAreas` mencatat jalur pencarian, nama kawasan dan dasar pemilihannya. Area berasal dari cache lookup titik masjid dan lokasi penawaran bertitik dalam radius 1,5 km; area pencarian tidak dianggap alamat administratif atau lokasi pintu masjid yang pasti. Rencana penuh sebelumnya mempunyai **142 URL awal Pinhome** dan **248 URL awal** lintas tujuh sumber. Rencana VCM memakai dua URL Pinhome; indeks pendukung mencakup Pisangan/Cireundeu dan Pangkalan Jati–Cinere yang berdekatan melalui `additionalMosqueAreas`. Jendela360 juga memantau halaman gedung Cinere Bellevue melalui `mosqueSources`; halaman gedung dapat menaruh inventori langsung di `pageProps`. Sumber khusus wajib berupa jalur pencarian publik pada domain provider, bukan detail unit, robots, atau URL login.

Sebelum membaca detail, worker menolak kartu Pinhome yang ID kelurahannya berbeda dari filter halaman, termasuk rekomendasi dari area lain dan tautan tanpa penanda kelurahan. Sumber lain harus memiliki petunjuk nama kelurahan pada URL, titik yang sudah terbukti berada dalam radius, atau referensi gedung Jendela360 yang sudah mempunyai titik dalam radius. Nama kota saja tidak cukup. Jika URL kelurahan kembali ke halaman kecamatan, ID kelurahan dari rincian portal yang telah diperiksa dipakai untuk menyaring kartu secara lokal; halaman lebih luas tersebut tidak dipaginasi. Pagination tingkat kota sumber lain juga dilewati dalam mode fokus. Titik yang sudah diketahui di luar radius tetap ditolak meskipun nama pada URL cocok.

Antrean dibentuk **per masjid atau titik angkutan**, dibaca bergiliran, maksimal **dua detail per acuan/provider per putaran**, sambil mempertahankan batas total tiap sumber. Cursor berlanjut pada run berikutnya agar titik yang sama tidak selalu mendapat jatah awal. Satu URL yang relevan ke beberapa acuan cukup diambil sekali. Hasil detail harus masuk radius salah satu acuan berdasarkan koordinat dari sumber. Radius masjid tetap 1,5 km.

Sitemap Mamikos dan indeks kota situs lain hanya dipakai untuk menemukan tautan. Tautan tanpa petunjuk kawasan yang cocok ditahan **sebelum** request detail, sehingga worker tidak lagi mencoba menghabiskan seluruh daftar kota. Ini mempersempit penemuan: unit tanpa petunjuk lokasi yang cukup dapat terlewat, dan nol hasil tidak berarti tidak ada sewa. JSON mencatat eligible, pending, fetched, kawasan dan status pemetaan untuk tiap masjid di `run.focus.mosques` serta `coverage.focusByProvider`.

## Menjalankan

Python 3 stdlib cukup; tidak membutuhkan API key, akun portal, atau dependency baru. Dari root proyek:

```sh
./dev rentals:plan
./dev rentals:crawl
./dev test:rental-crawler
```

Perintah pertama hanya membuat rencana tanpa jaringan. Pengambilan nyata memerlukan `--run`. Untuk pilot kecil:

```sh
python3 -I scripts/rental_multi_crawler.py --run --providers pinhome --max-search 6 --max-detail 12
```

Contoh di atas menjalankan Pinhome saja. Untuk membatasi pilot lintas situs:

```sh
python3 -I scripts/rental_multi_crawler.py --run \
  --providers jendela360,realoka,brighton --max-search 24 --max-detail 12
./dev rentals:report
```

Pilot koridor SCBD dapat dijalankan sendiri dengan direktori hasil terpisah.

```sh
python3 -I scripts/rental_multi_crawler.py --run --transit-only \
  --providers pinhome,mamikos,jendela360 --max-search 12 --max-detail 8 \
  --output-dir .runtime/research/transit-pilot
```

Untuk menguji seluruh kawasan tanpa menunggu cache pencarian habis:

```sh
python3 -I scripts/rental_multi_crawler.py --run --refresh-search
```

Opsi `--refresh-search` mengambil ulang halaman pertama seluruh kawasan yang dikonfigurasi dalam batas request yang sama. Cache detail 72 jam, cursor, dan progres tetap dipertahankan. Opsi ini hanya berlaku pada putaran yang diminta; jadwal otomatis tetap menggunakan cache biasa.

Batas request berlaku **per situs**, bukan total gabungan. Keluaran lokal berada di `.runtime/research/rental-crawl/`: state Pinhome lama tetap di root, sumber lain di `providers/NAMA/`, dan laporan gabungan di `multi-latest.md/json`. `rentals:report` menyusun ulang laporan dari cache tanpa jaringan. Direktori privat bermode 700 dan file 600. Lock global dan per situs mencegah job ganda. Hasil tidak masuk Git, document root, atau SQLite aplikasi. Pembatalan dan batas waktu menyimpan progres serta laporan sebagian.

## Penemuan dan mutu bukti

1. Sumber tanpa pemetaan ke target aktif dilewati dengan status `not-applicable`, tanpa request atau perubahan cache; Jakarta Prime tetap hanya memetakan kawasan yang didukung. Untuk sumber yang terpetakan, ambil `robots.txt` setiap run. Gunakan User-Agent yang menjelaskan aplikasi dan satu request pada satu waktu per situs. Target jarak awal request diacak **2–5 detik**: minimum 2 detik ditambah acak 0–3 detik. Jika `Crawl-delay` lebih besar, gunakan batas tersebut ditambah jeda acak. Respons lambat dapat memperpanjang interval nyata. Pengacakan mengatur beban; identitas crawler tetap terbuka dan pembatasan akses tidak diakali.
2. Baca halaman kategori sewa per kawasan untuk dua jenis hunian. Simpan tautan iklan dan ringkasan kartu; jangan mengeksekusi JavaScript sumber. Satu putaran mengambil halaman pertama setiap kawasan sebelum memutar halaman lanjutan. Cursor bergilir mencegah pagination kawasan besar menghabiskan seluruh jatah.
3. Baca detail bergiliran per masjid, maksimal dua per masjid/provider. Kelompok anggaran yang lebih sesuai didahulukan, lalu URL yang belum pernah dibaca dan harga petunjuk lebih rendah. Harga kartu hanya petunjuk pengurutan; kandidat memerlukan harga dan periode dari detail.
4. Terima hubungan masjid hanya bila koordinat halaman iklan berada dalam radius mentah 1,5 km. Tolak koordinat administratif bawaan. Tanpa koordinat yang terbukti, iklan tetap ditahan. Pin portal tetap titik perkiraan, bukan pintu unit.
5. Tahan status tidak aktif/tersewa, periode tidak dikenal, harga tidak wajar, indikasi penggunaan komersial/harian, pin perkiraan yang dipakai bersama, dan foto yang dipakai lebih dari satu iklan. Beberapa unit apartemen boleh berbagi titik gedung; itu tidak otomatis berarti unitnya sama. Kemiripan koordinat, luas, kamar dan harga antarsitus menandai dugaan sindikasi beserta kedua URL; iklan tidak digabung atau dihapus diam-diam. Kandidat lain juga masih memerlukan kurasi lokasi, isi iklan, dan ketersediaan.
6. Pertahankan tanggal pembaruan sumber terpisah dari waktu pengambilan. Pembagian harga tahunan dengan 12 hanya pembanding; bukan janji pembayaran bulanan. Nama/kontak pengiklan, alamat unit lengkap, cookies, gambar, deskripsi penuh, dan HTML mentah tidak disimpan oleh worker.

Batas pencarian/detail per putaran: Pinhome162/240, Jendela36030/60, Realoka30/80, Brighton20/60, Jakarta Prime6/40, Mamikos40/60, dan Rukita1/20. Total batas detail menjadi **560 per putaran**, dengan batas289permintaan pencarian; angka ini bukan jumlah penawaran valid atau baru. Target jeda tiap situs acak **2–5 detik**, atau lebih lama mengikuti robots dan waktu respons. Pinhome dan Realoka memutar pagination; Brighton hanya memakai halaman tanpa query sesuai robots, sedangkan Jendela360 memakai unit sewa SSR yang tersedia pada halaman publik (data awal lain dapat memuat unit dijual). Jakarta Prime membaca dua kategori apartemen yang telah diuji dan kategori rumah, tanpa query/filter/API internal. Cache pencarian **4 jam** memungkinkan halaman kategori diperbarui pada putaran pagi, siang, dan sore. Cache detail tetap **72 jam**; URL baru didahulukan, sehingga tiga putaran tidak berarti seluruh iklan lama diperiksa ulang tiga kali sehari. Cache kedaluwarsa ditandai dan tidak menjadi kandidat siap diperiksa. Pengambilan dengan batas tersebut adalah sampel, bukan inventaris seluruh unit. Nol kandidat tidak membuktikan tidak ada sewa di sekitar masjid. Laporan menyertakan jumlah detail dibaca, jumlah tautan ditemukan, tanggal pengambilan, dan kegagalan per sumber.

Badge **Bulanan** dan **Tahunan** mengikuti periode harga sumber; ekuivalen tahunan/12 tidak mengubah badge menjadi Bulanan. Badge **Minimal N bulan** hanya muncul jika durasi minimum tersedia secara terstruktur. Untuk Jendela360, harga kontrak tahunan, harga bulanan langsung, dan opsi3/6bulan disimpan terpisah; `display_price` tidak dipakai sebagai janji pembayaran bulanan. Tanggal relatif Realoka dipertahankan tanpa diubah menjadi tanggal hari pengambilan. Penawaran kawasan tanpa titik berada di bagian terpisah dan tidak dihitung sebagai hasil radius masjid.

Jakarta Prime memakai `offers.priceSpecification.billingDuration` (`P1M` atau `P1Y`) dan mata uang IDR, bukan angka ekuivalen di halaman. Periode tagihan tidak dianggap minimum sewa. `datePosted` tetap tanggal publikasi sumber; tidak diganti tanggal pemeriksaan. Geo `RealEstateAgent` adalah kantor broker dan diabaikan. Koordinat unit belum terbukti dari HTML sampel; iklan baru dari situs ini belum menjadi pin atau penawaran dalam radius masjid secara otomatis. Contoh bukti primer: [kategori Jakarta Selatan](https://jakartaprime.com/sewa-apartemen/jakarta-selatan), [kategori rumah](https://jakartaprime.com/sewa-rumah), dan [detail studio Fatmawati](https://jakartaprime.com/listing/disewakan-apartemen-fatmawati-city-center-studio-full-furnished-kdm8mz).

Mamikos memakai **39 sitemap publik kos** yang tercantum pada [indeks sumber](https://mamikos.com/sitemaps/sitemap/sitemap-index-detail-kost.xml): Jakarta9, Bekasi9, Bogor6, Depok5, dan Tangerang10. Total rencana lintas sumber247URL. Cakupan sitemap adalah kota, bukan pencarian khusus setiap masjid; Bandung belum tercakup. Hanya `url/loc` tingkat properti yang dibaca, tanpa mengunduh foto. Halaman kategori Mamikos memuat daftar melalui JavaScript, sehingga worker tidak menganggap HTML kategori kosong sebagai nol kos dan tidak memakai API internal. Detail dibaca dari satu nilai JSON `var detail`, tanpa menjalankan JavaScript halaman.

Harga bulanan/tahunan Mamikos harus cocok dengan `price_title_formats` dalam rupiah dan periode yang sama. Nominal promo `price_title` tidak menggantikan harga kontrak. Opsi3/6bulan disimpan sebagai total periode; minimum hanya dari `min_month`, tanpa mengarang minimum1bulan atau12bulan. Kamar penuh, harga konflik, pemilik tidak aktif dan penanda sumber belum diperbarui ditahan. Label campur tidak membuktikan izin pasutri atau anak: keduanya harus eksplisit pada `booking_rules` sebelum menjadi kandidat keluarga. Koordinat `detail.latitude/longitude` adalah pin perkiraan portal; field `location` tidak digunakan sebagai pengganti. Tanggal sumber tetap dipertahankan, termasuk tanggal lama atau tidak tersedia. Contoh kos keluarga pada [halaman sumber](https://mamikos.com/room/kost-bekasi-kost-campur-murah-kost-pondok-asri-tipe-standar-tambun-utara-bekasi) juga memperlihatkan alasan pentingnya menahan ketidakcocokan harga antarfield.

Laporan JSON menyimpan `run.coverage` untuk membedakan batas pencarian/detail, jumlah kawasan yang masih segar, kawasan gagal, titik yang terpetakan dan tercakup, serta antrean detail unik yang belum dibaca atau kedaluwarsa. Titik tanpa pemetaan pada suatu provider tidak dihitung sebagai tercakup oleh provider tersebut. Antrean dihitung hanya dari halaman pencarian yang masih segar dan mengabaikan iklan berstatus tersewa; nilainya bukan ukuran seluruh stok portal. `searchLimitReached` atau `detailLimitReached` berarti jatah putaran terpakai, bukan situs memblokir atau inventaris sudah habis.

`run.pacing` mencatat rentang jeda target dan interval awal request yang benar-benar terukur, tanpa menyimpan URL pada telemetry. `durationSeconds` membantu mengukur waktu per situs; sumber paralel dapat tumpang tindih sehingga durasinya tidak dijumlahkan untuk menyatakan lama seluruh proses. Laporan Markdown menampilkan permintaan per putaran terpisah dari jumlah detail kumulatif. Pembatalan ketika menunggu jeda tidak memulai request berikutnya.

HTTP401/403/429 atau halaman tantangan menghentikan situs terkait untuk putaran tersebut tanpa retry, sementara situs lain melanjutkan. Redirect harus tetap pada domain dan path publik yang diizinkan. Perubahan struktur halaman dicatat sebagai kegagalan parser, bukan dianggap nol listing.

## Jadwal dan pemisahan produksi

Template [service crawler](../deploy/rumah-tinggal-rental-crawl.service.example) menjalankan worker sebagai `DynamicUser` dengan state privat di `/var/lib/rumah-tinggal-rental-crawl`. Bundle di `/opt/rumah-tinggal/research-worker` memuat empat script, dua konfigurasi crawler, inventori masjid, inventori koridor, katalog publik untuk deduplikasi, dan dua dataset transit. Pertahankan `scripts/rental_fetch.py` dan hash berkasnya pada manifest saat menyinkronkan bundle.

### Akses jaringan dan penyimpanan

Worker terjadwal memakai namespace jaringan privat dan hanya bisa membuka socket Unix. Ia membaca halaman melalui `/run/rumah-tinggal-rental-fetch.sock`, yang dapat diakses root dan grup `rumah-rental-fetch`. [Service pengambil](../deploy/rumah-tinggal-rental-fetch.service.example) hanya mengirim HTTPS GET dengan header tetap ke URL publik yang lolos pemeriksaan domain, path, dan parameter pada adapter. DNS dan koneksi HTTPS tetap diperlukan. Pengambil mengembalikan status redirect untuk ditinjau. Robots.txt, jeda, dan pembatasan 401/403/429 tetap diterapkan oleh crawler.

Pengambil memakai akun sistem tersendiri dengan akses state privat dan konfigurasi aplikasi diblokir. HTML mentah dikirim kembali lewat socket lokal untuk diproses di memori. Kandidat dan laporan disimpan di direktori state privat. CLI manual tanpa `RENTAL_FETCH_SOCKET` memakai HTTPS langsung. Untuk memakai pengambil terpasang dengan output lokal terpisah, jalankan sebagai pengguna yang memiliki akses socket:

```sh
RENTAL_FETCH_SOCKET=/run/rumah-tinggal-rental-fetch.sock python3 -I scripts/rental_multi_crawler.py --run \
  --providers pinhome,mamikos,jendela360 --max-search 2 --max-detail 2 \
  --output-dir .runtime/research/rental-pilot
```

Untuk instalasi pertama, siapkan bundle sesuai daftar di atas, lalu pasang unit pengambil dan crawler dari root proyek:

```sh
getent group rumah-rental-fetch >/dev/null || groupadd --system rumah-rental-fetch
install -m 0644 deploy/rumah-tinggal-rental-fetch.socket.example /etc/systemd/system/rumah-tinggal-rental-fetch.socket
install -m 0644 deploy/rumah-tinggal-rental-fetch.service.example /etc/systemd/system/rumah-tinggal-rental-fetch.service
install -m 0644 deploy/rumah-tinggal-rental-crawl.service.example /etc/systemd/system/rumah-tinggal-rental-crawl.service
systemctl daemon-reload
systemctl start rumah-tinggal-rental-fetch.socket
```

Socket mengaktifkan pengambil saat ada permintaan. Worker juga menarik unit socket sebagai dependensi setiap dijalankan. Saat memperbarui kode pengambil atau adapter di bundle, restart service pengambil ketika crawler idle agar Python memuat versi baru.

### Jadwal

Tiga timer memulai worker **tiga kali sehari**, dengan waktu acak baru di dalam masing-masing rentang WIB:

| Waktu | Rentang mulai   | Template timer                                                    |
| ----- | --------------- | ----------------------------------------------------------------- |
| Pagi  | **06.20–06.30** | [pagi](../deploy/rumah-tinggal-rental-crawl.timer.example)        |
| Siang | **12.30–13.00** | [siang](../deploy/rumah-tinggal-rental-crawl-siang.timer.example) |
| Sore  | **17.10–17.50** | [sore](../deploy/rumah-tinggal-rental-crawl-sore.timer.example)   |

Semua menunjuk `rumah-tinggal-rental-crawl.service` yang sama; service dan lock mencegah proses ganda. `RandomizedDelaySec` masing-masing 10/30/40 menit dengan `AccuracySec=1us` dan `FixedRandomDelay=no`, sesuai [dokumentasi systemd.timer](https://www.freedesktop.org/software/systemd/man/255/systemd.timer.html). `Persistent=no` melewati jadwal saat server mati, sehingga reboot malam tidak mengejar jadwal yang terlewat. Tidak ada jadwal malam. Rentang di atas adalah waktu mulai; satu proses dibatasi 45 menit. Worker tidak membuka port dan tidak me-restart `rumah-tinggal.service`.

Pasang ketiga template sebagai nama yang sama tanpa akhiran `.example`, lalu aktifkan seluruh timer:

```sh
systemctl daemon-reload
systemctl enable --now rumah-tinggal-rental-crawl.timer rumah-tinggal-rental-crawl-siang.timer rumah-tinggal-rental-crawl-sore.timer
systemctl list-timers 'rumah-tinggal-rental-crawl*.timer'
```

Periksa `latest.json` dan `lastRun.status` untuk membedakan run selesai dengan batas, berhenti karena sumber, dan terinterupsi. Status selesai tidak berarti seluruh detail atau halaman semua kawasan telah habis ditelusuri. Salinan worker perlu disinkronkan ulang setelah script, konfigurasi, inventori masjid, katalog, atau dataset transit berubah; jangan menyinkronkan direktori proyek secara keseluruhan.

[Kurasi 7 November 2026](../research/masjid/publikasi-sewa-ihrish-2026-11-07.md) memakai hasil run sore 6 November, memeriksa ulang 61 halaman dan menambahkan 50 penawaran menjadi 536. Sebanyak 11 kandidat baru ditahan; 486 penawaran sebelumnya dipertahankan. Keenam provider pada putaran normal selesai dengan batas pengambilan dan aggregate exit0.

[Kurasi 5 November 2026](../research/masjid/publikasi-sewa-ihrish-2026-11-05.md) memeriksa ulang 86 halaman dan menambahkan 76 penawaran menjadi 486. Parser Brighton menerima satu objek penawaran atau daftar berisi satu objek; daftar ambigu ditahan sebagai kegagalan detail yang dapat dilanjutkan. Katalog publik tetap Jabodetabek, sedangkan sasaran pencarian tetap 78 masjid Ihrish.

Worker menghasilkan **kandidat privat untuk kurasi**, bukan penerbitan otomatis. Setelah peninjauan, perubahan katalog tetap melalui `research/rentals.json`, sidecar `research/rental-locations.json`, builder, validasi, dan proses rilis biasa. Hasil pencarian yang hilang tidak menghapus listing kurasi secara otomatis.

Rujukan sumber: [robots Pinhome](https://www.pinhome.id/robots.txt), [kategori rumah Kranji](https://www.pinhome.id/sewa/rumah/jawa-barat/bekasi/bekasi-barat/kranji), dan [kategori apartemen Cempaka Putih](https://www.pinhome.id/sewa/apartemen/dki-jakarta/jakarta-pusat/cempaka-putih). Pemetaan awal kawasan juga dibantu pemeriksaan satu kali titik masjid pada OpenStreetMap/Nominatim dengan cache dan satu thread, mengikuti [kebijakan Nominatim](https://operations.osmfoundation.org/policies/nominatim/). Worker harian tidak melakukan geocoding ulang.


## Rukita — penambahan 7 November 2026

Sumber ketujuh membaca sitemap publik `/place/sitemap.xml`, menyaring slug lokalitas sebelum detail, lalu mengambil koordinat `LodgingBusiness` dan harga tipe kamar tersedia dari properti yang sama. Jatah satu search/20 detail, kuota dua per masjid, jeda 2–5 detik dan paralel dua provider tetap berlaku; batas gabungan 289 search/560 detail. Ini penemuan kandidat kos, bukan publikasi otomatis atau seluruh inventaris Rukita. Detail berubah, kamar penuh dan harga ambigu ditahan.

[Hasil uji sumber](../research/masjid/sumber-rukita-olx-facebook-2026-11-07.md) mencatat pilot 20 detail, delapan harga tipe yang cocok browser, serta OLX yang kembali timeout dan Facebook Marketplace yang ditolak robots. [Kurasi sore](../research/masjid/hasil-scraping-sore-2026-11-07.md) menambah 15 penawaran menjadi 593. Tiga timer dan 78 target Ihrish tidak berubah.


## Fase VCM — 7 November 2026

Fase ini mempertahankan radius mentah **1,5 km**, tujuh sumber terkonfigurasi, paralel dua provider, dan tiga jadwal harian. Enam sumber terpetakan mempunyai jatah hingga 12 detail masing-masing, sehingga batas efektif detail adalah 72 per putaran, bukan batas gabungan mode penuh 560. Filter lokalitas dan titik tetap berlaku; jumlah nyata dapat lebih kecil. Tidak ada perubahan master 78 masjid atau penghapusan listing lama.

Pengguna memilih fokus VCM terlebih dahulu dan menunda browser bersama. Xvfb/noVNC, port baru, nginx, dan login OLX/Facebook tidak disiapkan pada tahap ini. [Hasil kurasi VCM](../research/masjid/fokus-vcm-2026-11-07.md) memisahkan harga bulanan, paket tahunan, tanggal sumber, dan titik yang masih perlu diperiksa.


## Kurasi pasutri dan situs alternatif — 9 November 2026

[Hasil pencarian pasutri](../research/masjid/pasutri-vcm-2026-11-09.md) memakai kebutuhan dua dewasa tanpa anak, pembayaran bulanan atau tahunan, dengan anggaran belum ditentukan. Izin pasutri diperiksa terpisah dari izin anak; label campur tidak cukup. Singgahsini Cireundeu 9 ditinjau manual memakai harga normal pada DOM dan promo yang eksplisit hanya bulan pertama, dengan biaya berdua tetap diungkapkan. Guard harga otomatis tidak diubah.

HIKOST dan JKTLiving mengizinkan halaman publik yang diuji melalui robots. Dua kontrakan HIKOST ditambahkan lewat kurasi manual; metadata situs lain yang bertentangan dengan deskripsi ditahan. HIKOST belum masuk tujuh provider terjadwal. PIM 2 belum memiliki titik dan PIM 3/Cherokee berada di luar radius VCM; keduanya tidak dianggap hasil dalam radius hanya karena kawasan Cinere. Tidak ada perubahan cron, radius, inventori78, akun, port atau browser bersama.

## Koridor tambahan: Tangerang–Duri, LRT Jatimulya–Pancoran dan TransJakarta Koridor 13

Mode `--corridor-only` memakai inventori 28 stasiun KRL/MRT secara bawaan. Opsi `--corridor-file` memilih inventori lain di folder `research/` dengan skema yang sama. File selain bawaan memakai folder state sendiri `.runtime/research/corridor-crawl-<nama-file>`, sehingga state 28 stasiun tidak tertimpa. Opsi ini hanya berlaku bersama `--corridor-only`.

- [Tangerang–Duri](../research/koridor-tangerang-duri.json): 11 stasiun KRL lintas Tangerang, dari Duri sampai Tangerang.
- [TransJakarta Koridor 13 Ciledug–Tegal Mampang](../research/koridor-transjakarta-13-ciledug-tegal-mampang.json): 15 halte dari rute `tj-13` di `public/data/mobility.geojson`, hanya poligon BIG dalam 500 m. File ini memakai `transitRadiusKm` 0,7, konvensi halte; tanpa kunci itu koridor memakai 1,5 km.
- [LRT Jatimulya–Pancoran](../research/koridor-lrt-jatimulya-pancoran.json): 10 stasiun LRT Jabodebek lintas Bekasi, yaitu Jatimulya, Bekasi Barat, Cikunir 2, Cikunir 1, Jatibening Baru, Halim, Cawang, Ciliwung, Cikoko, dan Pancoran.

Titik stasiun berasal dari node OpenStreetMap yang sudah ada di `public/data/transit.geojson` dan `public/data/mobility.geojson`. Kelurahan pencarian adalah poligon BIG yang beririsan dengan radius 500 m dari titik stasiun, dilengkapi dari hasil 1 km hingga minimal tiga kelurahan. Slug Pinhome diturunkan dari nama BIG dan tetap hipotesis sampai halaman portal terbuka. Halaman yang tidak membuktikan filter kelurahan ditolak oleh crawler, misalnya kelurahan Kalideres, dan tidak diakali.

```sh
python3 -I scripts/rental_multi_crawler.py --run --corridor-only \
  --corridor-file research/koridor-tangerang-duri.json --max-search 30 --max-detail 24
```

Hasil kandidat tetap berada di `.runtime/research` dan belum masuk katalog publik sebelum dikurasi. Aturan penghuni (`residentPolicy.marriedCouplesAllowed`) hanya tersedia untuk sumber yang menyatakannya; nilai kosong berarti belum terbukti, bukan diizinkan.
