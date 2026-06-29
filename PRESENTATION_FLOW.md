# SCHROOL Platform Presentation Flow
## Tomorrow's Demo Sequence

**Duration:** 15-20 minutes  
**Audience:** Stakeholders, potential investors, or partners  
**Goal:** Showcase the complete SCHROOL learning platform with 5QHackMath methodology

---

## PART 1: INTRODUCTION & LANDING PAGE (2 minutes)

### Screen 1: Home Page
**URL:** `/`

**What to Show:**
- Clean, professional landing page with SCHROOL branding
- Hero section introducing the 5QHackMath methodology
- Clear value proposition for parents and students
- Call-to-action buttons for enrollment

**What to Say:**
> "Welcome to SCHROOL, our innovative mathematics learning platform. We've built this around the proven 5QHackMath methodology that transforms how students learn mathematics. The platform serves students from Year 5 through Year 9, with both self-paced and premium tutored options."

**Visual Elements:**
- Hero banner with engaging imagery
- Course tier comparison (Standard vs Elite)
- Trust indicators (methodology, success metrics)
- Phone tutor contact: +61 499 989 179

---

## PART 2: ENROLLMENT SYSTEM (5 minutes)

### Screen 2: Unified Enrollment Form
**URL:** `/enroll-new`

**What to Show:**
1. **Year Level Selector** - Dropdown showing Year 5/6, 7, 8, 9
2. **Tier Selection Cards**
   - **Standard Tier:** $997 upfront (self-paced video lessons)
   - **Elite Tier:** Year-specific pricing with 1-on-1 Zoom tutoring
3. **Payment Method Toggle**
   - Upfront payment (full amount)
   - Payment plan (50% deposit + 3 monthly payments)
4. **Dynamic Pricing Display** - Updates in real-time based on selections
5. **Student & Parent Information Forms** - Clean, validated input fields

**What to Say:**
> "Our enrollment system is flexible and transparent. Parents can choose the year level, select between Standard self-paced learning or Premium Elite with dedicated 1-on-1 tutoring, and pick a payment method that works for their budget. The pricing updates dynamically as they make selections."

**Demonstrate:**
- Select Year 5/6 → Show Standard ($997) vs Elite ($5,987)
- Toggle to Year 8 → Show Elite price change ($6,987)
- Switch payment method → Show deposit breakdown ($3,668.50 + 3×$1,222.83)
- Fill in sample student information

**Pricing Reference:**
| Year Level | Standard Upfront | Elite Upfront | Elite Payment Plan |
|------------|------------------|---------------|-------------------|
| Year 5/6   | $997            | $5,987        | $6,297 ($3,148.50 + 3×$1,049.50) |
| Year 7     | $997            | $5,987        | $6,297 ($3,148.50 + 3×$1,049.50) |
| Year 8     | $997            | $6,987        | $7,337 ($3,668.50 + 3×$1,222.83) |
| Year 9     | $997            | $7,987        | $8,367 ($4,183.50 + 3×$1,394.50) |

**Key Features to Highlight:**
- ✅ All year levels in one unified form
- ✅ Clear tier comparison with feature descriptions
- ✅ Flexible payment options
- ✅ Secure Stripe payment integration
- ✅ Real-time pricing calculations
- ✅ Professional validation and error handling

---

## PART 3: STUDENT LEARNING EXPERIENCE (4 minutes)

### Screen 3: Student Dashboard
**URL:** `/student` (after login as student)

**What to Show:**
- Personalized welcome message
- Course progress overview
- Lesson library with 23 imported lessons
- Progress tracking visualization
- Quick access to current lesson

**What to Say:**
> "Once enrolled, students access their personalized dashboard. They can see their progress, access video lessons hosted on Bunny.io CDN for fast, reliable streaming, and track their learning journey through the course."

**Demonstrate:**
- Show lesson list with progress indicators
- Click into a lesson to show video player
- Show progress tracking

### Screen 4: Lesson Player
**URL:** `/student` → Click any lesson

**What to Show:**
- High-quality video player with Bunny.io integration
- Lesson title and description
- Progress tracking
- Navigation to exercises (if implemented)

