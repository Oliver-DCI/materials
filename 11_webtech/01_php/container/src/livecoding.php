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

function add(int $num1, int $num2): int
{
   return $num1 + $num2;
};

echo "Un-Typisierte Funktion <br>";

echo "<pre>
function add(a, b)
{
   return a + b;
}

</pre>";

echo add(2, 3);
echo "<br>";
$numberTest1 = 10;
$numberTest2 = 90;

echo "Die Summe von" . $numberTest1 . " und " . $numberTest2 . " ist: "  . add($numberTest1, $numberTest2) . ".";

"<br>";
function isEven(int $a, int $b): bool
{
   return $a + $b;
};

echo "Typisierte Funktion <br>";

echo "<pre>
function add(int a, int b): int
{
   return a + b;
}
</pre>";

######################
# Kontrollstrukturen
# if/else
#####################

echo "<h2>Kontrollstrukturen</h2>";
echo "<br>";

echo "<pre>
 if /else oder condiction ? Anweisung1 : Anweisung2;
</pre>";
echo "<br>";


$age = 100;
if ($age >= 99) {
   echo "Willkommen in die Party";
} else {
   echo "Bitte, kaufen Sie ihre Karte";
}
//######
// ## Man Kann die Variablen überschreiben.
echo "<br>";
$age = 10;
echo ($age  >= 18) ?  "Willkommen und viel Spaß" : "Du darfst nicht in die Party";

###################
## Loops
#######################
echo '<h2> Schleifen</h2>';
$fruits = ["Apfel", "Banane", "Kirsche"];
$emojis = ["🍎", "🍌", "🍒"];

foreach ($fruits as $fruit) {
   echo "$fruit <br> ";
};

echo "<br>";
foreach ($emojis as $myEmoji) {
   echo "$myEmoji" . ",";
};
