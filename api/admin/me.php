<?php
require __DIR__ . '/auth.php';
require_admin();                 // sends 401 and stops if nobody is logged in
echo json_encode(['ok' => true]);