<x-layout>

    <div class="col" id="app">

        <x-divider text="Add Pin" class="m-5" />

        <div class="d-flex justify-content-center">
            <button-add-pin></button-add-pin>
        </div>

        <x-divider text="Pin Vault" class="m-5" />

        <div class="row justify-content-center">
            <div class="d-flex flex-wrap justify-content-center" >
                <gallery-cards></gallery-cards>
            </div>
        </div>

    </div>

</x-layout>