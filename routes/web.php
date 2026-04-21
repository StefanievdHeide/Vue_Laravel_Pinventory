<?php

use Illuminate\Support\Facades\Route;


Route::get('/', function () {
    return view('home');
})->name('home');
Route::get('/Pinvault', function () {
    return view('pinvault');
})->name('pinvault');
Route::get('/PinGenerator', function () {
    return view('pingenerator');
})->name('pingenerator');
Route::get('/Pinboards', function () {
    return view('pinboards');
})->name('pinboards');

