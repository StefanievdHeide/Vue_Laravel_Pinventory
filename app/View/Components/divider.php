<?php

namespace App\View\Components;

use Closure;
use Illuminate\Contracts\View\View;
use Illuminate\View\Component;

class divider extends Component
{
    public $text;
    public $class;

    public function __construct($text = 'divider', $class = '')
    {
        $this->text = $text;
        $this->class = $class;
    }

    
    public function getClass() {

        $componentClass = 'divider';

        $componentClass .= ' ' . $this->class;

        return $componentClass;
    }
    public function render(): View|Closure|string
    {
        return view('components.divider');
    }
}
