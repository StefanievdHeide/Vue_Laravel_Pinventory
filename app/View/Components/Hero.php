<?php

namespace App\View\Components;

use Closure;
use Illuminate\Contracts\View\View;
use Illuminate\View\Component;

class Hero extends Component
{
    public $title;
    public $image;

    public function __construct($title = '', $image = null)
    {
        $this->title = $title;
        $this->image = $image;
    }

    public function render()
    {
        return view('components.hero');
    }
}
