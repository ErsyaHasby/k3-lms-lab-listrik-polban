<?php
namespace Database\Seeders;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class MasterHazardAnalysisSeeder extends Seeder
{
    public function run(): void
    {
        $analyses = [
            [1,'Kabel bertegangan tersentuh','4','C','Eliminasi : Memastikan sumber listrik dalam kondisi OFF sebelum melakukan tracing kabel.\nSubstitusi : Menggunakan alat multimeter untuk medeteksi tegangan sebelum menyentuh kabel.\nPerancangan : Menyediakan isolasi kabel dan penutup panel yang baik.\nAdministrasi : Melakukan pengecekan tegangan sebelum melakukan pekerjaan pada kabel.\nAPD : Menggunakan sarung tangan isolasi.'],
            [2,'Isolasi kabel rusak','3','C','Eliminasi : Mengganti kabel yang memiliki isolasi rusak.\nSubstitusi : Menggunakan kabel dengan kualitas isolasi yang lebih baik.\nPerancangan : Menggunakan pelindung kabel atau conduit.\nAdministrasi : Melakukan pemeriksaan kondisi kabel sebelum praktikum.\nAPD : Menggunakan sarung tangan kerja.'],
            [3,'Posisi kerja tidak ergonomi','3','C','Eliminasi : Menghindari posisi kerja yang tidak stabil atau berbahaya.\nSubstitusi : Menggunakan alat bantu seperti tangga atau kursi kerja.\nPerancangan : Menyediakan area kerja yang cukup dan aman.\nAdministrasi : Mengatur posisi kerja yang aman saat melakukan tracing kabel.\nAPD : Menggunakan sepatu safety.'],
            [4,'Terminal panel terbuka','4','C','Eliminasi : Memastikan sumber listrik dalam kondisi OFF sebelum pemasangan instalasi.\nSubstitusi : Menggunakan terminal berisolasi.\nPerancangan : Menggunakan panel dengan penutup.\nAdministrasi : Melakukan pemasangan instalasi sesuai prosedur praktikum.\nAPD : Menggunakan sarung tangan isolasi.'],
            [5,'Salah sambung kabel','3','C','Eliminasi : Memastikan gambar rangkaian dipahami sebelum pemasangan kabel.\nSubstitusi : Menggunakan kabel dengan kode warna sesuai standar.\nPerancangan : Menyediakan diagram rangkaian pada panel.\nAdministrasi : Melakukan pengecekan sambungan sebelum sumber dihidupkan.\nAPD : Menggunakan sarung tangan kerja.'],
            [6,'Instalasi dalam keadaan bertegangan','4','C','Eliminasi : Mematikan sumber listrik sebelum melakukan pemasangan instalasi.\nSubstitusi : Menggunakan saklar pemutus daya utama.\nPerancangan : Menyediakan indikator tegangan pada panel.\nAdministrasi : Memastikan tidak ada tegangan sebelum bekerja pada instalasi.\nAPD : Menggunakan sarung tangan isolasi.'],
            [7,'Penempatan alat kerja tidak sesuai','2','C','Eliminasi : Menghilangkan alat yang tidak digunakan dari area kerja.\nSubstitusi : Menggunakan tempat penyimpanan alat kerja.\nPerancangan : Menyediakan meja kerja atau toolbox.\nAdministrasi : Menjaga area kerja tetap rapi selama praktikum.\nAPD : Menggunakan sepatu safety.'],
            [8,'Kabel terbuka','4','C','Eliminasi : Menutup atau mengganti kabel yang terbuka.\nSubstitusi : Menggunakan kabel dengan isolasi yang baik.\nPerancangan : Menggunakan terminal box pada motor.\nAdministrasi : Melakukan pemeriksaan kabel sebelum pemasangan.\nAPD : Menggunakan sarung tangan isolasi.'],
            [9,'Salah penyambungan kabel','3','C','Eliminasi : Memastikan diagram sambungan motor dipahami sebelum pemasangan.\nSubstitusi : Menggunakan kabel dengan kode warna sesuai standar.\nPerancangan : Menyediakan diagram sambungan motor pada panel.\nAdministrasi : Melakukan pengecekan sambungan sebelum motor dijalankan.\nAPD : Menggunakan sarung tangan kerja.'],
            [10,'Rangkaian bertegangan','4','C','Eliminasi : Memastikan sumber listrik dimatikan sebelum melakukan pengecekan rangkaian.\nSubstitusi : Menggunakan alat penguji tegangan sebelum menyentuh rangkaian.\nPerancangan : Menyediakan panel kontrol dengan pemutus daya utama.\nAdministrasi : Melakukan pengujian rangkaian sesuai prosedur praktikum.\nAPD : Menggunakan sarung tangan isolasi.'],
            [11,'Lonjakan arus awal','3','C','Eliminasi : Memastikan rangkaian terpasang dengan benar sebelum pengujian.\nSubstitusi : Menggunakan pengaman seperti MCB atau fuse.\nPerancangan : Menyediakan sistem proteksi arus pada rangkaian.\nAdministrasi : Melakukan pemeriksaan rangkaian sebelum pengoperasian.\nAPD : Menggunakan sarung tangan kerja.'],
            [12,'Penggunaan alat ukur yang salah','4','B','Eliminasi : Menghindari penggunaan alat ukur yang tidak sesuai.\nSubstitusi : Menggunakan alat ukur sesuai dengan parameter pengujian.\nPerancangan : Menyediakan alat ukur dengan spesifikasi yang sesuai.\nAdministrasi : Mengikuti prosedur penggunaan alat ukur.\nAPD : Menggunakan kacamata pelindung.'],
            [13,'Tidak menggunakan APD','4','B','Eliminasi : Menghindari pekerjaan pada rangkaian listrik tanpa perlindungan.\nSubstitusi : Menggunakan APD yang sesuai dengan pekerjaan kelistrikan.\nPerancangan : Menyediakan APD pada area praktikum.\nAdministrasi : Mewajibkan penggunaan APD sebelum praktikum dimulai.\nAPD : Sarung tangan isolasi dan kacamata pelindung.'],
            [14,'Penempatan barang kerja tidak sesuai','2','C','Mitigasi sesuai hirarki kontrol K3.'],
            [15,'Salah pemasangan MCB','3','C','Mitigasi sesuai hirarki kontrol K3.'],
            [16,'Terminal terbuka','4','C','Mitigasi sesuai hirarki kontrol K3.'],
            [17,'Sambungan terminal longgar','3','C','Mitigasi sesuai hirarki kontrol K3.'],
            [18,'Koneksi Lilitan Motor Salah','4','B','Mitigasi sesuai hirarki kontrol K3.'],
            [19,'Kegagalan Mekanik/Elektrikal Interlock','4','B','Mitigasi sesuai hirarki kontrol K3.'],
            [20,'Motor Tidak Terlindungi (poros)','4','C','Mitigasi sesuai hirarki kontrol K3.'],
            [21,'Sentuhan pada Terminal Utama MCB 3 Fasa','3','C','Mitigasi sesuai hirarki kontrol K3.'],
            [22,'Gangguan saat MCB 3 Fasa di-ON-kan','4','A','Mitigasi sesuai hirarki kontrol K3.'],
            [23,'Kontak dengan motor saat berputar','4','C','Mitigasi sesuai hirarki kontrol K3.'],
            [24,'Mengukur Arus Inrush tanpa APD','4','B','Mitigasi sesuai hirarki kontrol K3.'],
            [25,'Salah Koneksi Jumper/Kabel Daya ke Komponen Proteksi','3','C','Mitigasi sesuai hirarki kontrol K3.'],
            [26,'Salah Setting Komponen Proteksi','3','C','Mitigasi sesuai hirarki kontrol K3.'],
            [27,'Kondisi wiring yang berantakan','2','C','Mitigasi sesuai hirarki kontrol K3.'],
            [28,'Koneksi kabel Longgar','3','C','Mitigasi sesuai hirarki kontrol K3.'],
            [29,'Sumber ON saat merangkai','4','B','Mitigasi sesuai hirarki kontrol K3.'],
            [30,'Menyentuh Dummy Load yang Panas','2','C','Mitigasi sesuai hirarki kontrol K3.'],
            [31,'Melakukan Koreksi Rangkaian saat sistem masih ON','4','A','Mitigasi sesuai hirarki kontrol K3.'],
            [32,'Kebisingan keras saat MCB trip','2','D','Mitigasi sesuai hirarki kontrol K3.'],
            [33,'Sudut bodi motor yang tajam','2','B','Mitigasi sesuai hirarki kontrol K3.'],
            [34,'Motor yang besar dan berat','3','B','Mitigasi sesuai hirarki kontrol K3.'],
            [35,'Tegangan yang diuji tinggi','3','B','Mitigasi sesuai hirarki kontrol K3.'],
            [36,'Muatan listrik tersisa pada belitan motor setelah pengujian','3','B','Mitigasi sesuai hirarki kontrol K3.'],
            [37,'Probe pada alat ukur menyentuh bagian konduktor lain','2','B','Mitigasi sesuai hirarki kontrol K3.'],
            [38,'Terminal motor terbuka saat pemasangan kabel','3','C','Mitigasi sesuai hirarki kontrol K3.'],
            [39,'Sambungan kabel tidak kencang','3','B','Mitigasi sesuai hirarki kontrol K3.'],
            [40,'Poros motor berputar','3','C','Mitigasi sesuai hirarki kontrol K3.'],
            [41,'Motor bergetar saat start','2','B','Mitigasi sesuai hirarki kontrol K3.'],
            [42,'Salah Koneksi Kabel ke Terminal Blok','4','C','Mitigasi sesuai hirarki kontrol K3.'],
            [43,'Beban Berlebihan pada Rangkaian','3','C','Mitigasi sesuai hirarki kontrol K3.'],
            [44,'Penggunaan Alat Ukur Rusak atau tidak terkalibrasi','3','B','Mitigasi sesuai hirarki kontrol K3.'],
            [45,'Mencoba Memperbaiki Wiring saat rangkaian ON','4','A','Mitigasi sesuai hirarki kontrol K3.'],
            [46,'Kondisi kabel alat ukur terkelupas','3','C','Mitigasi sesuai hirarki kontrol K3.'],
            [47,'Alat uji tidak terkalibrasi atau rusak','3','B','Mitigasi sesuai hirarki kontrol K3.'],
            [48,'Area kerja sempit atau licin','2','C','Mitigasi sesuai hirarki kontrol K3.'],
            [49,'Malfungsi mekanik pada tuas pemutar kunci','2','C','Mitigasi sesuai hirarki kontrol K3.'],
            [50,'Timbulnya bunga api (Arc Flash)','5','B','Mitigasi sesuai hirarki kontrol K3.'],
            [51,'Kesalahan urutan pengoperasian (SOP tidak urut)','5','B','Mitigasi sesuai hirarki kontrol K3.'],
            [52,'Melepas ES saat sistem ternyata masih bertegangan','5','B','Mitigasi sesuai hirarki kontrol K3.'],
            [53,'Kegagalan kontak pentanahan','4','B','Mitigasi sesuai hirarki kontrol K3.'],
            [54,'Menyentuh terminal/bushing trafo saat inject tegangan','4','C','Mitigasi sesuai hirarki kontrol K3.'],
            [55,'Kabel probe Megger tidak terpasang kencang','3','C','Mitigasi sesuai hirarki kontrol K3.'],
            [56,'Belum melepas titik netral trafo ke tanah sebelum diuji','3','B','Mitigasi sesuai hirarki kontrol K3.'],
            [57,'Posisi kerja terlalu dekat dengan bagian bertegangan','5','B','Mitigasi sesuai hirarki kontrol K3.'],
            [58,'Kebocoran isolator/bushing yang sudah retak','4','B','Mitigasi sesuai hirarki kontrol K3.'],
        ];

        foreach ($analyses as [$id, $potensi, $severity, $freq, $mitigasi]) {
            \App\Models\MasterHazardAnalysis::create([
                'potensi_bahaya' => $potensi,
                'severity' => $severity,
                'frequensi' => $freq,
                'mitigasi' => $mitigasi,
            ]);
        }
    }
}
