<?php
require __DIR__ . '/../db.php';
require __DIR__ . '/auth.php';
require_admin();

header('Content-Type: application/json');

$stmt = $pdo->query('SELECT id, customer_name, contact, pickup_at, status, total FROM orders ORDER BY created_at DESC');
echo json_encode($stmt->fetchAll());