# SCHROOL Math Course - Deployment Checklist

## Phase 1: Data Collection ✅ (In Progress)

- [x] Collected 22 complete lessons with exercise data
  - Adding Decimals
  - Addition and Subtraction of Fractions
  - Addition and Subtraction of Like Terms
  - Change Easy Fractions to Decimals
  - Combination of All Principles (BODMAS)
  - Directed Numbers
  - Division of Fractions
  - Equivalent Fractions
  - Factors and Multiples
  - HCF and LCM of Large Numbers
  - Highest Common Factor
  - Lowest Common Multiple
  - Multiplication by Two Digits
  - Multiplication of Directed Numbers
  - Multiplication of Fractions
  - Ordering Decimals
  - Percentages are Special Fractions
  - Prime and Composite Numbers
  - Square and Cube Roots
  - Subtraction of Decimals
  - The Factor Tree
  - The Number Line

- [ ] Collect remaining WhatisaFraction questions (10 pending)
  - [ ] Easy: Q3-Q10 (8 questions)
  - [ ] Medium: Q5-Q10 (6 questions)
  - [ ] Challenging: Q1-Q10 (10 questions)

## Phase 2: Lesson File Generation

- [ ] Create HTML lesson files for all 23 lessons
- [ ] Integrate KaTeX for LaTeX mathematical notation
- [ ] Add Bunny CDN video embeds
- [ ] Implement 3-level difficulty system (Easy/Medium/Challenging)
- [ ] Add 8/10 passing rule validation
- [ ] Implement progress tracking UI

## Phase 3: Platform Integration

- [ ] Create lessons table in database
- [ ] Create exercises table in database
- [ ] Create student progress tracking
- [ ] Implement lesson unlock logic (8/10 rule)
- [ ] Add lesson navigation UI to Student Dashboard
- [ ] Integrate video hosting with Bunny CDN

## Phase 4: Testing

- [ ] Test Easy level completion (8/10 passing)
- [ ] Test Medium level unlock after Easy pass
- [ ] Test Challenging level unlock after Medium pass
- [ ] Test lesson progression lock/unlock
- [ ] Test video playback (Bunny CDN)
- [ ] Test mobile responsiveness
- [ ] Test cross-browser compatibility
- [ ] Test with sample student accounts

## Phase 5: Deployment

- [ ] Create production checkpoint
- [ ] Deploy to live SCHROOL platform
- [ ] Verify all 23 lessons accessible
- [ ] Verify video hosting working
- [ ] Verify progression system working
- [ ] Monitor for errors/issues

## Phase 6: Launch

- [ ] Announce course launch
- [ ] Distribute to enrolled students
- [ ] Monitor student progress
- [ ] Collect feedback
- [ ] Iterate based on feedback

---

## Technical Specifications

### Questions Structure (30 per lesson)
- Easy: 10 questions
- Medium: 10 questions
- Challenging: 10 questions

### Passing Rule
- Must score 8/10 to unlock next difficulty level
- No instant feedback (submit entire level at once)
- Solution videos available during exercises (no penalties)

### Video Hosting
- Bunny CDN: iframe.mediadelivery.net
- Format: `<iframe src="https://iframe.mediadelivery.net/embed/360729/{VIDEO_ID}"></iframe>`

### Branding
- Primary Color: #2563EB
- Secondary Color: #3B82F6
- Gradient: linear-gradient(135deg, #2563EB 0%, #3B82F6 100%)
- Font: Segoe UI, Tahoma, Geneva, Verdana, sans-serif

### Mathematical Notation
- Format: LaTeX (KaTeX)
- Example: `\frac{numerator}{denominator}`
- CDN: https://cdn.jsdelivr.net/npm/katex@0.16.0/

---

## Timeline

- **Collection Phase**: 2 minutes (pending final 10 WhatisaFraction questions)
- **File Generation**: 30 minutes
- **Platform Integration**: 2 hours
- **Testing**: 1 hour
- **Deployment**: 30 minutes
- **Total**: ~4 hours from question collection

**Target Launch**: February 10, 2026

---

## Success Metrics

- ✅ All 23 lessons deployed and accessible
- ✅ All 660 questions functional
- ✅ 8/10 progression rule enforced
- ✅ Video playback working
- ✅ Mobile responsive
- ✅ No errors in console
- ✅ Student progress tracking accurate

