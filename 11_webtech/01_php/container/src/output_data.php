<?php
//  1. "Apfel" "🍎"
$users = [];
//$fope("data.csv")
if (($saveData = fopen("data.csv", "r")) !== FALSE) {
   while (($spalte = fgetcsv($saveData, 1000, ",")) !== FALSE) {
      $users[] = $spalte;
   }
   fclose($saveData);
}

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
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>

         </tr>
      </thead>
      <tbody>
         <?php foreach ($users as $user):  ?>
            <tr>
               <td><?php echo htmlspecialchars($user[0]) ?> </td>
               <td><?php echo htmlspecialchars($user[1]) ?> </td>
               <td><?php echo htmlspecialchars($user[2]) ?> </td>
               <td><?php echo htmlspecialchars($user[3]) ?> </td>

            </tr>
         <?php endforeach  ?>
      </tbody>
</body>

</html>