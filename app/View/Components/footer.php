<?php

namespace App\View\Components;

use Closure;
use Illuminate\Contracts\View\View;
use Illuminate\View\Component;

class footer extends Component
{
    public $business;
    public $github;
    public $linkedin;

    public function __construct($business = '', $github = '', $linkedin = '')
    {
        $this->business = $business;
        $this->github = $github;
        $this->linkedin = $linkedin;
    }

    public function render(): View|Closure|string
    {
        return view('components.footer');
    }
}
