<?php
require_once "functions.php";

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    echo json_encode(["error" => "No data received"]);
    exit;
}

$file = "../onlineOrders.db";

$total = 0;
foreach ($data["products"] as $p) {
    $total += $p["price"] * $p["quantity"];
}
$totalWithIVA = $total * 1.21;

$order = [
    "orderCode" => $data["orderCode"],
    "clientName" => $data["clientName"],
    "address" => $data["address"],
    "email" => $data["email"],
    "phone" => $data["phone"],
    "products" => $data["products"],
    "totalWithIVA" => number_format($totalWithIVA, 2, '.', '')
];

addOrder($file, $order);

echo json_encode([
    "message" => "Order saved successfully",
    "totalWithIVA" => $order["totalWithIVA"]
]);
?>
