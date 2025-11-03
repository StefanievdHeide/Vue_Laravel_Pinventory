<!DOCTYPE html>
<html>
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Home</title>
        @vite(['resources/css/app.scss', 'resources/js/app.js'])
    </head>
    <body>

        <x-sidebar/>
        <div class="main">
            <div class="container-fluid mt-4">
                <div class="row mt-5">
                    {{ $slot }}
                </div>
            </div>
        </div>
    </body>
    
</html>