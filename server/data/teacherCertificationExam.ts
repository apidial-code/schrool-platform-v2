/**
 * Teacher Certification Exam Questions
 * Comprehensive exam covering all three modules
 * Passing Score: 80% (36 out of 45 questions)
 * Maximum Attempts: 5
 */

export interface ExamQuestion {
  id: number;
  module: "privacy" | "blooms" | "communication";
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  difficulty: "easy" | "medium" | "hard";
}

export const TEACHER_CERTIFICATION_EXAM: ExamQuestion[] = [
  // ============================================================================
  // MODULE 1: STUDENT PRIVACY AND CONFIDENTIALITY (15 questions)
  // ============================================================================

  {
    id: 1,
    module: "privacy",
    question: "What does FERPA stand for?",
    options: [
      "Family Educational Rights and Privacy Act",
      "Federal Education Records and Privacy Authority",
      "Family Education Records and Personal Access",
      "Federal Educational Rights and Privacy Administration",
    ],
    correctAnswer: "Family Educational Rights and Privacy Act",
    explanation: "FERPA is the U.S. law that protects student educational records and privacy rights.",
    difficulty: "easy",
  },

  {
    id: 2,
    module: "privacy",
    question: "According to FERPA, who has the right to access a student's educational records?",
    options: [
      "Only school administrators",
      "Parents of minor students and eligible students over 18",
      "Any teacher in the school",
      "The student's peers and classmates",
    ],
    correctAnswer: "Parents of minor students and eligible students over 18",
    explanation: "FERPA grants parents and eligible students (18+) the right to review educational records.",
    difficulty: "easy",
  },

  {
    id: 3,
    module: "privacy",
    question: "What is the primary purpose of maintaining student confidentiality in online teaching?",
    options: [
      "To make the teacher's job easier",
      "To protect student data and build trust with families",
      "To comply with school policies only",
      "To prevent students from accessing their own records",
    ],
    correctAnswer: "To protect student data and build trust with families",
    explanation: "Confidentiality protects sensitive student information and maintains professional trust.",
    difficulty: "easy",
  },

  {
    id: 4,
    module: "privacy",
    question: "Which of the following is NOT an appropriate method for sharing student grades?",
    options: [
      "Secure Learning Management System (LMS)",
      "Direct email to parents",
      "Password-protected student portal",
      "Encrypted communication channel",
    ],
    correctAnswer: "Direct email to parents",
    explanation: "Email is not secure enough for sensitive student information. Use official LMS platforms instead.",
    difficulty: "medium",
  },

  {
    id: 5,
    module: "privacy",
    question: "What should you do before recording an online lesson?",
    options: [
      "Record immediately without notice",
      "Obtain explicit written consent from parents and students",
      "Inform students only verbally",
      "Ask the school administrator's permission only",
    ],
    correctAnswer: "Obtain explicit written consent from parents and students",
    explanation: "Recording students without consent violates privacy laws in many jurisdictions.",
    difficulty: "medium",
  },

  {
    id: 6,
    module: "privacy",
    question: "Where should sensitive student discussions take place in a virtual classroom?",
    options: [
      "In the main session with all students present",
      "In public chat where everyone can see",
      "In one-on-one breakout rooms or private messages",
      "On social media platforms",
    ],
    correctAnswer: "In one-on-one breakout rooms or private messages",
    explanation: "Private discussions prevent unintended eavesdropping and maintain student confidentiality.",
    difficulty: "medium",
  },

  {
    id: 7,
    module: "privacy",
    question: "What is the best practice for storing digital student records?",
    options: [
      "On personal computers without encryption",
      "In encrypted and password-protected databases",
      "On shared USB drives",
      "In public cloud storage without restrictions",
    ],
    correctAnswer: "In encrypted and password-protected databases",
    explanation: "Encryption and password protection are essential for securing digital student records.",
    difficulty: "easy",
  },

  {
    id: 8,
    module: "privacy",
    question: "Can you discuss a student's grades in a public group chat?",
    options: [
      "Yes, if the student is present",
      "Yes, if you use general terms",
      "No, this violates student privacy",
      "Yes, as long as you don't mention the student's name",
    ],
    correctAnswer: "No, this violates student privacy",
    explanation: "Public discussions of individual student performance violate privacy laws and best practices.",
    difficulty: "easy",
  },

  {
    id: 9,
    module: "privacy",
    question: "What should you do if a parent requests access to their child's educational records?",
    options: [
      "Deny the request",
      "Provide records in a timely manner and guide them through the process",
      "Tell them to contact the school later",
      "Share the records via email without verification",
    ],
    correctAnswer: "Provide records in a timely manner and guide them through the process",
    explanation: "Parents have a legal right to access their child's records under FERPA.",
    difficulty: "medium",
  },

  {
    id: 10,
    module: "privacy",
    question: "What is two-factor authentication (2FA)?",
    options: [
      "Using two passwords for the same account",
      "An extra layer of security requiring two forms of verification",
      "Changing your password twice per month",
      "Sharing your password with two people",
    ],
    correctAnswer: "An extra layer of security requiring two forms of verification",
    explanation: "2FA adds security by requiring multiple verification methods before accessing records.",
    difficulty: "medium",
  },

  {
    id: 11,
    module: "privacy",
    question: "Can you share a student's educational record with an external tutor without consent?",
    options: [
      "Yes, if the tutor is helping the student",
      "Yes, if the school approves",
      "No, written parental consent is required",
      "Yes, if you keep a copy for yourself",
    ],
    correctAnswer: "No, written parental consent is required",
    explanation: "Sharing records with third parties requires documented written consent from parents.",
    difficulty: "hard",
  },

  {
    id: 12,
    module: "privacy",
    question: "What should you do if you discover a privacy breach involving student data?",
    options: [
      "Keep it quiet to avoid trouble",
      "Report it immediately to the relevant administrative body",
      "Tell only your colleagues",
      "Wait to see if anyone notices",
    ],
    correctAnswer: "Report it immediately to the relevant administrative body",
    explanation: "Reporting breaches promptly is essential for maintaining compliance and protecting students.",
    difficulty: "hard",
  },

  {
    id: 13,
    module: "privacy",
    question: "Which of the following is a legitimate reason to disclose student information without consent?",
    options: [
      "To share with other teachers in the break room",
      "To post on social media",
      "Health or safety emergencies",
      "To help with marketing the school",
    ],
    correctAnswer: "Health or safety emergencies",
    explanation: "Health/safety emergencies and legal requirements are exceptions to consent requirements.",
    difficulty: "hard",
  },

  {
    id: 14,
    module: "privacy",
    question: "What should parents be able to do if they find inaccurate information in their child's records?",
    options: [
      "Nothing, records cannot be changed",
      "Request corrections through a clear process",
      "Change the records themselves",
      "Contact the school board only",
    ],
    correctAnswer: "Request corrections through a clear process",
    explanation: "Parents have the right to request amendments to incorrect student records.",
    difficulty: "medium",
  },

  {
    id: 15,
    module: "privacy",
    question: "What is the most secure way to communicate about sensitive student matters?",
    options: [
      "Text messages",
      "Public messaging platforms",
      "Secure, official communication channels with encryption",
      "Phone calls without documentation",
    ],
    correctAnswer: "Secure, official communication channels with encryption",
    explanation: "Encrypted, official channels ensure both security and documentation of communications.",
    difficulty: "medium",
  },

  // ============================================================================
  // MODULE 2: BLOOM'S TAXONOMY (15 questions)
  // ============================================================================

  {
    id: 16,
    module: "blooms",
    question: "Who developed Bloom's Taxonomy?",
    options: [
      "John Dewey",
      "Benjamin Bloom and his committee",
      "Maria Montessori",
      "Paulo Freire",
    ],
    correctAnswer: "Benjamin Bloom and his committee",
    explanation: "Benjamin Bloom led a committee that developed the taxonomy in 1956.",
    difficulty: "easy",
  },

  {
    id: 17,
    module: "blooms",
    question: "What is the primary purpose of Bloom's Taxonomy?",
    options: [
      "To rank students by ability",
      "To classify learning objectives by cognitive complexity",
      "To measure teacher effectiveness",
      "To replace traditional grading systems",
    ],
    correctAnswer: "To classify learning objectives by cognitive complexity",
    explanation: "Bloom's Taxonomy helps align goals, teaching methods, and assessments.",
    difficulty: "easy",
  },

  {
    id: 18,
    module: "blooms",
    question: "What are the six levels of Bloom's Taxonomy (revised 2001)?",
    options: [
      "Know, Understand, Apply, Analyze, Synthesize, Evaluate",
      "Remember, Understand, Apply, Analyze, Evaluate, Create",
      "Learn, Comprehend, Use, Break Down, Judge, Invent",
      "Identify, Explain, Demonstrate, Compare, Assess, Produce",
    ],
    correctAnswer: "Remember, Understand, Apply, Analyze, Evaluate, Create",
    explanation: "The 2001 revision modernized the taxonomy with observable action verbs.",
    difficulty: "easy",
  },

  {
    id: 19,
    module: "blooms",
    question: "Which level of Bloom's Taxonomy represents the highest order of thinking?",
    options: [
      "Remember",
      "Understand",
      "Analyze",
      "Create",
    ],
    correctAnswer: "Create",
    explanation: "Create is the highest level, requiring students to produce new work.",
    difficulty: "easy",
  },

  {
    id: 20,
    module: "blooms",
    question: "What is an example of a 'Remember' level learning objective?",
    options: [
      "Design a new marketing campaign",
      "List the capitals of all countries",
      "Explain why photosynthesis is important",
      "Compare two different teaching methods",
    ],
    correctAnswer: "List the capitals of all countries",
    explanation: "Remember level involves recalling facts and basic concepts.",
    difficulty: "medium",
  },

  {
    id: 21,
    module: "blooms",
    question: "Which verb is most appropriate for an 'Analyze' level objective?",
    options: [
      "List",
      "Explain",
      "Compare",
      "Create",
    ],
    correctAnswer: "Compare",
    explanation: "Analyze involves breaking down information; compare is an appropriate verb.",
    difficulty: "medium",
  },

  {
    id: 22,
    module: "blooms",
    question: "What does 'Apply' level learning involve?",
    options: [
      "Memorizing facts",
      "Using knowledge in new situations",
      "Judging the value of information",
      "Creating original works",
    ],
    correctAnswer: "Using knowledge in new situations",
    explanation: "Apply involves using learned knowledge to solve new problems.",
    difficulty: "medium",
  },

  {
    id: 23,
    module: "blooms",
    question: "Which learning level requires students to make judgments based on criteria?",
    options: [
      "Remember",
      "Understand",
      "Evaluate",
      "Create",
    ],
    correctAnswer: "Evaluate",
    explanation: "Evaluate involves making judgments and defending decisions.",
    difficulty: "medium",
  },

  {
    id: 24,
    module: "blooms",
    question: "What is the relationship between Bloom's Taxonomy and lesson planning?",
    options: [
      "They are unrelated",
      "Bloom's helps align objectives, activities, and assessments",
      "Bloom's is only for assessment",
      "Bloom's replaces lesson planning",
    ],
    correctAnswer: "Bloom's helps align objectives, activities, and assessments",
    explanation: "Bloom's provides a framework for designing coherent lessons.",
    difficulty: "hard",
  },

  {
    id: 25,
    module: "blooms",
    question: "When designing differentiated instruction, what should you do?",
    options: [
      "Keep all students at the Remember level",
      "Move students beyond lower levels toward analysis, evaluation, and creation",
      "Only use the Create level",
      "Avoid using Bloom's Taxonomy",
    ],
    correctAnswer: "Move students beyond lower levels toward analysis, evaluation, and creation",
    explanation: "Differentiation involves scaffolding students toward higher-order thinking.",
    difficulty: "hard",
  },

  {
    id: 26,
    module: "blooms",
    question: "Which of the following is a 'Create' level objective?",
    options: [
      "Define the term 'ecosystem'",
      "Explain the water cycle",
      "Design a sustainable city plan",
      "Identify different types of clouds",
    ],
    correctAnswer: "Design a sustainable city plan",
    explanation: "Create involves producing new or original work.",
    difficulty: "medium",
  },

  {
    id: 27,
    module: "blooms",
    question: "What is the 'knowledge dimension' in the revised Bloom's Taxonomy?",
    options: [
      "The difficulty of the content",
      "The type of knowledge being learned (factual, conceptual, procedural, metacognitive)",
      "The number of students in the class",
      "The time spent on a lesson",
    ],
    correctAnswer: "The type of knowledge being learned (factual, conceptual, procedural, metacognitive)",
    explanation: "The knowledge dimension categorizes what students are learning.",
    difficulty: "hard",
  },

  {
    id: 28,
    module: "blooms",
    question: "How should assessment align with learning objectives?",
    options: [
      "Assessment should be unrelated to objectives",
      "Assessment should measure the same cognitive level as the objectives",
      "Assessment should always be at the Remember level",
      "Assessment is not important if objectives are clear",
    ],
    correctAnswer: "Assessment should measure the same cognitive level as the objectives",
    explanation: "Alignment ensures that assessments actually measure what was taught.",
    difficulty: "hard",
  },

  {
    id: 29,
    module: "blooms",
    question: "What verb would you use for an 'Understand' level objective?",
    options: [
      "Create",
      "Summarize",
      "Evaluate",
      "Construct",
    ],
    correctAnswer: "Summarize",
    explanation: "Summarize is an appropriate verb for Understand level.",
    difficulty: "medium",
  },

  {
    id: 30,
    module: "blooms",
    question: "Why is it important to include higher-order thinking levels in your lessons?",
    options: [
      "It makes lessons more difficult",
      "It develops critical thinking and problem-solving skills",
      "It reduces the need for assessment",
      "It eliminates the need for lower-level thinking",
    ],
    correctAnswer: "It develops critical thinking and problem-solving skills",
    explanation: "Higher-order thinking prepares students for real-world challenges.",
    difficulty: "hard",
  },

  // ============================================================================
  // MODULE 3: TEACHER-PARENT COMMUNICATION (15 questions)
  // ============================================================================

  {
    id: 31,
    module: "communication",
    question: "What is the most appropriate channel for contacting parents about student progress?",
    options: [
      "Personal social media accounts",
      "The platform's official messaging tools",
      "Personal phone calls",
      "Text messages",
    ],
    correctAnswer: "The platform's official messaging tools",
    explanation: "Official channels provide documentation and maintain professional boundaries.",
    difficulty: "easy",
  },

  {
    id: 32,
    module: "communication",
    question: "How should you notify parents of schedule changes?",
    options: [
      "Wait until the change happens",
      "Notify them promptly through official channels",
      "Tell the student to inform their parents",
      "Post on social media",
    ],
    correctAnswer: "Notify them promptly through official channels",
    explanation: "Prompt notification through official channels shows professionalism and respect.",
    difficulty: "easy",
  },

  {
    id: 33,
    module: "communication",
    question: "What should you avoid discussing with parents?",
    options: [
      "Student academic progress",
      "Attendance issues",
      "Unrelated matters or personal opinions",
      "Concerns about student behavior",
    ],
    correctAnswer: "Unrelated matters or personal opinions",
    explanation: "Professional communication focuses on educational matters only.",
    difficulty: "easy",
  },

  {
    id: 34,
    module: "communication",
    question: "How should you handle a difficult conversation with a parent?",
    options: [
      "Avoid the conversation",
      "Be defensive and argumentative",
      "Remain professional, listen actively, and focus on the student's benefit",
      "Involve other students in the discussion",
    ],
    correctAnswer: "Remain professional, listen actively, and focus on the student's benefit",
    explanation: "Professional communication maintains relationships and focuses on student success.",
    difficulty: "medium",
  },

  {
    id: 35,
    module: "communication",
    question: "What is the purpose of regular communication with parents?",
    options: [
      "To complain about the student",
      "To build trust and keep parents informed of progress",
      "To avoid accountability",
      "To make the teacher's job easier",
    ],
    correctAnswer: "To build trust and keep parents informed of progress",
    explanation: "Regular communication strengthens the teacher-parent partnership.",
    difficulty: "medium",
  },

  {
    id: 36,
    module: "communication",
    question: "How should you document parent communications?",
    options: [
      "Keep no record",
      "Write informal notes on paper",
      "Keep records in the official platform for accountability",
      "Tell the parent what you discussed later",
    ],
    correctAnswer: "Keep records in the official platform for accountability",
    explanation: "Documentation provides accountability and protects both teacher and parent.",
    difficulty: "medium",
  },

  {
    id: 37,
    module: "communication",
    question: "What should you do if a parent requests to communicate outside the platform?",
    options: [
      "Agree to use personal email or phone",
      "Politely redirect them to use the official platform",
      "Ignore the request",
      "Agree but don't document it",
    ],
    correctAnswer: "Politely redirect them to use the official platform",
    explanation: "Official channels ensure documentation and maintain professional boundaries.",
    difficulty: "medium",
  },

  {
    id: 38,
    module: "communication",
    question: "How should you communicate about a student's behavioral issues?",
    options: [
      "Share it publicly in group chats",
      "Use private, professional communication with parents",
      "Tell other teachers first",
      "Avoid mentioning it",
    ],
    correctAnswer: "Use private, professional communication with parents",
    explanation: "Private communication respects the student's dignity and involves parents appropriately.",
    difficulty: "medium",
  },

  {
    id: 39,
    module: "communication",
    question: "What is the best frequency for parent communication?",
    options: [
      "Never, unless there's a problem",
      "Only at report card time",
      "Regular updates, both positive and constructive",
      "Only when the student fails",
    ],
    correctAnswer: "Regular updates, both positive and constructive",
    explanation: "Regular communication builds relationships and prevents surprises.",
    difficulty: "medium",
  },

  {
    id: 40,
    module: "communication",
    question: "How should you respond to a parent complaint?",
    options: [
      "Become defensive",
      "Listen, acknowledge, and work toward a solution",
      "Ignore it",
      "Complain to other teachers",
    ],
    correctAnswer: "Listen, acknowledge, and work toward a solution",
    explanation: "Professional responses to complaints strengthen relationships and resolve issues.",
    difficulty: "hard",
  },

  {
    id: 41,
    module: "communication",
    question: "What information should you include in progress reports to parents?",
    options: [
      "Only negative feedback",
      "Academic progress, strengths, and areas for improvement",
      "Personal opinions about the student",
      "Comparisons to other students",
    ],
    correctAnswer: "Academic progress, strengths, and areas for improvement",
    explanation: "Balanced reports provide a complete picture of student progress.",
    difficulty: "medium",
  },

  {
    id: 42,
    module: "communication",
    question: "How should you handle a parent who disagrees with your assessment?",
    options: [
      "Refuse to discuss it",
      "Listen to their perspective and explain your assessment professionally",
      "Change the grade to make them happy",
      "Involve the student in the argument",
    ],
    correctAnswer: "Listen to their perspective and explain your assessment professionally",
    explanation: "Professional dialogue can resolve disagreements and improve understanding.",
    difficulty: "hard",
  },

  {
    id: 43,
    module: "communication",
    question: "What tone should you use when communicating with parents?",
    options: [
      "Condescending",
      "Casual and informal",
      "Professional, respectful, and collaborative",
      "Angry or frustrated",
    ],
    correctAnswer: "Professional, respectful, and collaborative",
    explanation: "A professional tone maintains boundaries and builds trust.",
    difficulty: "easy",
  },

  {
    id: 44,
    module: "communication",
    question: "How should you handle a parent who contacts you at inappropriate times?",
    options: [
      "Answer immediately no matter what",
      "Ignore all messages",
      "Set clear boundaries and respond during appropriate hours",
      "Block their contact",
    ],
    correctAnswer: "Set clear boundaries and respond during appropriate hours",
    explanation: "Clear boundaries protect your well-being while maintaining professionalism.",
    difficulty: "hard",
  },

  {
    id: 45,
    module: "communication",
    question: "What is the key to effective teacher-parent partnerships?",
    options: [
      "Teachers always being right",
      "Parents always being right",
      "Mutual respect, open communication, and shared focus on student success",
      "Minimal interaction",
    ],
    correctAnswer: "Mutual respect, open communication, and shared focus on student success",
    explanation: "Strong partnerships are built on collaboration and shared goals.",
    difficulty: "hard",
  },
];

