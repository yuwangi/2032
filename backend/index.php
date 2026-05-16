<?php
header('Content-Type: application/json; charset=utf-8');
echo json_encode([
    'status' => 'ok',
    'message' => 'AI Fortune Teller Backend is running',
    'endpoints' => [
        'POST /chat.php' => 'Send fortune query'
    ]
]);
