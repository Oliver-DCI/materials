<?php

// => Kommentar
# => Kommentar
/*
*
*  Mehrzeilig Kommentar
* */

//phpinfo();
echo "<h1>Wir lernen PHP</h1><br>";

#########################
# Datentypen & Ausgabe
#####################

echo "<h2>Datentypen</h2><br>";

$name = "Anja"; // String
$age = 12; //Integer
$isVerified = false;
$number1 = 13;
$number2 = 10.23;
$result = $number1 + $number2;

echo "Ich heiße  $name und bin  $age Jahre alt.";
echo "<br>";
echo "Die Summe von $number1 und $number2 ist:  $result";

echo "<h3>Verkettung</h3>";

// ## Verkettung
echo "<br>";
echo "Die Summe von" . $number1 .  "und" . $number2 . "ist:" .  $result;
echo "Ich heiße" . $name . "und bin" . $age . "Jahre alt.";

// ## Rest Modul (Mathematische RestModul)
$res = 10 % 3; // 10 geteilt durch 3, bleibt Rest: 1;
echo "<br>";
echo " Rest_modul ist: $res";


######################
# Funktionen
#####################
echo "<h2>Funktionen</h2>";
