#!/usr/bin/env python3
"""
Generate individual SQL files for each lesson.
"""

import json
import os

# Read the JSON questions
with open('/home/ubuntu/schrool-platform/scripts/real-questions.json', 'r') as f:
    questions = json.load(f)

# Group by lesson
lessons = {}
for q in questions:
    lid = q['lesson_id']
    if lid not in lessons:
        lessons[lid] = []
    lessons[lid].append(q)

# Create output directory
out_dir = '/home/ubuntu/schrool-platform/scripts/lesson-sql'
os.makedirs(out_dir, exist_ok=True)

def escape_sql(s):
    if s is None:
        return ""
    return s.replace("\\", "\\\\").replace("'", "''")

# Generate SQL for each lesson
for lid in sorted(lessons.keys()):
    qs = lessons[lid]
    sql_file = os.path.join(out_dir, f'lesson_{lid:02d}.sql')
    
    values = []
    for q in qs:
        question_text = escape_sql(q['question'])
        correct_answer = escape_sql(q['correct_answer'])
        options = escape_sql(q['options'])
        solution_url = escape_sql(q.get('solution_video_url') or '')
        image_url = escape_sql(q.get('image_url') or '')
        
        values.append(f"({q['lesson_id']}, '{q['difficulty']}', '{question_text}', '{correct_answer}', '{options}', {q['order_index']}, '{solution_url}', '{image_url}', NOW())")
    
    sql = f"INSERT INTO exercises (lessonId, difficulty, question, correctAnswer, options, orderIndex, solutionVideoId, imageUrl, createdAt) VALUES {', '.join(values)};"
    
    with open(sql_file, 'w') as f:
        f.write(sql)
    
    print(f"Generated {sql_file} ({len(qs)} questions)")

print(f"\nAll SQL files generated in {out_dir}")
