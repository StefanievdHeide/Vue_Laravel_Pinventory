<?php

namespace App\View\Components;

use Closure;
use Illuminate\Contracts\View\View;
use Illuminate\View\Component;

class gallerycard extends Component
{
    public $img;
    public $title;

    public function __construct($img, $title)
    {
        $this->img = $img;
        $this->title = $title;
    }

    /**
     * Get the view / contents that represent the component.
     */
    public function render(): View|Closure|string
    {
        return view('components.gallerycard');
    }
}
