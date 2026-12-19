<?php
require __DIR__ . '/../db.php';
session_start();
header('Content-Type: application/json');

$input = json_decode(file_get_contents('php://input'), true);
$username = trim($input['username'] ?? '');
$password = $input['password'] ?? '';

$stmt = $pdo->prepare('SELECT id, password_hash FROM admins WHERE username = ?');
$stmt->execute([$username]);
$admin = $stmt->fetch();

if ($admin && password_verify($password, $admin['password_hash'])) {
  session_regenerate_id(true);
  $_SESSION['admin_id'] = $admin['id'];
  echo json_encode(['ok' => true]);
} else {
  http_response_code(401);
  echo json_encode(['error' => 'Wrong username or password']);
}
?>
