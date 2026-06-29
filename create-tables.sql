CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  open_id VARCHAR(191) UNIQUE NOT NULL,
  name VARCHAR(191),
  email VARCHAR(191),
  avatar VARCHAR(500),
  role ENUM('admin', 'user') DEFAULT 'user',
  login_method VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  last_signed_in TIMESTAMP NULL
);

CREATE TABLE IF NOT EXISTS lessons (
  id VARCHAR(191) PRIMARY KEY,
  title VARCHAR(500) NOT NULL,
  description TEXT,
  video_url VARCHAR(500),
  bunny_video_id VARCHAR(191),
  duration INT,
  difficulty ENUM('beginner', 'intermediate', 'advanced') DEFAULT 'beginner',
  topic VARCHAR(191),
  order_index INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS enrollments (
  id VARCHAR(191) PRIMARY KEY,
  user_id INT NOT NULL,
  tier ENUM('standard', 'elite') DEFAULT 'standard',
  status ENUM('active', 'inactive', 'completed') DEFAULT 'active',
  enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS progress (
  id VARCHAR(191) PRIMARY KEY,
  user_id INT NOT NULL,
  lesson_id VARCHAR(191) NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  score INT,
  completed_at TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (lesson_id) REFERENCES lessons(id) ON DELETE CASCADE,
  UNIQUE KEY unique_user_lesson (user_id, lesson_id)
);
