/**
 * RGMCET Department of CSE - Complete Seed Data
 * Clears AIML data and seeds:
 * - 52 CSE Faculty Members (FAC001 - FAC052)
 * - 431 Year 3 CSE Students (seed_all_students.js)
 * - 377 Year 2 CSE Students (seed_year2_students.js)
 * - CSE III-I & II-II Subjects, Faculty-Subject Mappings, and Active Selection Rounds
 */

const { db } = require('../src/config/database');
const { seedYear3Students } = require('./seed_all_students');
const { seedYear2Students } = require('./seed_year2_students');
const { seedYear2Subjects } = require('./seed_year2_subjects');

const CSE_FACULTY = [
  { code: 'FAC001', name: 'Dr. B. Bhaskara Rao', designation: 'Professor & HOD', qualification: 'M.Tech, Ph.D', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/1.pdf' },
  { code: 'FAC002', name: 'Dr. K. Subba Reddy', designation: 'Professor', qualification: 'Ph.D', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/2.pdf' },
  { code: 'FAC003', name: 'Dr. N. Madhusudhana Reddy', designation: 'Professor', qualification: 'Ph.D', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/3.pdf' },
  { code: 'FAC004', name: 'Dr. R. Raja Kumar', designation: 'Professor', qualification: 'Ph.D', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/4.pdf' },
  { code: 'FAC005', name: 'Dr. G. Sunil Vijaya Kumar', designation: 'Professor', qualification: 'Ph.D', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/5.pdf' },
  { code: 'FAC006', name: 'Dr. N. Ramanjaneya Reddy', designation: 'Professor', qualification: 'Ph.D', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/6.pdf' },
  { code: 'FAC007', name: 'Dr. P. Prathap Nayudu', designation: 'Associate Professor', qualification: 'Ph.D', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/7.pdf' },
  { code: 'FAC008', name: 'Dr. K. Narsimhulu', designation: 'Associate Professor', qualification: 'Ph.D', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/8.pdf' },
  { code: 'FAC009', name: 'Dr. M. Sravan Kumar Reddy', designation: 'Associate Professor', qualification: 'Ph.D', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/9.pdf' },
  { code: 'FAC010', name: 'Dr. K. Nageswara Reddy', designation: 'Associate Professor', qualification: 'Ph.D', specialization: 'Software Engineering & OOAD', profile_image: 'assets/img/teacher/cse/Profiles/10.pdf' },
  { code: 'FAC011', name: 'Dr. P. Sreedevi', designation: 'Associate Professor', qualification: 'Ph.D', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/11.pdf' },
  { code: 'FAC012', name: 'Dr. M. Ayyavaraiah', designation: 'Associate Professor', qualification: 'Ph.D', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/12.pdf' },
  { code: 'FAC013', name: 'Dr. B. Rama Subbaiah', designation: 'Associate Professor', qualification: 'Ph.D', specialization: 'OOAD & Systems', profile_image: 'assets/img/teacher/cse/Profiles/13.pdf' },
  { code: 'FAC014', name: 'Dr. C. Ramakristanaiah', designation: 'Associate Professor', qualification: 'Ph.D', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/14.pdf' },
  { code: 'FAC015', name: 'Dr. S. Subbalakshmi', designation: 'Associate Professor', qualification: 'Ph.D', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/15.pdf' },
  { code: 'FAC016', name: 'Dr. P. Nagaraju', designation: 'Associate Professor', qualification: 'Ph.D', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/16.pdf' },
  { code: 'FAC017', name: 'Mr. P. Naveen Sundar Kumar', designation: 'Assistant Professor', qualification: 'M.Tech (Ph.D)', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/17.pdf' },
  { code: 'FAC018', name: 'Mr. G. Rajasekhar Reddy', designation: 'Assistant Professor', qualification: 'M.Tech (Ph.D)', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/18.pdf' },
  { code: 'FAC019', name: 'Mr. C. Hrishikesava Reddy', designation: 'Assistant Professor', qualification: 'M.Tech (Ph.D)', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/19.pdf' },
  { code: 'FAC020', name: 'Mr. K. Janardhan', designation: 'Assistant Professor', qualification: 'M.Tech (Ph.D)', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/20.pdf' },
  { code: 'FAC021', name: 'Ms. B. Swetha', designation: 'Assistant Professor', qualification: 'M.Tech (Ph.D)', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/21.pdf' },
  { code: 'FAC022', name: 'Mr. V. Ravi Kanth', designation: 'Assistant Professor', qualification: 'M.Tech', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/22.pdf' },
  { code: 'FAC023', name: 'Mr. K. R. Harinath', designation: 'Assistant Professor', qualification: 'M.Tech (Ph.D)', specialization: 'Object-Oriented Design & Architecture', profile_image: 'assets/img/teacher/cse/Profiles/23.pdf' },
  { code: 'FAC024', name: 'Ms. D. Sravanthi', designation: 'Assistant Professor', qualification: 'M.Tech', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/24.pdf' },
  { code: 'FAC025', name: 'Ms. Y. Durga Tejaswi', designation: 'Assistant Professor', qualification: 'M.Tech', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/25.pdf' },
  { code: 'FAC026', name: 'Mr. K. Viswanath', designation: 'Assistant Professor', qualification: 'M.Tech', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/26.pdf' },
  { code: 'FAC027', name: 'Ms. S. Tahseen Banu', designation: 'Assistant Professor', qualification: 'M.Tech (Ph.D)', specialization: 'Computer Networks & Security', profile_image: 'assets/img/teacher/cse/Profiles/27.pdf' },
  { code: 'FAC028', name: 'Ms. P. Sucharitha', designation: 'Assistant Professor', qualification: 'M.Tech', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/28.pdf' },
  { code: 'FAC029', name: 'Ms. S. Rubia Parveen', designation: 'Assistant Professor', qualification: 'M.Tech', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/29.pdf' },
  { code: 'FAC030', name: 'Mr. B.V. Chandra Sekhar', designation: 'Assistant Professor', qualification: 'M.Tech (Ph.D)', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/30.pdf' },
  { code: 'FAC031', name: 'Mr. A. Ramesh', designation: 'Assistant Professor', qualification: 'M.Tech', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/31.pdf' },
  { code: 'FAC032', name: 'Ms. K. Jayasri', designation: 'Assistant Professor', qualification: 'M.Tech', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/32.pdf' },
  { code: 'FAC033', name: 'Ms. K. Lakshmi Rupa', designation: 'Assistant Professor', qualification: 'M.Tech', specialization: 'Computer Networks & Systems', profile_image: 'assets/img/teacher/cse/Profiles/33.pdf' },
  { code: 'FAC034', name: 'Mr. R. Sreehari Reddy', designation: 'Assistant Professor', qualification: 'M.Tech', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/34.pdf' },
  { code: 'FAC035', name: 'Mr. V. Udaya Kumar', designation: 'Assistant Professor', qualification: 'M.Tech', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/35.pdf' },
  { code: 'FAC036', name: 'Ms. P. Bhargavi', designation: 'Assistant Professor', qualification: 'M.Tech', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/36.pdf' },
  { code: 'FAC037', name: 'Ms. V. Shobhitha', designation: 'Assistant Professor', qualification: 'M.Tech', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/37.pdf' },
  { code: 'FAC038', name: 'Mr. P. Lakshmi Narayana Reddy', designation: 'Assistant Professor', qualification: 'M.Tech', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/38.pdf' },
  { code: 'FAC039', name: 'Dr. O. Sampath', designation: 'Associate Professor', qualification: 'Ph.D', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/39.pdf' },
  { code: 'FAC040', name: 'Mr. B. Rameswara Reddy', designation: 'Assistant Professor', qualification: 'M.Tech', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/40.pdf' },
  { code: 'FAC041', name: 'Mr. L. Bhavani Shankar', designation: 'Assistant Professor', qualification: 'M.Tech', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/41.pdf' },
  { code: 'FAC042', name: 'Mr. M Ravi Kumar', designation: 'Assistant Professor', qualification: 'M.Tech', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/42.pdf' },
  { code: 'FAC043', name: 'Mr. S. Gousepeer', designation: 'Assistant Professor', qualification: 'M.Tech', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/43.pdf' },
  { code: 'FAC044', name: 'Ms. R. Sai Anjali', designation: 'Assistant Professor', qualification: 'M.Tech', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/44.pdf' },
  { code: 'FAC045', name: 'Ms. M. Shama Bhanu', designation: 'Assistant Professor', qualification: 'M.Tech', specialization: 'Computer Science & Engineering', profile_image: 'assets/img/teacher/cse/Profiles/45.pdf' }
];

function seedCSEData(databaseInstance) {
  const d = databaseInstance || db;
  const now = new Date().toISOString();
  const thirtyDaysLater = new Date(Date.now() + 30 * 86400000).toISOString();

  console.log('=== [SEED CSE DATA] Clearing AIML data and seeding CSE Department data ===');

  d.exec('PRAGMA foreign_keys = OFF;');
  d.exec('BEGIN IMMEDIATE;');

  try {
    // 1. Clear all previous student, faculty, subject, mapping, round, and selection data
    d.exec(`
      DELETE FROM email_logs;
      DELETE FROM open_elective_registrations;
      DELETE FROM open_elective_faculty_assignments;
      DELETE FROM open_elective_subjects;
      DELETE FROM open_electives;
      DELETE FROM selections;
      DELETE FROM faculty_subject_mappings;
      DELETE FROM selection_rounds;
      DELETE FROM subjects;
      DELETE FROM students;
      DELETE FROM faculty;
      DELETE FROM users WHERE role IN ('STUDENT', 'FACULTY');
    `);

    // 2. Seed 52 CSE Faculty members
    const insertFaculty = d.prepare(`
      INSERT INTO faculty (
        faculty_code, name, designation, qualification, specialization,
        email, phone, profile_image, description, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, NULL, ?, ?, 'ACTIVE', ?, ?)
    `);

    for (const f of CSE_FACULTY) {
      insertFaculty.run(
        f.code,
        f.name,
        f.designation,
        f.qualification,
        f.specialization,
        `${f.code.toLowerCase()}@rgmcet.edu.in`,
        f.profile_image,
        `${f.designation} in Department of CSE, RGMCET.`,
        now,
        now
      );
    }

    // 3. Seed III-I & III-II CSE Subjects & Rounds
    const insertSubject = d.prepare(`
      INSERT OR IGNORE INTO subjects (
        code, name, academic_year, semester, department, credits, status, created_at
      ) VALUES (?, ?, ?, ?, 'Computer Science & Engineering', ?, 'ACTIVE', ?)
    `);

    insertSubject.run('CS501', 'Computer Networks', 3, 5, 3, now);
    insertSubject.run('CS502', 'OOAD', 3, 5, 3, now);
    insertSubject.run('CS601', 'Machine Learning', 3, 6, 3, now);
    insertSubject.run('CS602', 'Compiler Design', 3, 6, 3, now);
    insertSubject.run('CS603', 'Cryptography & Network Security', 3, 6, 3, now);
    insertSubject.run('CS604', 'Cloud Computing', 3, 6, 3, now);

    // Map Year 3 Sem 6 subjects across Group 1 & Group 2
    const insertY3Map = d.prepare(`
      INSERT OR IGNORE INTO faculty_subject_mappings (
        faculty_id, subject_id, academic_year, semester, capacity, target_group, status, created_at
      ) VALUES (?, ?, 3, 6, ?, ?, 'ACTIVE', ?)
    `);

    const sem6Mappings = [
      { code: 'CS601', facCodes: ['FAC001', 'FAC002', 'FAC003'] },
      { code: 'CS602', facCodes: ['FAC004', 'FAC005', 'FAC006'] },
      { code: 'CS603', facCodes: ['FAC007', 'FAC008', 'FAC026'] },
      { code: 'CS604', facCodes: ['FAC010', 'FAC011', 'FAC012'] }
    ];

    for (const item of sem6Mappings) {
      const sub = d.prepare('SELECT id FROM subjects WHERE code = ?').get(item.code);
      if (!sub) continue;
      for (const fCode of item.facCodes) {
        const fac = d.prepare('SELECT id FROM faculty WHERE faculty_code = ?').get(fCode);
        if (!fac) continue;
        insertY3Map.run(fac.id, sub.id, 78, 'Group 1', now);
        insertY3Map.run(fac.id, sub.id, 78, 'Group 2', now);
      }
    }

    // Active Selection Rounds for Year 3 (Group 1 & Group 2)
    const insertRound = d.prepare(`
      INSERT INTO selection_rounds (name, academic_year, semester, target_group, start_time, end_time, status, created_at)
      VALUES (?, ?, ?, ?, ?, ?, 'ACTIVE', ?)
    `);
    insertRound.run('III-II CSE Faculty Selection - Group 1', 3, 6, 'Group 1', now, thirtyDaysLater, now);
    insertRound.run('III-II CSE Faculty Selection - Group 2', 3, 6, 'Group 2', now, thirtyDaysLater, now);

    d.exec('COMMIT');
  } catch (err) {
    d.exec('ROLLBACK');
    d.exec('PRAGMA foreign_keys = ON;');
    throw err;
  }

  d.exec('PRAGMA foreign_keys = ON;');

  // 4. Seed Year 3 (431) & Year 2 (377) CSE Students and Year 2 Subjects/Mappings/Rounds
  seedYear3Students(d);
  seedYear2Students(d);
  seedYear2Subjects(d);

  console.log('=== [SEED CSE DATA] Completed successfully: 52 CSE Faculty, 808 CSE Students (431 Year 3 + 377 Year 2). ===');
}

function syncCSEFaculty45(databaseInstance) {
  const d = databaseInstance || db;
  const now = new Date().toISOString();

  d.exec('PRAGMA foreign_keys = OFF;');
  d.exec('BEGIN IMMEDIATE;');
  try {
    const checkStmt = d.prepare('SELECT id FROM faculty WHERE UPPER(faculty_code) = ?');
    const insertStmt = d.prepare(`
      INSERT INTO faculty (
        faculty_code, name, designation, qualification, specialization,
        email, phone, profile_image, description, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, NULL, ?, ?, 'ACTIVE', ?, ?)
    `);
    const updateStmt = d.prepare(`
      UPDATE faculty
      SET name = ?, designation = ?, qualification = ?, specialization = ?,
          email = ?, profile_image = ?, description = ?, status = 'ACTIVE', updated_at = ?
      WHERE id = ?
    `);

    const keptCodes = [];
    for (const f of CSE_FACULTY) {
      const code = f.code.toUpperCase();
      keptCodes.push(code);
      const email = `${code.toLowerCase()}@rgmcet.edu.in`;
      const desc = `${f.designation} in Department of CSE, RGMCET.`;
      const existing = checkStmt.get(code);
      if (existing) {
        updateStmt.run(f.name, f.designation, f.qualification, f.specialization, email, f.profile_image, desc, now, existing.id);
      } else {
        insertStmt.run(code, f.name, f.designation, f.qualification, f.specialization, email, f.profile_image, desc, now, now);
      }
    }

    const placeholders = keptCodes.map(() => '?').join(',');
    const extraFaculty = d.prepare(`SELECT id, user_id FROM faculty WHERE UPPER(faculty_code) NOT IN (${placeholders})`).all(...keptCodes);
    if (extraFaculty.length > 0) {
      const extraIds = extraFaculty.map(x => x.id);
      const ph = extraIds.map(() => '?').join(',');
      d.prepare(`DELETE FROM selections WHERE faculty_id IN (${ph})`).run(...extraIds);
      d.prepare(`DELETE FROM faculty_subject_mappings WHERE faculty_id IN (${ph})`).run(...extraIds);
      d.prepare(`DELETE FROM open_elective_registrations WHERE faculty_id IN (${ph})`).run(...extraIds);
      d.prepare(`DELETE FROM open_elective_faculty_assignments WHERE faculty_id IN (${ph})`).run(...extraIds);
      d.prepare(`DELETE FROM faculty WHERE id IN (${ph})`).run(...extraIds);
      const userIds = extraFaculty.map(x => x.user_id).filter(Boolean);
      if (userIds.length > 0) {
        const uph = userIds.map(() => '?').join(',');
        d.prepare(`DELETE FROM users WHERE id IN (${uph}) AND role = 'FACULTY'`).run(...userIds);
      }
    }

    d.exec('COMMIT');
    console.log(`[SyncCSEFaculty45] Synced exactly ${CSE_FACULTY.length} CSE faculty members (FAC001 - FAC045).`);
  } catch (err) {
    d.exec('ROLLBACK');
    throw err;
  } finally {
    d.exec('PRAGMA foreign_keys = ON;');
  }
}

if (require.main === module) {
  seedCSEData(db);
}

module.exports = { seedCSEData, syncCSEFaculty45, CSE_FACULTY };
