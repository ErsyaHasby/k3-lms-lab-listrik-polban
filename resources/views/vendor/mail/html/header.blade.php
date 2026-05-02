@props(['url'])
<tr>
<td class="header">
<a href="{{ $url }}" style="display: inline-block;">
    <img src="data:image/png;base64,{{ base64_encode(file_get_contents(public_path('images/MASTER-LOGO-POLBAN.png'))) }}" class="logo" alt="Polban Logo">
    <img src="data:image/png;base64,{{ base64_encode(file_get_contents(public_path('images/LOGO_JTE.png'))) }}" class="logo" alt="JTE Logo" style="margin-left: 10px;">
</a>
</td>
</tr>
