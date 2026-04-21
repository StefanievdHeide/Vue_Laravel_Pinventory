<!DOCTYPE html>
<html>
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Home</title>
        @vite(['resources/css/app.scss', 'resources/js/app.js'])
    </head>
    <body>

        <div class="page">

            <x-sidebar/>

            <div class="main">
                <div class="container mt-4">
                    {{ $slot }}
                </div>

                <x-footer 
                    business="" 
                    github="https://github.com/StefanievdHeide" 
                    linkedin="https://www.linkedin.com/in/stefanievdheide/">
                </x-footer>

            </div>
            
        </div>
    </body>
    
</html>