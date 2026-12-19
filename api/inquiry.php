<?php
/**
 * ASIC Tradelink Private Limited — B2B Quotation API Endpoint (PHP)
 * Designed for Apache / Virtualmin native hosting
 */

header('Content-Type: application/json; charset=UTF-8');

// Only allow POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed. Use POST.']);
    exit;
}

// Read JSON input
$rawInput = file_get_contents('php://input');
$data = json_decode($rawInput, true);

if (!$data) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid JSON payload']);
    exit;
}

// Honeypot check
if (!empty($data['company_website_url'])) {
    http_response_code(200);
    echo json_encode(['status' => 'ignored']);
    exit;
}

// Sanitize inputs
$name     = htmlspecialchars(strip_tags($data['name'] ?? ''));
$email    = filter_var($data['email'] ?? '', FILTER_SANITIZE_EMAIL);
$company  = htmlspecialchars(strip_tags($data['company'] ?? ''));
$phone    = htmlspecialchars(strip_tags($data['phone'] ?? 'Not specified'));
$product  = htmlspecialchars(strip_tags($data['product'] ?? 'Groundnut Oil'));
$volume   = htmlspecialchars(strip_tags($data['volume'] ?? ''));
$port     = htmlspecialchars(strip_tags($data['destinationPort'] ?? ''));
$message  = htmlspecialchars(strip_tags($data['message'] ?? ''));
$quoteRef = htmlspecialchars(strip_tags($data['quoteRef'] ?? 'ATL/QT/501-' . rand(100, 999)));

if (empty($name) || empty($email) || empty($company)) {
    http_response_code(422);
    echo json_encode(['error' => 'Mandatory fields missing']);
    exit;
}

// Store submission to data/inquiries.json (auto-create data/ if missing)
$dataDir = __DIR__ . '/../data';
if (!is_dir($dataDir)) {
    @mkdir($dataDir, 0755, true);
}
$storageFile = $dataDir . '/inquiries.json';
$inquiries = [];

if (file_exists($storageFile)) {
    $existing = file_get_contents($storageFile);
    $inquiries = json_decode($existing, true) ?: [];
}

$record = [
    'quoteRef' => $quoteRef,
    'name' => $name,
    'email' => $email,
    'company' => $company,
    'phone' => $phone,
    'product' => $product,
    'volume' => $volume,
    'destinationPort' => $port,
    'message' => $message,
    'timestamp' => date('c'),
    'ip' => $_SERVER['REMOTE_ADDR'] ?? 'Unknown'
];

$inquiries[] = $record;
@file_put_contents($storageFile, json_encode($inquiries, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));

// Return success
http_response_code(200);
echo json_encode([
    'success' => true,
    'quoteRef' => $quoteRef,
    'message' => 'Quotation request successfully logged.'
]);
