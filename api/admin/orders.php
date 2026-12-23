<?php
require __DIR__ . '/../db.php';
require __DIR__ . '/auth.php';
require_admin();

header('Content-Type: application/json');
date_default_timezone_set('Asia/Manila');

$db = new PDO('mysql:host=localhost;dbname=bakery_db;charset=utf8mb4', 'root', '', [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
]);
$db->exec("SET time_zone = '+08:00'");

if($_SERVER['REQUEST_METHOD'] === 'POST'){
    $input = json_decode(file_get_contents('php://input'), true);
    $id = (int) ($input['id'] ?? 0);
    $status = $input['status'] ?? '';

    if($id < 1 || ! in_array ($status, ['paid', 'cancelled'], true)){
        http_response_code(400);
        echo json_encode(['error' => 'INvalid request']);
        exit;
    }

    $stmt = $db->prepare(
        "UPDATE orders
        SET status = ?, paid_at = IF(? = 'paid', NOW(), NULL)
        WHERE id = ? AND status = 'reserved'"
    );
    $stmt->execute([$status, $status, $id]);
}
echo json_encode($db->query(
  "SELECT o.id, o.customer_name AS customer, p.name AS item, o.quantity AS qty,
            o.total, o.status, DATE_FORMAT(o.pickup_at, '%b %e, %l:%i %p') AS pickup
     FROM orders o JOIN products p ON p.id = o.product_id
     ORDER BY o.pickup_at DESC"
)->fetchAll());
//echo json_encode($stmt->fetchAll());

?>