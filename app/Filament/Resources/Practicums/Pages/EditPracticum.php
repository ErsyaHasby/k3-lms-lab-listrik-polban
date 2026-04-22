<?php

namespace App\Filament\Resources\Practicums\Pages;

use App\Filament\Resources\Practicums\PracticumResource;
use Filament\Actions\DeleteAction;
use Filament\Actions\ViewAction;
use Filament\Resources\Pages\EditRecord;

class EditPracticum extends EditRecord
{
    protected static string $resource = PracticumResource::class;

    protected function getHeaderActions(): array
    {
        return [
            ViewAction::make(),
            DeleteAction::make(),
        ];
    }

    protected function handleRecordUpdate(\Illuminate\Database\Eloquent\Model $record, array $data): \Illuminate\Database\Eloquent\Model
    {
        // Store repeater data before updating
        $masterItemsData = $data['masterItems'] ?? [];
        $masterInstructionsData = $data['masterInstructions'] ?? [];

        // Remove from data to prevent direct assignment
        unset($data['masterItems'], $data['masterInstructions']);

        // Update the record
        $record->update($data);

        // Sync relationships after update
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
