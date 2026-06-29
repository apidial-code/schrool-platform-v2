#!/usr/bin/env python3
"""
Batch insert questions into the database using direct SQL.
"""

import json
import subprocess
import os

# Read questions
with open('/home/ubuntu/schrool-platform/scripts/real-questions.json', 'r') as f:
    questions = json.load(f)

print(f"Total questions to insert: {len(questions)}")

# Generate batch INSERT statements (50 at a time)
batch_size = 50
batches = []

for i in range(0, len(questions), batch_size):
    batch = questions[i:i+batch_size]
    values = []
    for q in batch:
        # Escape single quotes
        question_text = q['question'].replace("'", "''")
        correct_answer = q['correct_answer'].replace("'", "''")
        options = q['options'].replace("'", "''")
        solution_url = (q.get('solution_video_url') or '').replace("'", "''")
        image_url = (q.get('image_url') or '').replace("'", "''")
        
        values.append(f"({q['lesson_id']}, '{q['difficulty']}', '{question_text}', '{correct_answer}', '{options}', {q['order_index']}, '{solution_url}', '{image_url}', NOW())")
    
    sql = f"INSERT INTO exercises (lessonId, difficulty, question, correctAnswer, options, orderIndex, solutionVideoId, imageUrl, createdAt) VALUES {', '.join(values)};"
    batches.append(sql)

print(f"Generated {len(batches)} batch INSERT statements")

# Write to SQL file
with open('/home/ubuntu/schrool-platform/scripts/batch-insert.sql', 'w') as f:
    for batch in batches:
        f.write(batch + '\n')

print("SQL file written to /home/ubuntu/schrool-platform/scripts/batch-insert.sql")
print("Total batches:", len(batches))
