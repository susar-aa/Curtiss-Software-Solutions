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

$fullName = trim((string)($data['full_name'] ?? ''));
$business = trim((string)($data['business'] ?? ''));
$email = trim((string)($data['email'] ?? ''));
$phone = trim((string)($data['phone'] ?? ''));
$projectType = trim((string)($data['project_type'] ?? ''));
$industry = trim((string)($data['industry'] ?? ''));
$branches = trim((string)($data['branches'] ?? ''));
$budget = trim((string)($data['budget'] ?? ''));
$details = trim((string)($data['details'] ?? ''));
$preferred = trim((string)($data['preferred_contact'] ?? 'WhatsApp'));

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
    'ip' => $_SERVER['REMOTE_ADDR'] ?? ''
];

$storageDir = __DIR__ . '/../storage';
if (!is_dir($storageDir)) {
    @mkdir($storageDir, 0775, true);
}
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
