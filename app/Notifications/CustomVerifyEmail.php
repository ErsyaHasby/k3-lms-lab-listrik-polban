<?php

namespace App\Notifications;

use Illuminate\Auth\Notifications\VerifyEmail;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Support\Facades\Lang;

class CustomVerifyEmail extends VerifyEmail
{
    /**
     * Get the verify email notification mail message for the given URL.
     *
     * @param  string  $url
     * @return \Illuminate\Notifications\Messages\MailMessage
     */
    protected function buildMailMessage($url)
    {
        return (new MailMessage)
            ->subject(Lang::get('Verifikasi Alamat Email - K3 Lab Polban'))
            ->greeting('Halo!')
            ->line(Lang::get('Terima kasih telah mendaftar di Sistem K3 Lab JTE Polban. Silakan klik tombol di bawah ini untuk memverifikasi alamat email Anda dan mengaktifkan akun Anda.'))
            ->action(Lang::get('Verifikasi Email'), $url)
            ->line(Lang::get('Jika Anda tidak merasa mendaftar di layanan kami, Anda dapat mengabaikan email ini.'))
            ->salutation('Salam Keselamatan,' . "\n" . 'Tim K3 Lab JTE Polban');
    }
}
