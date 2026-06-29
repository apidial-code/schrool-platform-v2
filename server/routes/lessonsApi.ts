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
    console.error('[lessonsApi] Connection error:', error);
    throw error;
  }
}

// GET /data/lessons - Direct database query (workaround) - Using /data instead of /direct to bypass proxy
router.get('/', async (req, res) => {
  try {
    console.log('[lessonsApi] Fetching lessons via direct query');
    const connection = await getDirectConnection();
    
    const [rows] = await connection.execute(
      'SELECT id, title, description, videoId, thumbnailUrl, duration, orderIndex, category, createdAt FROM lessons ORDER BY orderIndex'
    );
    
    await connection.end();
    
    console.log(`[lessonsApi] Successfully retrieved ${(rows as any[]).length} lessons`);
    res.json(rows);
  } catch (error) {
    console.error('[lessonsApi] Error:', error);
    res.status(500).json({ 
      error: 'Failed to fetch lessons',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// GET /data/lessons/:id - Get lesson by ID - Using /data instead of /direct to bypass proxy
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    console.log(`[lessonsApi] ROUTE MATCHED: GET /direct/:id with id=${id}`);
    console.log(`[lessonsApi] Fetching lesson ${id} via direct query`);
    
    const connection = await getDirectConnection();
    
    const [rows] = await connection.execute(
      'SELECT id, title, description, videoId, thumbnailUrl, duration, orderIndex, category, createdAt FROM lessons WHERE id = ? LIMIT 1',
      [parseInt(id)]
    );
    
    await connection.end();
    
    if ((rows as any[]).length === 0) {
      return res.status(404).json({ error: 'Lesson not found' });
    }
    
    console.log(`[lessonsApi] Successfully retrieved lesson ${id}`);
    res.json((rows as any[])[0]);
  } catch (error) {
    console.error('[lessonsApi] Error:', error);
    res.status(500).json({ 
      error: 'Failed to fetch lesson',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// GET /data/lessons/:id/exercises - Get exercises for a lesson - Using /data instead of /direct to bypass proxy
router.get('/:id/exercises', async (req, res) => {
  try {
    const { id } = req.params;
    console.log(`[lessonsApi] Fetching exercises for lesson ${id} via direct query`);
    
    const connection = await getDirectConnection();
    
    const [rows] = await connection.execute(
      'SELECT id, lessonId, question, correctAnswer, difficulty, solutionVideoId, orderIndex, options, imageUrl FROM exercises WHERE lessonId = ? ORDER BY orderIndex',
      [parseInt(id)]
    );
    
    await connection.end();
    
    console.log(`[lessonsApi] Successfully retrieved ${(rows as any[]).length} exercises for lesson ${id}`);
    res.json(rows);
  } catch (error) {
    console.error('[lessonsApi] Error:', error);
    res.status(500).json({ 
      error: 'Failed to fetch exercises',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

export default router;
