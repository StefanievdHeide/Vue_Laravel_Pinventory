<footer class="d-flex flex-wrap mx-2 justify-content-between align-items-center py-3 my-4 border-top">

    <div class="col-md-4 d-flex align-items-center">

        @isset($business)
            <span class="mb-3 mb-md-0 footer__text">{{ $business }}</span>
        @endisset

    </div>

    <ul class="nav col-md-4 justify-content-end list-unstyled d-flex">

            @isset($github)
                <li class="ms-2">
                    <a class="footer__link" href="{{ $github }}" target="_blank">
                        <i class="bi bi-github"></i>
                    </a>
                </li>
            @endisset

            @isset($linkedin)
                <li class="ms-2">
                    <a class="footer__link" href="{{ $linkedin }}" target="_blank">
                        <i class="bi bi-linkedin"></i>
                    </a>
                </li>
            @endisset

        </ul>

</footer>