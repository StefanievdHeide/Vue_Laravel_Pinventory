<x-layout>

    <div class="col pinboardView__Drag" id="app">

        <x-divider text="Create Pinboard" class="m-5" />

            <div class="d-flex justify-content-around">
                <button-add-board></button-add-board>
            </div>

            <div>
                <create-pinboard></create-pinboard>
            </div>
            
        <x-divider text="Pinboards" class="m-5" />

        <div class="row justify-content-center">
            <div class="d-flex flex-wrap justify-content-center" >
                <Pinboard-View></Pinboard-View>
            </div>
        </div>

    </div>

</x-layout>