<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class MasterHazardSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $hazards = [
            [
                'title' => 'Bahan Korosif',
                'description' => 'Bahan kimia yang dapat merusak jaringan hidup dan material. Contoh: asam kuat, basa kuat.',
                'icon' => 'fas fa-exclamation-triangle'
            ],
            [
                'title' => 'Bahan Mudah Terbakar',
                'description' => 'Bahan yang mudah menyala dan terbakar. Contoh: alkohol, eter, aseton.',
                'icon' => 'fas fa-fire'
            ],
            [
                'title' => 'Bahan Beracun',
                'description' => 'Bahan yang dapat menyebabkan keracunan jika tertelan, terhirup, atau kontak kulit.',
                'icon' => 'fas fa-skull-crossbones'
            ],
            [
                'title' => 'Bahaya Listrik',
                'description' => 'Risiko sengatan listrik dari peralatan listrik yang tidak aman atau kabel yang rusak.',
                'icon' => 'fas fa-bolt'
            ],
            [
                'title' => 'Kontaminasi Biologis',
                'description' => 'Risiko kontaminasi dari mikroorganisme patogen atau bahan biologis berbahaya.',
                'icon' => 'fas fa-biohazard'
            ],
            [
                'title' => 'Peralatan Tajam',
                'description' => 'Risiko luka dari peralatan tajam seperti pisau, jarum, atau kaca pecah.',
                'icon' => 'fas fa-cut'
            ],
            [
                'title' => 'Radiasi',
                'description' => 'Paparan radiasi dari sumber radioaktif atau peralatan yang memancarkan radiasi.',
                'icon' => 'fas fa-radiation'
            ],
            [
                'title' => 'Tekanan Tinggi',
                'description' => 'Risiko ledakan atau pecah dari wadah bertekanan tinggi atau reaksi eksotermik.',
                'icon' => 'fas fa-compress-arrows-alt'
            ],
            [
                'title' => 'Suhu Ekstrem',
                'description' => 'Risiko luka bakar dari suhu sangat tinggi atau sangat rendah.',
                'icon' => 'fas fa-thermometer-full'
            ],
            [
                'title' => 'Debu dan Aerosol',
                'description' => 'Risiko iritasi pernapasan dari debu halus atau aerosol kimia.',
                'icon' => 'fas fa-wind'
            ],
            [
                'title' => 'Kebisingan',
                'description' => 'Paparan suara bising yang dapat merusak pendengaran.',
                'icon' => 'fas fa-volume-up'
            ],
            [
                'title' => 'Cahaya Intens',
                'description' => 'Paparan cahaya sangat terang yang dapat merusak mata.',
                'icon' => 'fas fa-lightbulb'
            ],
        ];

        foreach ($hazards as $hazard) {
            \App\Models\MasterHazard::create($hazard);
        }
    }
}
