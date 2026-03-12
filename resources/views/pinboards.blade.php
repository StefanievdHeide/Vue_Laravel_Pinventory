<x-layout>

    <div class="col" id="app">

        <x-divider text="Create Pinboard" class="m-5" />
            <button-add-board @createBoard="setBoardTitle"></button-add-board>
        <x-divider text="Pinboards" class="m-5" />

        <div class="row justify-content-center">
            <div class="d-flex flex-wrap justify-content-center" >
                <Pinboards><Pinboards>
            </div>
        </div>

    </div>

</x-layout>