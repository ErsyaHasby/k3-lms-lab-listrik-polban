<?php

namespace App\Providers;

use App\Models\AdminLog;
use App\Models\Course;
use App\Models\Lab;
use App\Models\MasterHazard;
use App\Models\MasterInstruction;
use App\Models\MasterItem;
use App\Models\Practicum;
use App\Models\User;
use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        // Trust proxies for HTTPS detection when behind reverse proxy
        if (config('app.env') === 'production') {
            \Illuminate\Support\Facades\URL::forceScheme('https');
            request()->server->set('HTTPS', 'on');
        }
        
        Vite::prefetch(concurrency: 3);
        $this->registerAdminLogObservers();
    }

    protected function registerAdminLogObservers(): void
    {
        $modelsToLog = [
            Course::class,
            Lab::class,
            Practicum::class,
            // Logbook tidak di-log karena ini untuk mahasiswa, bukan admin action
            MasterItem::class,
            MasterHazard::class,
            MasterInstruction::class,
            User::class,
        ];

        foreach ($modelsToLog as $modelClass) {
            $modelClass::created(function ($model) use ($modelClass) {
                AdminLog::log('create', class_basename($modelClass), $model->getKey());
            });
            $modelClass::updated(function ($model) use ($modelClass) {
                AdminLog::log('update', class_basename($modelClass), $model->getKey());
            });
            $modelClass::deleted(function ($model) use ($modelClass) {
                AdminLog::log('delete', class_basename($modelClass), $model->getKey());
            });
        }
    }
}