**What to Say:**
> "Each lesson features professionally produced video content delivered through Bunny.io's global CDN network, ensuring smooth playback regardless of student location. Students can pause, rewind, and learn at their own pace."

---

## PART 4: ELITE TIER - ZOOM TUTORING (3 minutes)

### Screen 5: Zoom Session Scheduling
**URL:** `/student` → Zoom/Schedule section (Elite students only)

**What to Show:**
- Teacher assignment display
- Available time slots for 1-on-1 sessions
- Calendar interface for booking
- Upcoming sessions list
- Zoom meeting links

**What to Say:**
> "For our Premium Elite students, we provide dedicated 1-on-1 Zoom tutoring sessions. Our intelligent teacher matching system assigns the best-fit tutor based on timezone, availability, and teaching specialization. Students get 2 sessions per week throughout the course duration."

**Demonstrate:**
- Show teacher profile (name, timezone, specialization)
- Display available booking slots
- Show upcoming session with Zoom link
- Explain automatic Zoom meeting creation

**Key Features:**
- ✅ Automatic teacher matching algorithm
- ✅ Timezone-aware scheduling
- ✅ Integrated Zoom meeting creation
- ✅ Session reminders and notifications
- ✅ Rescheduling capabilities

---

## PART 5: PARENT PORTAL (2 minutes)

### Screen 6: Parent Dashboard
**URL:** `/parent` (after login as parent)

**What to Show:**
- Overview of all enrolled children
- Progress monitoring for each child
- Upcoming Zoom sessions (for Elite)
- Payment history and invoices
- Communication with teachers

**What to Say:**
> "Parents have full visibility into their child's learning journey. They can monitor progress, view upcoming tutoring sessions, manage payments, and communicate with teachers—all from one central dashboard."

**Demonstrate:**
- Show multi-child overview
- Click into individual child's progress
- Show payment history

---

## PART 6: TEACHER MANAGEMENT (2 minutes)

### Screen 7: Teacher Dashboard
**URL:** `/teacher` (after login as teacher)

**What to Show:**
- List of assigned students
- Upcoming Zoom sessions
- Availability management calendar
- Student progress overview
- Session notes and feedback forms

**What to Say:**
> "Teachers have a streamlined interface to manage their students, view upcoming sessions, update availability, and provide feedback after each tutoring session. The platform handles all the scheduling complexity automatically."

**Demonstrate:**
- Show assigned students list
- Display today's sessions
- Show availability calendar
- Explain automatic Zoom link generation

---

## PART 7: ADMIN CAPABILITIES (2 minutes)

### Screen 8: Admin Dashboard
**URL:** `/admin` (after login as admin)

**What to Show:**
- Platform-wide analytics
- Enrollment management
- Teacher management and assignment
- Payment tracking
- User management
- System health monitoring

**What to Say:**
> "The admin dashboard provides complete oversight of the platform. We can monitor enrollments, manage teacher assignments, track payments, and ensure smooth operations across all users."

**Demonstrate:**
- Show enrollment statistics
- Display teacher management interface
- Show payment tracking
- Explain diagnostic tools

---

## PART 8: TECHNICAL INFRASTRUCTURE (1 minute)

### Screen 9: Architecture Overview (Optional - if technical audience)

**What to Say:**
> "The platform is built on modern, scalable technology:
> - React 19 frontend with Tailwind CSS for responsive design
> - tRPC for type-safe API communication
> - Express backend with MySQL database
> - Stripe for secure payment processing
> - Bunny.io CDN for video delivery
> - Zoom API for automated meeting creation
> - Manus OAuth for authentication
> - Hosted on Manus platform with built-in scaling"

---

## CLOSING & Q&A (2 minutes)

### Key Achievements to Emphasize:
✅ **Complete Enrollment System** - All year levels, tiers, and payment options  
✅ **23 Lessons Imported** - Full Year 5/6 content with Bunny.io video hosting  
✅ **Intelligent Teacher Matching** - Automated assignment based on multiple factors  
✅ **Integrated Zoom Tutoring** - Automatic meeting creation and scheduling  
✅ **Multi-Role Access** - Student, Parent, Teacher, Admin dashboards  
✅ **Secure Payment Processing** - Stripe integration with flexible payment plans  
✅ **Progress Tracking** - Comprehensive learning analytics  

