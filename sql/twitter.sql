CREATE TABLE IF NOT EXISTS oauth_tokens (

id SERIAL PRIMARY KEY,

user_id INTEGER REFERENCES users(id),

platform VARCHAR(50),

access_token TEXT,

refresh_token TEXT,

expires_at TIMESTAMP,

created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

UNIQUE(user_id,platform)

);