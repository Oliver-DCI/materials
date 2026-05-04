<?php
//  1. "Apfel" "🍎"

$fruits = ["Apfel", "Banane", "Kirsche"];
$emojis = ["🍎", "🍌", "🍒"];

?>
<!DOCTYPE html>
<html lang="de">

<head>
   <meta charset="UTF-8">
   <meta name="viewport" content="width=device-width, initial-scale=1.0">
   <title>Mein erstes PHP Beispiel</title>

</head>

<body>

   <table border="1" style="border-collapse: collapse; width: 300px; text-align: left;">
      <thead>
         <tr style="background-color: #f2f2f2;">
            <th>Index</th>
            <th>Frucht</th>
            <th>Emoji</th>
         </tr>
      </thead>
      <tbody>
         <?php foreach ($fruits as $index => $fruit):  ?>
            <tr>
               <td><?php echo $index ?> </td>
               <td><?php echo $fruit ?> </td>
               <td><?php echo $emojis[$index] ?> </td>

            </tr>
         <?php endforeach  ?>
      </tbody>
</body>

</html>