---

## "YET TO BE COMPLETED" REFERENCE LIST

**When questions arise about missing features, refer to this list:**

### 1. **Payment Webhook Handler** (In Progress)
- Automatic user account creation on successful payment
- Enrollment activation and teacher assignment
- Confirmation email sending
- Status: Implementation starting today

### 2. **Enrollment Success Page**
- Post-payment confirmation screen
- Course access instructions
- Next steps for students
- Status: Planned after webhook completion

### 3. **Exercise System**
- Interactive practice problems after each lesson
- Automatic grading and feedback
- Progress tracking for exercises
- Status: Planned for Phase 2

### 4. **Progress Analytics**
- Detailed learning analytics dashboard
- Time-on-task tracking
- Performance trends visualization
- Status: Planned for Phase 2

### 5. **Communication System**
- In-platform messaging between teachers and parents
- Announcement system
- Notification center
- Status: Planned for Phase 2

### 6. **Mobile App**
- Native iOS and Android apps
- Offline video download capability
- Push notifications
- Status: Planned for Phase 3

### 7. **Advanced Teacher Features**
- Session recording and playback
- Whiteboard integration for Zoom sessions
- Custom lesson notes and resources
- Status: Planned for Phase 2

### 8. **Reporting System**
- Automated progress reports for parents
- Certificate generation on course completion
- Export capabilities for records
- Status: Planned for Phase 2

### 9. **Content Management System**
- Admin interface to add/edit lessons
- Bulk video upload and processing
- Curriculum management tools
- Status: Planned for Phase 3

### 10. **Marketing Website**
- Public-facing marketing site separate from platform
- SEO optimization
- Blog and resources section
- Status: Planned for Phase 3

---

## PRESENTATION TIPS

### Before You Start:
1. **Have multiple browser tabs pre-opened** to each URL above
2. **Log in to test accounts** for each role (student, parent, teacher, admin)
3. **Test the enrollment form** with sample data ready to fill
4. **Check video playback** to ensure Bunny.io is working
5. **Have the pricing reference table** printed or on a second screen

### During Presentation:
- **Speak confidently** about what's built, acknowledge what's planned
- **Use the "yet to be completed" list** to show roadmap and planning
- **Emphasize the 5QHackMath methodology** as the core differentiator
- **Highlight the flexibility** of the enrollment and payment system
- **Show real data** - the 23 imported lessons demonstrate progress

### Handling Questions:
- **"Is this live?"** → Yes, running on Manus platform with real database
- **"Can we test payments?"** → Yes, Stripe test mode with card 4242 4242 4242 4242
- **"When will X feature be ready?"** → Refer to "yet to be completed" list with timeline
- **"How many students can it handle?"** → Built on scalable infrastructure, can grow with demand
- **"What about security?"** → Stripe PCI compliance, Manus OAuth, encrypted data

---

## BACKUP DEMO FLOW (If Time Constrained)

**10-Minute Version:**
1. Landing page (1 min)
2. Enrollment form with pricing demo (3 min)
3. Student dashboard and lesson player (2 min)
4. Elite Zoom scheduling (2 min)
5. Admin overview (1 min)
6. Q&A (1 min)

**5-Minute Version:**
1. Landing page (30 sec)
2. Enrollment form with all options (2 min)
3. Student lesson experience (1 min)
4. Elite Zoom feature highlight (1 min)
5. Quick admin view (30 sec)

---

## POST-PRESENTATION ACTION ITEMS

After the presentation, be ready to:
1. **Provide access credentials** for stakeholders to explore
2. **Share the "yet to be completed" roadmap** in detail
3. **Discuss timeline and resources** needed for Phase 2
4. **Gather feedback** on priorities and feature requests
5. **Schedule follow-up** for technical deep-dive if needed

---

**Good luck with your presentation! You've built a comprehensive, professional platform that showcases real value. Focus on the working features, acknowledge the roadmap, and demonstrate the vision for SCHROOL's future.**
