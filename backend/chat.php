<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

require_once 'db.php';

$input = json_decode(file_get_contents('php://input'), true);

// Validation
if (!$input || empty($input['question'])) {
    http_response_code(400);
    echo json_encode(['error' => 'Missing required fields']);
    exit;
}

$userName = $input['userName'] ?? 'Anonymous';
$gender = $input['gender'] ?? 'Unknown';
$birthDate = $input['birthDate'] ?? 'Unknown';
$question = $input['question'];

// Prepare prompt for AI with accurate zodiac calculation instructions
$prompt = "你是一位精通周易八卦、紫微斗数的AI算命大师。请根据以下信息进行测算：\n" .
          "姓名：$userName\n" .
          "性别：$gender\n" .
          "出生日期（公历）：$birthDate\n" .
          "所求之事：$question\n\n" .
          "【重要提示】\n" .
          "1. 请根据公历出生日期准确推算生肖属相。生肖以农历春节（立春）为分界点，例如：\n" .
          "   - 2025年2月10日至2026年1月28日为蛇年\n" .
          "   - 2026年1月29日至2027年2月16日为马年\n" .
          "2. 如需提及农历日期，请确保准确转换。\n" .
          "3. 请给出专业的命理解析，包含运势分析和建议。\n" .
          "4. 语气要神秘而专业，多用一些玄学用语，但最终要给正向建议。\n" .
          "5. 字数控制在300字以内。";

// GPT API Configuration
$apiUrl = 'https://api.ywzxkj.com/v1/chat/completions'; // Assuming standard OpenAI compatible endpoint
$apiKey = 'sk-IdMtusB1laSIKy6RGqtzh8QRmW7EMlbXFif19rqpTTBjzWPF';

$data = [
    'model' => 'gpt-3.5-turbo', // Or 'gpt-4' if available/preferred, sticking to safe default
    'messages' => [
        ['role' => 'system', 'content' => '你是一个算命大师。'],
        ['role' => 'user', 'content' => $prompt]
    ],
    'temperature' => 0.7
];

$ch = curl_init($apiUrl);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    'Content-Type: application/json',
    'Authorization: Bearer ' . $apiKey
]);

$response = curl_exec($ch);

if (curl_errno($ch)) {
    http_response_code(500);
    echo json_encode(['error' => 'API Request Error: ' . curl_error($ch)]);
    exit;
}
curl_close($ch);

$result = json_decode($response, true);
$aiText = $result['choices'][0]['message']['content'] ?? '天机不可泄露，请稍后再试。';

// Save to Database
try {
    $stmt = $pdo->prepare("INSERT INTO fortunes (user_name, gender, birth_date, question, ai_response) VALUES (?, ?, ?, ?, ?)");
    $stmt->execute([$userName, $gender, $birthDate, $question, $aiText]);
} catch (Exception $e) {
    // Log error but verify flow continues
    error_log("DB Error: " . $e->getMessage());
}

echo json_encode(['result' => $aiText]);
