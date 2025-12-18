<?php

namespace App\Services;

use Kreait\Firebase\Factory;

class FirebaseService
{
    public static function firestore()
    {
        $factory = (new Factory)
            ->withServiceAccount(env('FIREBASE_CREDENTIALS'));

        return $factory->createFirestore()->database();
    }
}