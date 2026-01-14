<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
})->name('home');
Route::get('/PinGenerator', function () {
    return view('pingenerator');
})->name('pingenerator');
Route::get('/Pinboards', function () {
    return view('pinboards');
})->name('pinboards');

