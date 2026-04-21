<div {{ $attributes->merge(['class' => 'px-4 py-5 my-5 text-center']) }}>
    
    @isset($image)
        <img class="d-block mx-auto mb-4" src="{{ $image }}" alt="" width="72">
    @endisset

    <h1 class="display-5 fw-bold">{{ $title }}</h1>

    <div class="col-md-10 mx-auto">
        <p class="mb-4">
            {{ $slot }}
        </p>

        @isset($actions)
            <div class="d-grid gap-2 d-sm-flex justify-content-sm-center">
                {{ $actions }}
            </div>
        @endisset
    </div>
</div>