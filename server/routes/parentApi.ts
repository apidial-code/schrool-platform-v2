import express from 'express';
import mysql from 'mysql2/promise';

const router = express.Router();

// Direct database connection (bypassing Drizzle ORM)
async function getDirectConnection() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'gateway03.us-east-1.prod.aws.tidbcloud.com',
      port: parseInt(process.env.DB_PORT || '4000'),
      user: process.env.DB_USER || '3WDHskPL2zMjgDg.root',
      password: process.env.DB_PASSWORD || 'Q167DxS3Qvlr8XEdF8Lc',
      database: process.env.DB_NAME || 'athKxnRzr23ZuANMqu7Ap8',
      ssl: {
        rejectUnauthorized: true,
      },
    });
    return connection;
  } catch (error) {
    console.error('[parentApi] Connection error:', error);
    throw error;
  }
}

// GET /api/parent/direct/children - Get all children linked to parent
router.get('/direct/children', async (req, res) => {
  try {
    // Get parent ID from auth header or session
    const parentId = req.query.parentId as string;
    const parentEmail = req.query.parentEmail as string;
    
    console.log(`[parentApi] Fetching children for parent: ${parentId || parentEmail}`);
    
    const connection = await getDirectConnection();
    
    let children: any[] = [];
    
    // If demo parent, return demo student
    if (parentEmail === 'parent@schrool.com') {
      const [demoRows] = await connection.execute(
        'SELECT id, name, email, role FROM users WHERE email = ? LIMIT 1',
        ['student@schrool.com']
      );
      children = (demoRows as any[]);
    } else if (parentId) {
      // Get linked students
      const [linkRows] = await connection.execute(
        'SELECT studentId FROM parentStudents WHERE parentId = ?',
        [parseInt(parentId)]
      );
      
      const studentIds = (linkRows as any[]).map(l => l.studentId);
      
      if (studentIds.length > 0) {
        const placeholders = studentIds.map(() => '?').join(',');
        const [studentRows] = await connection.execute(
          `SELECT id, name, email, role FROM users WHERE id IN (${placeholders})`,
          studentIds
        );
        children = (studentRows as any[]);
      }
    }
    
    await connection.end();
    
    console.log(`[parentApi] Successfully retrieved ${children.length} children`);
    res.json(children);
  } catch (error) {
    console.error('[parentApi] Error:', error);
    res.status(500).json({ 
      error: 'Failed to fetch children',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// GET /api/parent/direct/child/:studentId/progress - Get child's progress
router.get('/direct/child/:studentId/progress', async (req, res) => {
  try {
    const { studentId } = req.params;
    const parentId = req.query.parentId as string;
    
    console.log(`[parentApi] Fetching progress for student ${studentId}`);
    
    const connection = await getDirectConnection();
    
    // Verify parent-child relationship
    const [linkRows] = await connection.execute(
      'SELECT id FROM parentStudents WHERE parentId = ? AND studentId = ?',
      [parseInt(parentId || '0'), parseInt(studentId)]
    );
    
    if ((linkRows as any[]).length === 0) {
      await connection.end();
      return res.status(403).json({ error: 'Not authorized' });
    }
    
    // Get progress records
    const [progressRows] = await connection.execute(
      'SELECT * FROM userProgress WHERE userId = ?',
      [parseInt(studentId)]
    );
    
    // Get lessons
    const [lessonRows] = await connection.execute(
      'SELECT id, title, description FROM lessons ORDER BY orderIndex'
    );
    
    await connection.end();
    
    const progressRecords = progressRows as any[];
    const lessons = lessonRows as any[];
    
    // Calculate stats
    const totalLessons = lessons.length;
    const completedLessons = progressRecords.filter(p => p.completed === 1).length;
    const progressPercentage = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0;
    
    const scoresWithProgress = progressRecords.filter(p => p.totalAttempts > 0);
    const overallAverage = scoresWithProgress.length > 0
      ? scoresWithProgress.reduce((sum: number, p: any) => sum + (p.correctAnswers / p.totalAttempts) * 100, 0) / scoresWithProgress.length
      : 0;
    
    const perfectScores = progressRecords.filter(p => 
      p.easyCompleted === 1 && 
      p.mediumCompleted === 1 && 
      p.challengingCompleted === 1 &&
      (p.easyScore || 0) >= 8 &&
      (p.mediumScore || 0) >= 8 &&
      (p.challengingScore || 0) >= 8
    ).length;
    
    console.log(`[parentApi] Successfully retrieved progress for student ${studentId}`);
    res.json({
      totalLessons,
      completedLessons,
      progressPercentage: Math.round(progressPercentage),
      overallAverage: Math.round(overallAverage),
      perfectScores,
      weeksCompleted: Math.floor(completedLessons / 1.5),
      progressRecords,
    });
  } catch (error) {
    console.error('[parentApi] Error:', error);
    res.status(500).json({ 
      error: 'Failed to fetch progress',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// GET /api/parent/direct/child/:studentId/assignments - Get child's assignments
router.get('/direct/child/:studentId/assignments', async (req, res) => {
  try {
    const { studentId } = req.params;
    const parentId = req.query.parentId as string;
    
    console.log(`[parentApi] Fetching assignments for student ${studentId}`);
    
    const connection = await getDirectConnection();
    
    // Verify parent-child relationship
    const [linkRows] = await connection.execute(
      'SELECT id FROM parentStudents WHERE parentId = ? AND studentId = ?',
      [parseInt(parentId || '0'), parseInt(studentId)]
    );
    
    if ((linkRows as any[]).length === 0) {
      await connection.end();
      return res.status(403).json({ error: 'Not authorized' });
    }
    
    // Get lessons
    const [lessonRows] = await connection.execute(
      'SELECT id, title, description FROM lessons ORDER BY orderIndex'
    );
    
    // Get progress
    const [progressRows] = await connection.execute(
      'SELECT * FROM userProgress WHERE userId = ?',
      [parseInt(studentId)]
    );
    
    await connection.end();
    
    const lessons = lessonRows as any[];
    const progressRecords = progressRows as any[];
    
    // Combine lessons with progress
    const assignments = lessons.map(lesson => {
      const progress = progressRecords.find(p => p.lessonId === lesson.id);
      
      return {
        id: lesson.id,
        title: lesson.title,
        description: lesson.description,
        status: progress?.completed === 1 ? "completed" : progress ? "in_progress" : "upcoming",
        easyScore: progress?.easyScore || 0,
        mediumScore: progress?.mediumScore || 0,
        challengingScore: progress?.challengingScore || 0,
        overallScore: progress ? Math.round(((progress.easyScore || 0) + (progress.mediumScore || 0) + (progress.challengingScore || 0)) / 3) : 0,
        lastAttemptAt: progress?.lastAttemptAt,
        completedAt: progress?.completedAt,
      };
    });
    
    console.log(`[parentApi] Successfully retrieved ${assignments.length} assignments for student ${studentId}`);
    res.json(assignments);
  } catch (error) {
    console.error('[parentApi] Error:', error);
    res.status(500).json({ 
      error: 'Failed to fetch assignments',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

export default router;
