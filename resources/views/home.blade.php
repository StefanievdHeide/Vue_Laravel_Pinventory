<x-layout>

    <div class="col" id="app">

        <div class="row justify-content-center">
            <div class="d-flex flex-wrap justify-content-center" >
                <x-hero title="Pinventory">
                    Welcome to my Pinventory website, a little demo of my Pin collection project. <br>
                    You can digitize your pin collection on this website, and create your own pin inspired by the Call Of Duty Emblem creator.<br>
                    You can also create pinboards using the pins you've already added to the database. <br>
                    <br>

                    Data is saved on localstorage, you can clear the localstorage by pressing the button below.

                    <x-slot name="actions">
                        <button-clear-storage></button-clear-storage>
                    </x-slot>
                </x-hero>

            </div>
        </div>
    </div>

</x-layout>