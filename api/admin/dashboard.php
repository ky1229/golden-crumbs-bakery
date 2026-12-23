<?php
header('Access-Control-Allow-Origin: http://localhost:5173');
header('Content-Type: application/json');
date_default_timezone_set('Asia/Manila');

$db = new PDO('mysql:host=localhost;dbname=bakery_db;charset=utf8mb4', 'root', '', [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
]);
$db->exec("SET time_zone = '+08:00'");

$periods = [
    'Day'   => 'DATE(paid_at) = CURDATE()',
    'Week'  => 'YEARWEEK(paid_at, 1) = YEARWEEK(CURDATE(), 1)',
    'Month' => "DATE_FORMAT(paid_at, '%Y-%m') = DATE_FORMAT(CURDATE(), '%Y-%m')",
    'Year'  => 'YEAR(paid_at) = YEAR(CURDATE())',
];
$revenue = [];
foreach ($periods as $name => $where) {
    $revenue[$name] = (float) $db->query(
        "SELECT COALESCE(SUM(total), 0) FROM orders WHERE status = 'paid' AND $where"
    )->fetchColumn();
}

$best = $db->query(
    "SELECT p.name, SUM(o.quantity) AS sold, SUM(o.total) AS total
     FROM orders o JOIN products p ON p.id = o.product_id
     WHERE o.status = 'paid' AND DATE(o.paid_at) = CURDATE()
     GROUP BY p.id, p.name ORDER BY sold DESC LIMIT 1"
)->fetch();
if ($best) {
    $best['sold'] = (int) $best['sold'];
    $best['total'] = (float) $best['total'];
}

$reservations = $db->query(
    "SELECT o.id, o.customer_name AS customer, p.name AS item, o.quantity AS qty,
            DATE_FORMAT(o.pickup_at, '%b %e, %l:%i %p') AS pickup
     FROM orders o JOIN products p ON p.id = o.product_id
     WHERE o.status = 'reserved' ORDER BY o.pickup_at"
)->fetchAll();

$stock = $db->query('SELECT id, name, stock AS `left` FROM products ORDER BY stock')->fetchAll();
foreach ($stock as &$row) {
    $row['left'] = (int) $row['left'];
}
unset($row);

echo json_encode([
    'revenue' => $revenue,
    'bestSale' => $best ?: null,
    'reservations' => $reservations,
    'stock' => $stock,
]);