<div class="grid grid-cols-12 items-start gap-2 px-2 py-1">
	<div class="col-span-4">
		<div class="font-medium">{{ $m->potensi_bahaya }}</div>
		<div class="text-xs text-gray-500">Prioritas: <span class="font-semibold">{{ $m->prioritas_bahaya }}</span></div>
	</div>
	<div class="col-span-2">
		<div class="text-sm">{{ $m->frequensi }} <span class="text-xs text-gray-500">({{ $m->frequensi_text }})</span></div>
	</div>
	<div class="col-span-2">
		<div class="text-sm">{{ $m->severity }} <span class="text-xs text-gray-500">({{ $m->severity_text }})</span></div>
	</div>
	<div class="col-span-2">
		<div class="text-sm font-bold">{{ $m->risk_rating }}</div>
	</div>
	<div class="col-span-2">
		<div class="text-xs text-gray-600">{{ $m->mitigasi }}</div>
	</div>
</div>
