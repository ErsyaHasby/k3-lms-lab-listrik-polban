<?php

namespace App\Filament\Resources\Practicums\Pages;

use App\Filament\Resources\Practicums\PracticumResource;
use Filament\Actions;
use Filament\Resources\Pages\CreateRecord;

class CreatePracticum extends CreateRecord
{
    protected static string $resource = PracticumResource::class;

    protected function handleRecordCreation(array $data): \Illuminate\Database\Eloquent\Model
    {
        // Store repeater data before creating
        $masterItemsData = $data['masterItems'] ?? [];
        $masterInstructionsData = $data['masterInstructions'] ?? [];

        // Remove from data to prevent direct assignment
        unset($data['masterItems'], $data['masterInstructions']);

        // Create the record
        $record = static::getModel()::create($data);

        // Sync relationships after creation
        $this->syncRelationships($record, $masterItemsData, $masterInstructionsData);

        return $record;
    }

    private function syncRelationships($record, $masterItemsData, $masterInstructionsData): void
    {
        // Sync masterItems with pivot data
        if (!empty($masterItemsData)) {
            $itemsData = collect($masterItemsData)
                ->filter(fn($item) => !empty($item['master_item_id']))
                ->mapWithKeys(fn($item) => [
                    $item['master_item_id'] => [
                        'quantity' => $item['quantity'] ?? 1,
                        'specifications' => $item['specifications'] ?? null,
                        'required' => $item['required'] ?? false,
                    ]
                ])
                ->toArray();

            $record->masterItems()->sync($itemsData);
        }

        // Sync masterInstructions with step numbers
        if (!empty($masterInstructionsData)) {
            $instructionsData = collect($masterInstructionsData)
                ->filter(fn($row) => !empty($row['master_instruction_id']))
                ->values()
                ->mapWithKeys(fn($row, $index) => [
                    $row['master_instruction_id'] => ['step_number' => $index + 1]
                ])
                ->toArray();

            $record->masterInstructions()->sync($instructionsData);
        }
    }
}
