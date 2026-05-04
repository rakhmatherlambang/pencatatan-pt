
Product Requirements Document (PRD): Sistem Pencatatan Pelaporan Operasional (JPT, DMP, LANGSIR, PBM)

1. Pendahuluan
Dokumen ini menjelaskan spesifikasi fungsional, teknis, dan arsitektur data untuk pengembangan aplikasi pencatatan pelaporan operasional kapal dan logistik. Aplikasi ini akan mendigitalisasi proses input, kalkulasi, dan pencetakan laporan untuk kategori JPT, DMP, LANGSIR, dan PBM yang sebelumnya menggunakan *spreadsheet* manual, guna memastikan integritas data, kalkulasi otomatis, dan kemudahan rekapitulasi.

2. Aktor & Manajemen Pengguna (Role-Based Access Control)
Berdasarkan kebutuhan operasional dan struktur otorisasi laporan, sistem akan memiliki tiga peran pengguna utama:
Peran (Role)
Deskripsi & Hak Akses
 
Administrator
Memiliki akses penuh ke sistem. Dapat menambah/menghapus pengguna (user management), mengelola master data (daftar agen, jenis barang), serta memiliki hak untuk menghapus *history* pelaporan jika terjadi kesalahan fatal.
Operasional
Fokus pada *data entry*. Berhak membuat pelaporan baru, mengelola form dinamis (menambah list dan sub-list biaya), serta mengedit laporan yang masih berstatus "Draft".
Finance / Kasir
Fokus pada validasi dan pengeluaran dokumen. Berhak melihat (View-only) seluruh history laporan, mencetak PDF dan Excel, serta menandai laporan sebagai "Final" atau "Selesai".


3. Arsitektur Database (Skema Relasional)
Untuk mendukung form dinamis yang memiliki "List Utama" dan "Sub-list" tanpa batas, struktur *database* perlu dinormalisasi. Berikut adalah rancangan tabel utama:
Tabel: users
Menyimpan data otentikasi dan profil pengguna.
- id (Primary Key, UUID/BigInt)
- nama_lengkap (Varchar)
- email (Varchar, Unique)
- password (Hash)
- role (Enum: 'admin', 'operasional', 'kasir')
- created_at, updated_at (Timestamp)


Tabel: laporan_header
Menyimpan metadata dan identitas utama dari sebuah pelaporan operasional.
- id (Primary Key, UUID/BigInt)
- user_id (Foreign Key -> users.id)
- jenis_pelaporan (Enum: 'JPT', 'DMP', 'LANGSIR', 'PBM')
- periode_bulan (Varchar, misal: 'April')
- periode_tahun (Year)
- nama_kapal (Varchar)
- tanggal_masuk (Varchar/Date)
- agen (Varchar)
- shipper (Varchar)
- jenis_barang (Varchar)
- tonase (Decimal 10,3)
- total_pembayaran_keseluruhan (Decimal 15,2)
- status (Enum: 'draft', 'final')
- created_at, updated_at (Timestamp)


Tabel: laporan_grup_biaya (List Utama)
Menyimpan kategori biaya besar di dalam satu laporan (contoh: PELINDO, ORGANDA, KSOP Panjang).
- id (Primary Key)
- laporan_id (Foreign Key -> laporan_header.id)
- nama_grup (Varchar, contoh: 'PELINDO')
- total_grup (Decimal 15,2) -> Otomatis dikalkulasi dari sublist
- urutan (Int) -> Untuk menjaga urutan saat dicetak
- created_at, updated_at (Timestamp)


Tabel: laporan_item_biaya (Sub-list)
Menyimpan rincian item biaya yang berada di bawah grup biaya (List Utama).
- id (Primary Key)
- grup_biaya_id (Foreign Key -> laporan_grup_biaya.id)
- uraian (Text, contoh: 'Biaya Materai', 'R/K = Rp 1.500 x 5.250 MT')
- nominal (Decimal 15,2)
- urutan (Int)
- created_at, updated_at (Timestamp)



4. Alur Kerja Aplikasi (Workflow)
4.1 Pembuatan Laporan (Data Entry)
Pengguna memilih jenis laporan (JPT/DMP/LANGSIR/PBM) dari antarmuka Beranda.
Sistem membuka form kosong. Pengguna mengisi informasi *Header* (Kapal, Agen, Tonase, dll).
Pengguna menekan tombol "Tambah Grup Biaya". Sistem merender satu baris besar.
Di dalam baris besar tersebut, pengguna menekan "Tambah Uraian Biaya".
Saat angka rupiah dimasukkan pada level Uraian, sistem melakukan kalkulasi *real-time* menggunakan JavaScript. Nilai "total_grup" dan "total_pembayaran_keseluruhan" akan langsung ter-update di layar tanpa *refresh*.
Data dapat disimpan sementara sebagai "Draft" atau di-submit menjadi "Final".
4.2 Penyajian Data & Ekspor
Dashboard: Mengambil *query* agregasi dari `laporan_header` berdasarkan `jenis_pelaporan` dan bulan berjalan. Data disajikan dalam bentuk *Chart*.
History Laporan: Tabel daftar laporan dengan fitur pencarian (Search) berdasarkan nama kapal atau rentang tanggal.
Cetak PDF: Sistem akan mengkueri `laporan_header`, melakukan `JOIN` dengan `laporan_grup_biaya` dan `laporan_item_biaya` secara berurutan (*Order By urutan*), lalu merender HTML ke PDF dengan *layout* yang menyertakan format tanda tangan (Menyetujui, Mengetahui, Dibuat).

5. Tumpukan Teknologi (Tech Stack) yang Disarankan
Mengingat kompleksitas perhitungan *real-time* di sisi klien dan kebutuhan relasi database yang terstruktur, tumpukan teknologi berikut sangat direkomendasikan:
Frontend: React (sangat ideal untuk menangani *state* form dinamis yang memiliki hierarki *parent-child* bersarang seperti list dan sub-list tanpa mengalami kendala performa).
Backend & API: Laravel (framework ini memiliki ORM atau *Object-Relational Mapping* yang sangat kuat untuk menangani relasi basis data kompleks `One-to-Many` antara header, grup, dan item laporan).
Database: PostgreSQL atau MySQL (wajib menggunakan database relasional untuk menjaga integritas transaksi keuangan).
