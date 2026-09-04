<?php
/**
 * XOORIX Data Endpoint
 * Serves structured data from xoorix.com with CORS headers and fallback cache.
 */

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$dataFile = __DIR__ . '/data/xoorix-data.json';

// If refresh is requested via GET and curl is available, attempt to check online status
$refresh = isset($_GET['refresh']) && $_GET['refresh'] === '1';

if ($refresh && function_exists('curl_init')) {
    $ch = curl_init("https://xoorix.com");
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_TIMEOUT, 5);
    curl_setopt($ch, CURLOPT_USERAGENT, 'XOORIX-Web-Client');
    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
}

if (file_exists($dataFile)) {
    $content = file_get_contents($dataFile);
    echo $content;
} else {
    http_response_code(404);
    echo json_encode([
        "error" => "Data file not found. Please run: node scripts/fetch-xoorix.js"
    ]);
}
