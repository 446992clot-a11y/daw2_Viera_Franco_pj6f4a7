<?php

function loadOrders($file) {
    if (!file_exists($file)) return [];
    $json = file_get_contents($file);
    return json_decode($json, true) ?: [];
}

function saveOrders($file, $orders) {
    file_put_contents($file, json_encode($orders, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
}

function addOrder($file, $order) {
    $orders = loadOrders($file);
    $orders[] = $order;
    saveOrders($file, $orders);
}

function findOrderByCode($file, $code) {
    $orders = loadOrders($file);
    foreach ($orders as $order) {
        if ($order["orderCode"] == $code) return $order;
    }
    return null;
}
?>
