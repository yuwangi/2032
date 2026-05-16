CREATE TABLE IF NOT EXISTS fortunes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_name VARCHAR(255) NOT NULL,
    gender VARCHAR(50),
    birth_date VARCHAR(50),
    question TEXT NOT NULL,
    ai_response TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

INSERT INTO fortunes (user_name, gender, birth_date, question, ai_response) VALUES
('演示用户', '男', '1990-01-01', '测试问题', '这是一个测试的算命结果，用于验证数据库连接正常。');
