#!/usr/bin/env python3
"""
Extract real question data from corrected HTML lesson files and generate SQL for database population.
"""

import os
import re
import json
import glob

# Path to extracted HTML files
HTML_DIR = "/tmp/SCHROOL_REVISION_MODE_COMPLETE/CORRECTED_LESSONS_FINAL/all_extracted"

# Mapping of HTML file names to database lesson IDs and titles
# Based on current database lessons
LESSON_MAPPING = {
    "What_is_a_Fraction": {"id": 1, "title": "What is a Fraction?"},
    "Equivalent_Fractions": {"id": 2, "title": "Equivalent Fractions"},
    "Addition_and_Subtraction_of_Fractions": {"id": 3, "title": "Addition and Subtraction of Fractions"},
    "Multiplication_of_Fractions": {"id": 4, "title": "Multiplication of Fractions"},
    "Division_of_Fractions": {"id": 5, "title": "Division of Fractions"},
    "What_Is_A_Decimal": {"id": 6, "title": "What is a Decimal?"},
    "Adding_Decimals": {"id": 7, "title": "Adding Decimals"},
    "Subtraction_Of_Decimals": {"id": 8, "title": "Subtraction of Decimals"},
    "OrderingDecimals": {"id": 9, "title": "Ordering Decimals"},
    "Change_Easy_Fractions_to_Decimals": {"id": 10, "title": "Change Easy Fractions to Decimals"},
    "Percentages_are_Special_Fractions": {"id": 11, "title": "Percentages are Special Fractions"},
    "Directed_Numbers": {"id": 12, "title": "Directed Numbers"},
    "Factors_and_Multiples": {"id": 13, "title": "Factors and Multiples"},
    "Prime_and_Composite_Numbers": {"id": 14, "title": "Prime and Composite Numbers"},
    "The_Factor_Tree": {"id": 15, "title": "The Factor Tree"},
    "Highest_Common_Factor": {"id": 16, "title": "Highest Common Factor"},
    "Lowest_Common_Multiple": {"id": 17, "title": "Lowest Common Multiple"},
    "HCF_and_LCM_of_Large_Numbers": {"id": 18, "title": "HCF and LCM of Large Numbers"},
    "Square_and_Cube_Roots": {"id": 19, "title": "Square and Cube Roots"},
    "Multiplication_by_Two_Digits": {"id": 20, "title": "Multiplication by Two Digits"},
    "Multiplication_of_Directed_Numbers": {"id": 21, "title": "Multiplication of Directed Numbers"},
    "Combination_of_All_Principles": {"id": 22, "title": "Combination of All Principles (BODMAS)"},
    "The_Number_Line": {"id": 23, "title": "The Number Line"},
}

def extract_exercise_data(html_content):
    """Extract exerciseData JSON from HTML content."""
    # Look for the exerciseData object
    pattern = r'const exerciseData = ({.*?});'
    match = re.search(pattern, html_content, re.DOTALL)
    if match:
        try:
            json_str = match.group(1)
            return json.loads(json_str)
        except json.JSONDecodeError as e:
            print(f"JSON decode error: {e}")
            return None
    return None

def escape_sql(s):
    """Escape string for SQL."""
    if s is None:
        return ""
    return s.replace("\\", "\\\\").replace("'", "\\'").replace('"', '\\"')

def main():
    all_questions = []
    lessons_found = []
    
    # Get all HTML files (excluding Landing pages)
    html_files = glob.glob(os.path.join(HTML_DIR, "*.html"))
    html_files = [f for f in html_files if "_Landing" not in f]
    
    print(f"Found {len(html_files)} lesson HTML files")
    
    for html_file in sorted(html_files):
        filename = os.path.basename(html_file).replace(".html", "")
        
        if filename not in LESSON_MAPPING:
            print(f"WARNING: No mapping for {filename}")
            continue
        
        lesson_info = LESSON_MAPPING[filename]
        lesson_id = lesson_info["id"]
        lesson_title = lesson_info["title"]
        
        with open(html_file, 'r', encoding='utf-8') as f:
            content = f.read()
        
        data = extract_exercise_data(content)
        if not data:
            print(f"ERROR: Could not extract data from {filename}")
            continue
        
        questions = data.get("questions", [])
        print(f"Lesson {lesson_id}: {lesson_title} - {len(questions)} questions")
        lessons_found.append(lesson_id)
        
        for q in questions:
            difficulty = q.get("difficulty", "easy").lower()
            question_text = q.get("question", "")
            correct_answer = q.get("correctAnswer", "")
            options = q.get("options", [])
            video_url = q.get("videoUrl", "")
            image_url = q.get("imageUrl", "")
            q_id = q.get("id", 0)
            
            # Determine order index based on question ID and difficulty
            if difficulty == "easy":
                order_index = q_id
            elif difficulty == "medium":
                order_index = q_id - 10 if q_id > 10 else q_id
            else:  # challenging
                order_index = q_id - 20 if q_id > 20 else q_id
            
            # Convert options to JSON string
            options_json = json.dumps(options)
            
            all_questions.append({
                "lesson_id": lesson_id,
                "difficulty": difficulty,
                "question": question_text,
                "correct_answer": correct_answer,
                "options": options_json,
                "order_index": order_index,
                "solution_video_url": video_url,
                "image_url": image_url
            })
    
    print(f"\nTotal questions extracted: {len(all_questions)}")
    print(f"Lessons found: {sorted(lessons_found)}")
    
    # Generate SQL file
    sql_file = "/home/ubuntu/schrool-platform/scripts/real-questions.sql"
    with open(sql_file, 'w', encoding='utf-8') as f:
        f.write("-- Real questions extracted from corrected HTML lesson files\n")
        f.write("-- Generated by extract-real-questions.py\n\n")
        
        # First, delete existing exercises
        f.write("-- Clear existing exercises\n")
        f.write("DELETE FROM exercises;\n\n")
        
        # Insert new exercises
        f.write("-- Insert real questions\n")
        for q in all_questions:
            sql = f"""INSERT INTO exercises (lessonId, difficulty, question, correctAnswer, options, orderIndex, solutionVideoId, imageUrl, createdAt) VALUES ({q['lesson_id']}, '{q['difficulty']}', '{escape_sql(q['question'])}', '{escape_sql(q['correct_answer'])}', '{escape_sql(q['options'])}', {q['order_index']}, '{escape_sql(q['solution_video_url'])}', '{escape_sql(q.get('image_url', ''))}', NOW());\n"""
            f.write(sql)
    
    print(f"\nSQL file generated: {sql_file}")
    
    # Also generate JSON for reference
    json_file = "/home/ubuntu/schrool-platform/scripts/real-questions.json"
    with open(json_file, 'w', encoding='utf-8') as f:
        json.dump(all_questions, f, indent=2)
    
    print(f"JSON file generated: {json_file}")

if __name__ == "__main__":
    main()
