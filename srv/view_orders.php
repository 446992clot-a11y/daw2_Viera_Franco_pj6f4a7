<?php
require_once "functions.php";

header("Content-Type: application/json; charset=utf-8");

$file = "../onlineOrders.db";
$orders = loadOrders($file);

if (empty($orders)) {
    echo json_encode(["found" => false, "orders" => []], JSON_PRETTY_PRINT);
    exit;
}

echo json_encode(["found" => true, "orders" => $orders], JSON_PRETTY_PRINT);
?>
