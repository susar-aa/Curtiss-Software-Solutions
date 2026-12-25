<?php
header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed.']);
    exit();
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) {
    $data = $_POST;
}

// Honeypot spam check
if (!empty(trim((string)($data['website_url'] ?? '')))) {
    echo json_encode(['success' => true, 'message' => 'Thank you. Your inquiry has been received.']);
    exit();
}

$limitStr = static function (string $val, int $max): string {
    return function_exists('mb_substr') ? mb_substr($val, 0, $max, 'UTF-8') : substr($val, 0, $max);
};

$fullName = $limitStr(trim((string)($data['full_name'] ?? '')), 120);
$business = $limitStr(trim((string)($data['business'] ?? '')), 160);
$email = $limitStr(trim((string)($data['email'] ?? '')), 160);
$phone = $limitStr(trim((string)($data['phone'] ?? '')), 40);
$projectType = $limitStr(trim((string)($data['project_type'] ?? '')), 80);
$industry = $limitStr(trim((string)($data['industry'] ?? '')), 80);
$branches = $limitStr(trim((string)($data['branches'] ?? '')), 60);
$budget = $limitStr(trim((string)($data['budget'] ?? '')), 60);
$details = $limitStr(trim((string)($data['details'] ?? '')), 2000);
$preferred = $limitStr(trim((string)($data['preferred_contact'] ?? 'WhatsApp')), 40);

$errors = [];
if ($fullName === '' && $business === '') {
    $errors[] = 'Please provide your name or business name.';
}
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'Please enter a valid email address.';
}
if ($phone === '' && $email === '') {
    $errors[] = 'Please provide a phone/WhatsApp number or email address.';
}
if ($projectType === '') {
    $errors[] = 'Please select a project type.';
}

if (!empty($errors)) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => implode(' ', $errors)]);
    exit();
}

$storageDir = __DIR__ . '/../storage';
if (!is_dir($storageDir)) {
    @mkdir($storageDir, 0750, true);
}

// Simple per-IP rate limiting (max 5 submissions per 10 minutes)
$clientIp = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateDir = $storageDir . '/ratelimit';
if (!is_dir($rateDir)) {
    @mkdir($rateDir, 0750, true);
}
$rateFile = $rateDir . '/' . hash('sha256', $clientIp) . '.json';
$now = time();
$window = 600;
$maxRequests = 5;
$timestamps = [];
if (is_file($rateFile)) {
    $decoded = json_decode((string)@file_get_contents($rateFile), true);
    if (is_array($decoded)) {
        $timestamps = array_values(array_filter($decoded, static function ($ts) use ($now, $window) {
            return is_int($ts) && ($now - $ts) < $window;
        }));
    }
}
if (count($timestamps) >= $maxRequests) {
    http_response_code(429);
    echo json_encode(['success' => false, 'message' => 'Too many requests. Please wait a few minutes or message us on WhatsApp.']);
    exit();
}
$timestamps[] = $now;
@file_put_contents($rateFile, json_encode($timestamps), LOCK_EX);

$record = [
    'timestamp' => date('c'),
    'full_name' => $fullName,
    'business' => $business,
    'email' => $email,
    'phone' => $phone,
    'project_type' => $projectType,
    'industry' => $industry,
    'branches' => $branches,
    'budget' => $budget,
    'preferred_contact' => $preferred,
    'details' => $details,
    'ip' => $clientIp
];

@file_put_contents(
    $storageDir . '/inquiries.jsonl',
    json_encode($record, JSON_UNESCAPED_UNICODE) . PHP_EOL,
    FILE_APPEND | LOCK_EX
);

$waLines = ["Hi Curtiss, I'm interested in: {$projectType}."];
if ($fullName !== '') $waLines[] = "Name: {$fullName}";
if ($business !== '') $waLines[] = "Business: {$business}";
if ($phone !== '') $waLines[] = "Phone: {$phone}";
if ($industry !== '') $waLines[] = "Industry: {$industry}";
if ($branches !== '') $waLines[] = "Branches: {$branches}";
if ($budget !== '') $waLines[] = "Budget: {$budget}";
if ($details !== '') $waLines[] = "Details: {$details}";

$waUrl = 'https://wa.me/94707082300?text=' . rawurlencode(implode("\n", $waLines));

echo json_encode([
    'success' => true,
    'message' => 'Thank you! Your project inquiry has been saved. Our team will respond shortly.',
    'whatsapp_url' => $waUrl
]);
