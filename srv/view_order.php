<?php
require_once "functions.php";

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
header("Access-Control-Allow-Methods: POST");

$data = json_decode(file_get_contents("php://input"), true);
$code = $data["orderCode"] ?? null;

$file = "../onlineOrders.db";

$order = findOrderByCode($file, $code);

if ($order) {
    $subtotal = 0;
    if (!empty($order["products"])) {
        foreach ($order["products"] as $p) {
            $subtotal += $p["price"] * $p["quantity"];
        }
    }
    $totalWithIVA = round($subtotal * 1.21, 2);

    echo json_encode([
        "found" => true,
        "order" => $order,
        "totalWithIVA" => $totalWithIVA
    ], JSON_PRETTY_PRINT);
} else {
    echo json_encode(["found" => false]);
}
?>
