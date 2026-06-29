#!/usr/bin/env python3
import json
import sys
from pathlib import Path

# Load all questions from real-questions.json
questions_file = Path(__file__).parent / "real-questions.json"
with open(questions_file) as f:
    all_questions = json.load(f)

# Group questions by lesson
questions_by_lesson = {}
for q in all_questions:
    lesson_id = q['lesson_id']
    if lesson_id not in questions_by_lesson:
        questions_by_lesson[lesson_id] = []
    questions_by_lesson[lesson_id].append(q)

print(f"✅ Loaded {len(all_questions)} questions for {len(questions_by_lesson)} lessons")
print(f"Lessons available: {sorted(questions_by_lesson.keys())}")
print(f"\nReady to generate lesson packages!")
print(f"Usage: python3 generate-lesson-packages.py <lesson_ids> <video_ids_json>")
print(f"\nExample video_ids.json format:")
print(json.dumps({
    "4": {
        "intro": "video-id-1",
        "solutions": ["video-id-2", "video-id-3", "..."]
    }
}, indent=2))
