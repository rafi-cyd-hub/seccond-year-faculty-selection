/**
 * Auto-Seeder for Faculty Selection Portal (RGMCET CSE Department)
 * Guarantees that the deployment contains:
 * - 52 Authorized Faculty Members for CSE (FAC001 - FAC052)
 * - 808 CSE Students (431 Year 3 + 377 Year 2)
 * - CSE Subjects, Faculty-Subject Mappings, and Active Selection Rounds
 */

const bcrypt = require('bcryptjs');
const { seedCSEData, syncCSEFaculty45 } = require('../../scripts/seed_cse_data');
const { seedYear2Students } = require('../../scripts/seed_year2_students');

function runAutoSeed(databaseInstance) {
  const db = databaseInstance || require('./database').db;
  try {
    const now = new Date().toISOString();

    // 1. Check Administrator
    const adminUser = db.prepare("SELECT id, username FROM users WHERE role = 'ADMIN'").get();
    const adminHash = bcrypt.hashSync('jaisravansir', 8);
    if (!adminUser) {
      db.prepare("INSERT INTO users (username, password_hash, role, created_at) VALUES ('cse@rgmcet.edu.in', ?, 'ADMIN', ?)").run(adminHash, now);
      console.log('[AutoSeed] Administrator created: cse@rgmcet.edu.in');
    } else {
      db.prepare("UPDATE users SET username = 'cse@rgmcet.edu.in', password_hash = ? WHERE id = ?").run(adminHash, adminUser.id);
      console.log('[AutoSeed] Administrator credentials verified: cse@rgmcet.edu.in');
    }

    // 2. Check if CSE data is seeded (and ensure no leftover AIML data)
    const hasAimlFaculty = db.prepare("SELECT id FROM faculty WHERE faculty_code LIKE 'FAC_AIML_%' LIMIT 1").get();
    const facCount = db.prepare("SELECT count(*) as count FROM faculty").get().count;
    const stuCount = db.prepare("SELECT count(*) as count FROM students").get().count;

    if (hasAimlFaculty || facCount < 45 || stuCount < 808) {
      console.log(`[AutoSeed] Seeding CSE Department data (Current - Faculty: ${facCount}, Students: ${stuCount})...`);
      seedCSEData(db);
    } else {
      // Sync official 45 CSE faculty list if count/names differ (without touching students/subjects/rounds)
      const hasFac45 = db.prepare("SELECT id FROM faculty WHERE faculty_code = 'FAC045' AND name = 'Ms. M. Shama Bhanu'").get();
      if (facCount !== 45 || !hasFac45) {
        syncCSEFaculty45(db);
      }
      // Ensure updated 422 Year 2 students (with DOB passwords & Group A/B) are synced on persistent volumes
      const hasUpdatedY2 = db.prepare("SELECT id FROM students WHERE reg_no = '24091A05JT' AND academic_year = 2").get();
      if (!hasUpdatedY2) {
        console.log('[AutoSeed] Syncing updated 422 Year 2 CSE students (DOB passwords & Group A/B)...');
        seedYear2Students(db);
      }
      const updatedFacCount = db.prepare("SELECT count(*) as count FROM faculty").get().count;
      console.log(`[AutoSeed] CSE Department data verified: ${updatedFacCount} faculty, ${stuCount} students.`);
    }

    console.log('[AutoSeed] CSE Portal Ready.');
  } catch (error) {
    console.error('[AutoSeed] Error during seeding:', error);
  }
}

module.exports = { runAutoSeed };
