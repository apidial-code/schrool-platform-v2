-- Fix duplicate exercises in all lessons
-- Keep only the first occurrence of each question per lesson per difficulty

-- Step 1: Identify duplicates by creating a CTE with row numbers
-- Step 2: Delete all but the first occurrence

-- For each lesson, remove duplicate questions keeping only the first one
DELETE FROM exercises
WHERE id IN (
  SELECT id FROM (
    SELECT id,
           ROW_NUMBER() OVER (PARTITION BY lessonId, question, difficulty ORDER BY id) as rn
    FROM exercises
  ) AS ranked
  WHERE rn > 1
);

-- Verify the fix
SELECT lessonId, difficulty, COUNT(*) as count 
FROM exercises 
GROUP BY lessonId, difficulty 
ORDER BY lessonId, difficulty;
