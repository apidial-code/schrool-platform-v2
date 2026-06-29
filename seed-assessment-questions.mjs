import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import { assessmentQuestions } from "./drizzle/schema.ts";

const connection = await mysql.createConnection(process.env.DATABASE_URL);
const db = drizzle(connection);

// 50 questions covering 5QHackMath methodology, Bloom's Taxonomy, and teaching practices
const questions = [
  // 5QHackMath Methodology (20 questions)
  {
    module: "5QHackMath Methodology",
    questionText: "What is the core principle of the 5QHackMath method?",
    options: JSON.stringify(["A) Students memorize formulas", "B) Students create their own questions", "C) Students watch videos passively", "D) Students compete with peers"]),
    correctAnswer: "B",
    difficulty: "easy",
    bloomLevel: "remember"
  },
  {
    module: "5QHackMath Methodology",
    questionText: "Which cognitive process is primarily developed when students create questions?",
    options: JSON.stringify(["A) Memorization", "B) Critical thinking and metacognition", "C) Speed calculation", "D) Pattern recognition only"]),
    correctAnswer: "B",
    difficulty: "medium",
    bloomLevel: "understand"
  },
  {
    module: "5QHackMath Methodology",
    questionText: "According to the 5QHackMath method, what happens when students create questions?",
    options: JSON.stringify(["A) They become passive learners", "B) They shift from consumer to creator", "C) They focus only on right answers", "D) They avoid deep thinking"]),
    correctAnswer: "B",
    difficulty: "easy",
    bloomLevel: "understand"
  },
  {
    module: "5QHackMath Methodology",
    questionText: "What is the 8/10 progression rule in SCHROOL?",
    options: JSON.stringify(["A) Students must score 80% to advance", "B) Students must answer 8 out of 10 questions correctly", "C) Students get 8 attempts per 10 lessons", "D) Students study 8 hours per 10 days"]),
    correctAnswer: "B",
    difficulty: "easy",
    bloomLevel: "remember"
  },
  {
    module: "5QHackMath Methodology",
    questionText: "Why does 5QHackMath emphasize question creation over answer-giving?",
    options: JSON.stringify(["A) It's faster than traditional methods", "B) It requires less teacher involvement", "C) It develops deeper understanding and ownership", "D) It's easier to grade"]),
    correctAnswer: "C",
    difficulty: "medium",
    bloomLevel: "analyze"
  },
  {
    module: "5QHackMath Methodology",
    questionText: "What type of students does SCHROOL specialize in helping?",
    options: JSON.stringify(["A) Gifted students", "B) Struggling students with little hope", "C) Average performers", "D) Competition-focused students"]),
    correctAnswer: "B",
    difficulty: "easy",
    bloomLevel: "remember"
  },
  {
    module: "5QHackMath Methodology",
    questionText: "How does 5QHackMath differ from traditional tutoring?",
    options: JSON.stringify(["A) It uses more worksheets", "B) It focuses on memorization", "C) It transforms students into question creators", "D) It provides faster solutions"]),
    correctAnswer: "C",
    difficulty: "medium",
    bloomLevel: "analyze"
  },
  {
    module: "5QHackMath Methodology",
    questionText: "What is the primary goal when a student creates a question?",
    options: JSON.stringify(["A) To test the teacher", "B) To demonstrate understanding of concepts", "C) To avoid doing exercises", "D) To compete with classmates"]),
    correctAnswer: "B",
    difficulty: "medium",
    bloomLevel: "understand"
  },
  {
    module: "5QHackMath Methodology",
    questionText: "According to the methodology, what role does the teacher play?",
    options: JSON.stringify(["A) Lecturer providing all answers", "B) Facilitator guiding question creation", "C) Grader of worksheets", "D) Disciplinarian"]),
    correctAnswer: "B",
    difficulty: "medium",
    bloomLevel: "understand"
  },
  {
    module: "5QHackMath Methodology",
    questionText: "What is the expected outcome for struggling students using 5QHackMath?",
    options: JSON.stringify(["A) Slight improvement", "B) Same performance", "C) Transformation into confident learners", "D) Faster calculation speed only"]),
    correctAnswer: "C",
    difficulty: "easy",
    bloomLevel: "remember"
  },
  {
    module: "5QHackMath Methodology",
    questionText: "How does question creation support metacognition?",
    options: JSON.stringify(["A) It doesn't", "B) Students think about their own thinking process", "C) It speeds up learning", "D) It reduces study time"]),
    correctAnswer: "B",
    difficulty: "medium",
    bloomLevel: "analyze"
  },
  {
    module: "5QHackMath Methodology",
    questionText: "What is the significance of the '5Q' in 5QHackMath?",
    options: JSON.stringify(["A) 5 Questions per lesson", "B) 5 Quality principles", "C) 5 Question types students create", "D) 5 Quizzes per module"]),
    correctAnswer: "C",
    difficulty: "medium",
    bloomLevel: "remember"
  },
  {
    module: "5QHackMath Methodology",
    questionText: "When should a teacher intervene during question creation?",
    options: JSON.stringify(["A) Immediately when student struggles", "B) Only to guide, not provide answers", "C) Never, students must work alone", "D) Only during tests"]),
    correctAnswer: "B",
    difficulty: "medium",
    bloomLevel: "apply"
  },
  {
    module: "5QHackMath Methodology",
    questionText: "What cognitive shift occurs when students create questions?",
    options: JSON.stringify(["A) From active to passive", "B) From surface to deep learning", "C) From understanding to memorization", "D) From slow to fast thinking"]),
    correctAnswer: "B",
    difficulty: "medium",
    bloomLevel: "analyze"
  },
  {
    module: "5QHackMath Methodology",
    questionText: "How does 5QHackMath address students who have 'tried everything'?",
    options: JSON.stringify(["A) More practice worksheets", "B) Faster-paced lessons", "C) Unique question-creation approach", "D) Stricter discipline"]),
    correctAnswer: "C",
    difficulty: "easy",
    bloomLevel: "understand"
  },
  {
    module: "5QHackMath Methodology",
    questionText: "What is the teacher's role in validating student-created questions?",
    options: JSON.stringify(["A) Accept all questions", "B) Reject most questions", "C) Guide refinement and accuracy", "D) Ignore student questions"]),
    correctAnswer: "C",
    difficulty: "medium",
    bloomLevel: "apply"
  },
  {
    module: "5QHackMath Methodology",
    questionText: "Why is question creation more effective than answer-giving for struggling students?",
    options: JSON.stringify(["A) It's not more effective", "B) It builds ownership and deep understanding", "C) It's faster", "D) It requires less effort"]),
    correctAnswer: "B",
    difficulty: "medium",
    bloomLevel: "evaluate"
  },
  {
    module: "5QHackMath Methodology",
    questionText: "What happens when a student successfully creates a quality question?",
    options: JSON.stringify(["A) They get a reward", "B) They demonstrate mastery of the concept", "C) They skip the next lesson", "D) They teach other students"]),
    correctAnswer: "B",
    difficulty: "medium",
    bloomLevel: "evaluate"
  },
  {
    module: "5QHackMath Methodology",
    questionText: "How should teachers respond when a student's question is incorrect?",
    options: JSON.stringify(["A) Mark it wrong and move on", "B) Guide them to identify and fix the error", "C) Provide the correct question", "D) Ignore it"]),
    correctAnswer: "B",
    difficulty: "medium",
    bloomLevel: "apply"
  },
  {
    module: "5QHackMath Methodology",
    questionText: "What is the ultimate goal of the 5QHackMath methodology?",
    options: JSON.stringify(["A) High test scores", "B) Fast calculation", "C) Independent, confident mathematical thinkers", "D) Memorization of formulas"]),
    correctAnswer: "C",
    difficulty: "easy",
    bloomLevel: "understand"
  },

  // Bloom's Taxonomy (15 questions)
  {
    module: "Bloom's Taxonomy",
    questionText: "What is the lowest level of Bloom's Taxonomy?",
    options: JSON.stringify(["A) Understand", "B) Remember", "C) Apply", "D) Analyze"]),
    correctAnswer: "B",
    difficulty: "easy",
    bloomLevel: "remember"
  },
  {
    module: "Bloom's Taxonomy",
    questionText: "Which Bloom level involves breaking information into parts?",
    options: JSON.stringify(["A) Remember", "B) Understand", "C) Analyze", "D) Create"]),
    correctAnswer: "C",
    difficulty: "medium",
    bloomLevel: "understand"
  },
  {
    module: "Bloom's Taxonomy",
    questionText: "What is the highest level of Bloom's Taxonomy?",
    options: JSON.stringify(["A) Evaluate", "B) Analyze", "C) Apply", "D) Create"]),
    correctAnswer: "D",
    difficulty: "easy",
    bloomLevel: "remember"
  },
  {
    module: "Bloom's Taxonomy",
    questionText: "Which Bloom level is demonstrated when students create their own questions?",
    options: JSON.stringify(["A) Remember", "B) Understand", "C) Apply", "D) Create"]),
    correctAnswer: "D",
    difficulty: "medium",
    bloomLevel: "apply"
  },
  {
    module: "Bloom's Taxonomy",
    questionText: "What does the 'Apply' level of Bloom's Taxonomy involve?",
    options: JSON.stringify(["A) Memorizing facts", "B) Using knowledge in new situations", "C) Listing information", "D) Creating new ideas"]),
    correctAnswer: "B",
    difficulty: "medium",
    bloomLevel: "understand"
  },
  {
    module: "Bloom's Taxonomy",
    questionText: "Which verb is associated with the 'Evaluate' level?",
    options: JSON.stringify(["A) List", "B) Explain", "C) Judge", "D) Memorize"]),
    correctAnswer: "C",
    difficulty: "medium",
    bloomLevel: "remember"
  },
  {
    module: "Bloom's Taxonomy",
    questionText: "How does Bloom's Taxonomy support the 5QHackMath method?",
    options: JSON.stringify(["A) It doesn't", "B) It provides a framework for question complexity", "C) It replaces question creation", "D) It focuses only on memorization"]),
    correctAnswer: "B",
    difficulty: "medium",
    bloomLevel: "analyze"
  },
  {
    module: "Bloom's Taxonomy",
    questionText: "What is the 'Understand' level also known as?",
    options: JSON.stringify(["A) Knowledge", "B) Comprehension", "C) Application", "D) Synthesis"]),
    correctAnswer: "B",
    difficulty: "easy",
    bloomLevel: "remember"
  },
  {
    module: "Bloom's Taxonomy",
    questionText: "Which Bloom level requires making judgments based on criteria?",
    options: JSON.stringify(["A) Analyze", "B) Apply", "C) Evaluate", "D) Remember"]),
    correctAnswer: "C",
    difficulty: "medium",
    bloomLevel: "understand"
  },
  {
    module: "Bloom's Taxonomy",
    questionText: "Why is it important to progress through Bloom's levels?",
    options: JSON.stringify(["A) It's not important", "B) It builds deeper understanding progressively", "C) It's faster", "D) It's easier to teach"]),
    correctAnswer: "B",
    difficulty: "medium",
    bloomLevel: "evaluate"
  },
  {
    module: "Bloom's Taxonomy",
    questionText: "Which Bloom level is demonstrated by explaining a concept in your own words?",
    options: JSON.stringify(["A) Remember", "B) Understand", "C) Analyze", "D) Create"]),
    correctAnswer: "B",
    difficulty: "medium",
    bloomLevel: "apply"
  },
  {
    module: "Bloom's Taxonomy",
    questionText: "What is the relationship between Bloom's Taxonomy and question quality?",
    options: JSON.stringify(["A) No relationship", "B) Higher Bloom levels = higher quality questions", "C) Lower levels are better", "D) Only 'Remember' level matters"]),
    correctAnswer: "B",
    difficulty: "medium",
    bloomLevel: "analyze"
  },
  {
    module: "Bloom's Taxonomy",
    questionText: "Which Bloom level involves comparing and contrasting?",
    options: JSON.stringify(["A) Remember", "B) Understand", "C) Analyze", "D) Apply"]),
    correctAnswer: "C",
    difficulty: "medium",
    bloomLevel: "understand"
  },
  {
    module: "Bloom's Taxonomy",
    questionText: "How should teachers use Bloom's Taxonomy in lesson planning?",
    options: JSON.stringify(["A) Ignore it", "B) Design activities across all levels", "C) Focus only on 'Remember'", "D) Skip lower levels"]),
    correctAnswer: "B",
    difficulty: "medium",
    bloomLevel: "apply"
  },
  {
    module: "Bloom's Taxonomy",
    questionText: "What is the purpose of the 'Create' level in Bloom's Taxonomy?",
    options: JSON.stringify(["A) Memorization", "B) Producing new or original work", "C) Repeating information", "D) Following instructions"]),
    correctAnswer: "B",
    difficulty: "easy",
    bloomLevel: "understand"
  },

  // Teaching Practices & Student Engagement (15 questions)
  {
    module: "Teaching Practices",
    questionText: "What is the primary responsibility of a SCHROOL teacher?",
    options: JSON.stringify(["A) Provide all answers", "B) Facilitate student question creation", "C) Grade worksheets", "D) Lecture for full hour"]),
    correctAnswer: "B",
    difficulty: "easy",
    bloomLevel: "remember"
  },
  {
    module: "Teaching Practices",
    questionText: "How should teachers handle struggling students during Zoom sessions?",
    options: JSON.stringify(["A) Give them answers immediately", "B) Guide with questions, not answers", "C) Skip them and move on", "D) Assign extra homework"]),
    correctAnswer: "B",
    difficulty: "medium",
    bloomLevel: "apply"
  },
  {
    module: "Teaching Practices",
    questionText: "What is the recommended teacher payment per session?",
    options: JSON.stringify(["A) $20 USD", "B) $25 USD", "C) $30 USD", "D) $40 USD"]),
    correctAnswer: "C",
    difficulty: "easy",
    bloomLevel: "remember"
  },
  {
    module: "Teaching Practices",
    questionText: "How often should Elite students have Zoom sessions?",
    options: JSON.stringify(["A) Once per week", "B) Twice per week", "C) Three times per week", "D) Daily"]),
    correctAnswer: "B",
    difficulty: "easy",
    bloomLevel: "remember"
  },
  {
    module: "Teaching Practices",
    questionText: "What should teachers do when contacting parents?",
    options: JSON.stringify(["A) Only report problems", "B) Provide balanced feedback with progress and areas for growth", "C) Never contact parents", "D) Only send grades"]),
    correctAnswer: "B",
    difficulty: "medium",
    bloomLevel: "apply"
  },
  {
    module: "Teaching Practices",
    questionText: "What is required before a teacher can start teaching at SCHROOL?",
    options: JSON.stringify(["A) Just an application", "B) Certification, compliance, and document verification", "C) Only a teaching degree", "D) Nothing, anyone can teach"]),
    correctAnswer: "B",
    difficulty: "easy",
    bloomLevel: "remember"
  },
  {
    module: "Teaching Practices",
    questionText: "How should teachers respond to parent concerns?",
    options: JSON.stringify(["A) Ignore them", "B) Defensively", "C) Professionally and promptly", "D) Only through admin"]),
    correctAnswer: "C",
    difficulty: "easy",
    bloomLevel: "apply"
  },
  {
    module: "Teaching Practices",
    questionText: "What is the purpose of the testing window (Friday-Sunday)?",
    options: JSON.stringify(["A) Convenience only", "B) Allows multiple attempts and reflection time", "C) To make it harder", "D) Random choice"]),
    correctAnswer: "B",
    difficulty: "medium",
    bloomLevel: "understand"
  },
  {
    module: "Teaching Practices",
    questionText: "What document must teachers sign regarding confidentiality?",
    options: JSON.stringify(["A) Terms & Conditions", "B) Privacy Policy", "C) NDA (Non-Disclosure Agreement)", "D) GDPR form"]),
    correctAnswer: "C",
    difficulty: "easy",
    bloomLevel: "remember"
  },
  {
    module: "Teaching Practices",
    questionText: "How should teachers prepare for each Zoom session?",
    options: JSON.stringify(["A) No preparation needed", "B) Review student progress and plan guiding questions", "C) Just show up", "D) Prepare lectures"]),
    correctAnswer: "B",
    difficulty: "medium",
    bloomLevel: "apply"
  },
  {
    module: "Teaching Practices",
    questionText: "What is the role of background checks (WWCC) in teacher hiring?",
    options: JSON.stringify(["A) Optional", "B) Mandatory for student safety", "C) Not required", "D) Only for full-time teachers"]),
    correctAnswer: "B",
    difficulty: "easy",
    bloomLevel: "understand"
  },
  {
    module: "Teaching Practices",
    questionText: "How should teachers track student progress?",
    options: JSON.stringify(["A) Don't track it", "B) Memory only", "C) Use platform's progress tracking system", "D) Paper notes only"]),
    correctAnswer: "C",
    difficulty: "easy",
    bloomLevel: "apply"
  },
  {
    module: "Teaching Practices",
    questionText: "What should teachers do if a student is not progressing?",
    options: JSON.stringify(["A) Give up on them", "B) Adjust approach and communicate with parents", "C) Assign more homework", "D) Ignore it"]),
    correctAnswer: "B",
    difficulty: "medium",
    bloomLevel: "evaluate"
  },
  {
    module: "Teaching Practices",
    questionText: "What is the expected outcome of teacher certification?",
    options: JSON.stringify(["A) Just a certificate", "B) Deep understanding of 5QHackMath methodology", "C) Higher salary", "D) Fewer students"]),
    correctAnswer: "B",
    difficulty: "medium",
    bloomLevel: "understand"
  },
  {
    module: "Teaching Practices",
    questionText: "How should teachers handle session cancellations?",
    options: JSON.stringify(["A) Just don't show up", "B) Notify admin and student/parent promptly", "C) Cancel without notice", "D) Send a text message only"]),
    correctAnswer: "B",
    difficulty: "easy",
    bloomLevel: "apply"
  },
];

console.log(`Seeding ${questions.length} assessment questions...`);

for (const question of questions) {
  await db.insert(assessmentQuestions).values(question);
}

console.log("✅ Assessment questions seeded successfully!");

await connection.end();
