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

if ($_SERVER['REQUEST_METHOD'] === 'POST'){
    $input = json_decode(file_get_contents('php://input'), true);
    $id = (int) ($input['id'] ?? 0);
    $status = $input['status'] ?? '';

    $open = "status IN ('pending', 'ready')";

    if($status === 'ready'){
        $stmt =$db->prepare("UPDATE orders SET status = 'ready' WHERE id = ? AND status = 'pending'");
        $stmt->execute([$id]);
    }elseif($status === 'paid') {
        $amount = (float) ($input['amount'] ?? 0);
        $stmt = $db->prepare(
            "UPDATE orders SET amount_paid = ? , change_given = ? - total, paid_at = NOW()
            WHERE id = ? AND paid_at IS NULL AND total <= ? AND $open"
        );
        $stmt->execute([$amount, $amount, $id, $amount]);
    }elseif($status == 'completed'){
        $stmt = $db->prepare("UPDATE orders SET status = 'completed' WHERE id = ? AND status = 'ready' AND paid_at IS NOT NULL");
        $stmt->execute([$id]);
    }elseif($status === 'cancelled'){
        $stmt = $db->prepare("UPDATE orders SET status = 'cancelled' WHERE id = ? AND paid_at IS  NOT NULL $open");
        $stmt->execute([$id]);
    }else{
        http_response_code(400);
        echo json_encode(['error' => 'Invalid request']);
        exit;
    }
}

echo json_encode($db->query(
    "SELECT o.id, o.customer_name AS customer, o.contact,
            GROUP_CONCAT(CONCAT(p.name, ' x', oi.qty) SEPARATOR ', ') AS item,
            o.total, o.status, o.paid_at, o.change_given,
            DATE_FORMAT(o.pickup_at, '%b %e, %l:%i %p') AS pickup
     FROM orders o
     JOIN order_items oi ON oi.order_id = o.id
     JOIN products p ON p.id = oi.product_id
     GROUP BY o.id ORDER BY o.pickup_at DESC"
)->fetchAll());

//echo json_encode($stmt->fetchAll());

?>