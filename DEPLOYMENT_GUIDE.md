# SCHROOL Math Course - Complete Deployment Guide

## Overview

The SCHROOL platform is a comprehensive online mathematics learning system for Year 5-6 students featuring 23 complete lessons with 30 questions each (660 total questions). The system implements a progressive difficulty model with an 8/10 passing rule to unlock advanced levels.

## System Architecture

### Core Components

**Frontend Exercise System**
- Responsive HTML/JavaScript interface
- KaTeX mathematical notation rendering
- Three difficulty levels per lesson (Easy, Medium, Challenging)
- Progress tracking with visual feedback
- Mobile-optimized design

**Video Integration**
- Bunny CDN hosting (iframe.mediadelivery.net)
- Intro videos for each lesson
- Solution videos available during exercises (no penalties)
- Responsive video player

**Progression System**
- Sequential lesson unlocking
- 8/10 passing rule per difficulty level
- All 3 levels must pass before next lesson unlocks
- No instant feedback (submit entire level at once)
- Student progress tracking in database

### Lesson Structure

Each of the 23 lessons contains:
- **Intro Video**: Bunny CDN hosted (15-20 minutes typical)
- **Easy Level**: 10 questions (foundational concepts)
- **Medium Level**: 10 questions (applied concepts)
- **Challenging Level**: 10 questions (advanced/synthesis)
- **Solution Videos**: Available during practice (no penalties)

### Passing Rule

Students must achieve **8/10 correct answers** on each difficulty level to unlock the next level. The progression flow is:

```
Lesson N: Easy (8/10) → Medium (8/10) → Challenging (8/10)
                ↓
        Lesson N+1 Unlocked
```

## Complete Lesson List (23 Lessons)

1. Adding Decimals
2. Addition and Subtraction of Fractions
3. Addition and Subtraction of Like Terms
4. Change Easy Fractions to Decimals
5. Combination of All Principles (BODMAS)
6. Directed Numbers
7. Division of Fractions
8. Equivalent Fractions
9. Factors and Multiples
10. HCF and LCM of Large Numbers
11. Highest Common Factor
12. Lowest Common Multiple
13. Multiplication by Two Digits
14. Multiplication of Directed Numbers
15. Multiplication of Fractions
16. Ordering Decimals
17. Percentages are Special Fractions
18. Prime and Composite Numbers
19. Square and Cube Roots
20. Subtraction of Decimals
21. The Factor Tree
22. The Number Line
23. What is a Fraction?

## Technical Implementation

### Database Schema

**Lessons Table**
- `id`: Unique lesson identifier
- `name`: Lesson title
- `description`: Brief description
- `videoId`: Bunny CDN video identifier
- `order`: Sequence in curriculum
- `createdAt`: Timestamp

**Exercises Table**
- `id`: Unique exercise identifier
- `lessonId`: Foreign key to lessons
- `difficulty`: 'easy' | 'medium' | 'challenging'
- `questionNumber`: 1-10 within difficulty
- `question`: Question text (supports LaTeX)
- `options`: JSON array of answer options
- `correctAnswer`: Index of correct option (0-4)
- `solutionVideoId`: Optional Bunny CDN video

**Student Progress Table**
- `id`: Unique record identifier
- `studentId`: Foreign key to users
- `lessonId`: Foreign key to lessons
- `difficulty`: Current difficulty level
- `score`: Last score achieved (0-10)
- `completed`: Boolean flag
- `completedAt`: Timestamp
- `attempts`: Number of attempts

### Mathematical Notation

All fractions and mathematical expressions use **LaTeX format** with KaTeX rendering:

```latex
\frac{numerator}{denominator}
```

Examples:
- `\frac{1}{2}` renders as ½
- `\frac{3}{4}` renders as ¾
- `\frac{2}{3} + \frac{1}{3}` renders as ⅔ + ⅓

### Branding & Styling

**Color Palette**
- Primary Blue: `#2563EB`
- Secondary Blue: `#3B82F6`
- Success Green: `#10B981`
- Gradient: `linear-gradient(135deg, #2563EB 0%, #3B82F6 100%)`

**Typography**
- Font Family: Segoe UI, Tahoma, Geneva, Verdana, sans-serif
- Heading Size: 2em (main), 1.5em (section), 1.1em (question)
- Body Size: 1em

**Responsive Breakpoints**
- Desktop: 900px max-width
- Tablet: 768px breakpoint
- Mobile: Full width with padding

## Deployment Checklist

### Pre-Deployment

- [ ] All 23 lessons have complete question data (30 questions each)
- [ ] All Bunny CDN video IDs verified and accessible
- [ ] Database schema created and migrated
- [ ] Student dashboard UI updated with lesson navigation
- [ ] Progress tracking system implemented
- [ ] 8/10 passing rule logic tested