/**
 * Calculate exam score
 */
export function calculateExamScore(answers: Record<number, string>): {
  score: number;
  percentage: number;
  passed: boolean;
  correctCount: number;
  totalQuestions: number;
} {
  let correctCount = 0;
  const totalQuestions = TEACHER_CERTIFICATION_EXAM.length;

  TEACHER_CERTIFICATION_EXAM.forEach((question) => {
    if (answers[question.id] === question.correctAnswer) {
      correctCount++;
    }
  });

  const percentage = (correctCount / totalQuestions) * 100;
  const passed = percentage >= 80;

  return {
    score: Math.round(percentage),
    percentage: Math.round(percentage * 100) / 100,
    passed,
    correctCount,
    totalQuestions,
  };
}

/**
 * Get questions by module
 */
export function getQuestionsByModule(module: "privacy" | "blooms" | "communication") {
  return TEACHER_CERTIFICATION_EXAM.filter((q) => q.module === module);
}

/**
 * Get random exam (shuffle questions)
 */
export function getRandomizedExam() {
  const shuffled = [...TEACHER_CERTIFICATION_EXAM].sort(() => Math.random() - 0.5);
  return shuffled;
}

/**
 * Get exam statistics
 */
export function getExamStatistics() {
  const privacyQuestions = getQuestionsByModule("privacy");
  const bloomsQuestions = getQuestionsByModule("blooms");
  const communicationQuestions = getQuestionsByModule("communication");

  return {
    totalQuestions: TEACHER_CERTIFICATION_EXAM.length,
    passingScore: 80,
    passingQuestions: Math.ceil((80 / 100) * TEACHER_CERTIFICATION_EXAM.length),
    modules: {
      privacy: privacyQuestions.length,
      blooms: bloomsQuestions.length,
      communication: communicationQuestions.length,
    },
    difficulty: {
      easy: TEACHER_CERTIFICATION_EXAM.filter((q) => q.difficulty === "easy").length,
      medium: TEACHER_CERTIFICATION_EXAM.filter((q) => q.difficulty === "medium").length,
      hard: TEACHER_CERTIFICATION_EXAM.filter((q) => q.difficulty === "hard").length,
    },
  };
}
