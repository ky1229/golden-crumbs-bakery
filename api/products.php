<?php
require __DIR__ . '/db.php';
header('Content-Type: application/json');

$stmt = $pdo->query(
    'SELECT id, name, price, stock, image_path FROM products WHERE is_active = 1 ORDER BY name'
    );
echo json_encode($stmt->fetchAll());