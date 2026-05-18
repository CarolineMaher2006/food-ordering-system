<?php

$host = "db49942.public.databaseasp.net";
$db   = "db49942";
$user = "db49942"; // or real username from provider
$pass = "4Jr%W#6ajM?2";

try {
    $conn = new PDO(
        "mysql:host=$host;dbname=$db;charset=utf8",
        $user,
        $pass
    );

    // echo "Connected successfully!";
}
catch (PDOException $e) {
    echo "Connection failed: " . $e->getMessage();
}

//// Server=db49942.public.databaseasp.net; Database=db49942.databaseasp.net; Uid=db49942.databaseasp.net; Pwd=4Jr%W#6ajM?2; SslMode=Preferred;