### Deployment Steps

1. **Database Migration**
   ```bash
   pnpm db:push
   ```

2. **Create Lesson Records**
   - Insert all 23 lessons into database
   - Verify video IDs are correct
   - Set proper ordering

3. **Create Exercise Records**
   - Insert all 660 questions (30 per lesson)
   - Verify correct answers are marked
   - Ensure LaTeX formatting is preserved

4. **Update Student Dashboard**
   - Add lesson navigation UI
   - Implement progress display
   - Add unlock/lock indicators

5. **Test Progression System**
   - Create test student account
   - Complete Easy level (8/10)
   - Verify Medium level unlocks
   - Complete Medium level (8/10)
   - Verify Challenging level unlocks
   - Complete Challenging level (8/10)
   - Verify next lesson unlocks

6. **Verify Video Playback**
   - Test intro video on each lesson
   - Test solution videos during exercises
   - Verify responsive video player

7. **Test Mobile Responsiveness**
   - Test on iOS Safari
   - Test on Android Chrome
   - Verify touch interactions work

8. **Create Production Checkpoint**
   ```bash
   webdev_save_checkpoint "Math Course Deployment - All 23 Lessons Live"
   ```

9. **Deploy to Production**
   - Click Publish button in Management UI
   - Verify live URL is accessible
   - Test all features on production

### Post-Deployment

- [ ] Monitor error logs for issues
- [ ] Collect student feedback
- [ ] Track completion rates
- [ ] Identify struggling students
- [ ] Prepare support documentation

## Student Experience Flow

### First Time Student

1. **Dashboard View**: See all 23 lessons
   - Lesson 1 is unlocked (blue, clickable)
   - Lessons 2-23 are locked (gray, disabled)

2. **Start Lesson 1**
   - Watch intro video
   - Begin Easy level (10 questions)
   - Submit answers
   - See score (e.g., "7/10 - Try Again" or "8/10 - Passed!")

3. **Retry or Progress**
   - If score < 8/10: Retry Easy level
   - If score ≥ 8/10: Unlock Medium level

4. **Complete All Levels**
   - Pass Easy (8/10)
   - Pass Medium (8/10)
   - Pass Challenging (8/10)
   - Lesson 1 marked as "Complete"
   - Lesson 2 automatically unlocks

5. **Continue Progression**
   - Repeat for Lessons 2-23
   - Track cumulative progress
   - Earn badges for milestones

## Key Features

### No Penalties for Solution Videos
Students can watch solution videos during exercises without any penalties. This encourages learning and understanding rather than just memorization.

### Simple Interface
The system deliberately avoids complex features that could overwhelm students or parents. Focus is on clear, straightforward learning progression.

### Comprehensive Progress Tracking
- Student dashboard shows lesson status
- Parent dashboard shows child's progress
- Teacher dashboard shows class analytics
- Admin dashboard shows platform-wide metrics

### Flexible Retry System
Students can retry any difficulty level as many times as needed. There's no penalty for attempts, only for final submission scores.

## Support & Troubleshooting

### Common Issues

**Video Not Playing**
- Verify Bunny CDN video ID is correct
- Check video ID format: `iframe.mediadelivery.net/embed/360729/{VIDEO_ID}`
- Ensure video is published in Bunny CDN

**Questions Not Displaying**
- Verify LaTeX syntax in question text
- Check that options array has 5 elements
- Ensure correct answer index is 0-4

**Progression Not Working**
- Verify 8/10 passing rule logic in code
- Check student progress records in database
- Ensure lesson order is correct

**Mobile Display Issues**
- Test on actual devices (not just browser emulation)
- Verify CSS media queries are working
- Check that touch interactions are responsive

## Timeline

- **Data Collection**: Complete (22 lessons + WhatisaFraction)
- **File Generation**: 30 minutes
- **Platform Integration**: 2 hours
- **Testing**: 1 hour
- **Deployment**: 30 minutes
- **Total**: ~4 hours

**Target Launch Date**: February 10, 2026

## Success Metrics

After deployment, measure success by:

- ✅ All 23 lessons accessible to enrolled students
- ✅ 100% of videos playing without errors
- ✅ 8/10 progression rule enforced correctly
- ✅ Student progress tracking accurate
- ✅ Mobile responsiveness working
- ✅ Zero console errors
- ✅ Average completion time < 45 minutes per lesson
- ✅ Student satisfaction > 4/5 stars

## Contact & Support

For deployment questions or issues, contact the SCHROOL development team.

---

**Document Version**: 1.0  
**Last Updated**: January 28, 2026  
**Status**: Ready for Deployment

