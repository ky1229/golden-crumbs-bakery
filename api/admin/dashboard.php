<?php  
header('Access-Control-Allow-Origin: http://localhost:5173');
header('Content-Type: application/json');
date_default_timezone_set('Asia/Manila');
?>


$db = new PDO('mysql:host=localhost;dbname=bakery_db;charset=utf8mb4', 'root', '', [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
]);
$db->exec("SET time_zone = '+08:00'");

$periods = [
'Day' => 'DATE(paid_at) = CURDATE()',
'Week' => 'YEARWEEK(paid_at, 1) = YEARWEEK(CURDATE(), 1)',
'Month' => "DATE_FORMAT(paid_at, '%Y-%m') = DATE_FORMAT(CURDATE(), '%Y-%m')",
'Year'  => 'YEAR(paid_at) = YEAR(CURDATE())',
]