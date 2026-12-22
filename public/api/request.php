<?php
// Receives the website request form and emails it to the owner. Runs on Hostinger shared hosting (PHP 8.1+).
// Spam protection: hidden honeypot field, minimum time on the page, same-site check, link filter and a per-IP hourly limit.
declare(strict_types=1);

const TO = 'vinicios@ferrariirrigation.com';
const FROM = 'website@ferrariirrigation.com'; // Create this mailbox on the hosting account so the email is not rejected.
const MIN_SECONDS = 3;   // People need longer than this to fill the form. Bots do not.
const MAX_PER_HOUR = 5;  // Requests allowed from one IP address per hour.
const MAX_LINKS = 1;     // Messages with more links than this are dropped as spam.

header('X-Robots-Tag: noindex, nofollow');
header('Cache-Control: no-store');
$wantsJson = str_contains($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json');

function finish(int $code, string $message, bool $json): never
{
    http_response_code($code);
    header('Content-Type: ' . ($json ? 'application/json' : 'text/plain') . '; charset=utf-8');
    echo $json ? json_encode(['message' => $message]) : $message;
    exit;
}

function clean(string $key, int $max, bool $multiline = false): string
{
    $value = is_string($_POST[$key] ?? null) ? trim($_POST[$key]) : '';
    $value = preg_replace($multiline ? '/[^\P{C}\n]/u' : '/\p{C}/u', ' ', $value) ?? '';
    return mb_substr($value, 0, $max);
}

// Bots get a normal success reply, so they have no reason to try again.
function quietDrop(bool $json): never
{
    finish(200, 'Request sent. Vinicios will call you back to set the visit.', $json);
}

function tooManyRequests(): bool
{
    $ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    $file = sys_get_temp_dir() . '/ferrari-form-' . hash('sha256', $ip . __FILE__);
    $now = time();
    $hits = is_file($file) ? array_filter((array) json_decode((string) file_get_contents($file), true), fn($t) => is_int($t) && $t > $now - 3600) : [];
    if (count($hits) >= MAX_PER_HOUR) {
        return true;
    }
    $hits[] = $now;
    file_put_contents($file, json_encode(array_values($hits)), LOCK_EX);
    return false;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    finish(405, 'Method not allowed.', $wantsJson);
}

$origin = $_SERVER['HTTP_ORIGIN'] ?? $_SERVER['HTTP_REFERER'] ?? '';
if ($origin !== '' && parse_url($origin, PHP_URL_HOST) !== ($_SERVER['HTTP_HOST'] ?? '')) {
    finish(403, 'Please send your request from the Ferrari Irrigation website.', $wantsJson);
}
if (clean('website', 200) !== '') {
    quietDrop($wantsJson);
}
if ((int) clean('t', 10) < MIN_SECONDS) {
    finish(422, 'That was too fast for us to process. Please try again, or call or text (508) 280-5481.', $wantsJson);
}

$name = clean('name', 100);
$phone = clean('phone', 40);
$service = clean('service', 80);
$zip = clean('zip', 10);
$message = clean('message', 2000, true);
if ($name === '' || $service === '' || !preg_match('/^\d{5}$/', $zip) || strlen(preg_replace('/\D/', '', $phone)) < 10) {
    finish(422, 'Please add your name, a full phone number, the service and a 5-digit ZIP code.', $wantsJson);
}
if (preg_match_all('~https?://|www\.~i', $name . ' ' . $message) > MAX_LINKS) {
    quietDrop($wantsJson);
}
if (tooManyRequests()) {
    finish(429, 'We already have your request. If it is urgent, please call or text (508) 280-5481.', $wantsJson);
}

$body = "Name: $name\nPhone: $phone\nService: $service\nZIP code: $zip\n\n$message\n";
$subject = '=?UTF-8?B?' . base64_encode("Website request: $service, ZIP $zip") . '?=';
$headers = [
    'From' => 'Ferrari Irrigation website <' . FROM . '>',
    'Content-Type' => 'text/plain; charset=utf-8',
];
if (!mail(TO, $subject, $body, $headers)) {
    finish(500, 'Your request did not go through. Please call or text (508) 280-5481.', $wantsJson);
}
finish(200, 'Request sent. Vinicios will call you back to set the visit.', $wantsJson);
