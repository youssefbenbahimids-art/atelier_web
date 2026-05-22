-- Migration: Add category to workshops, remove level from registrations
ALTER TABLE workshops ADD COLUMN category VARCHAR(50) NOT NULL DEFAULT 'General';
ALTER TABLE registrations DROP COLUMN level;

-- Update workshop categories
UPDATE workshops SET category = 'Front-end' WHERE title IN ('HTML & CSS Fundamentals', 'JavaScript Essentials', 'Bootstrap 5 Framework', 'React.js Fundamentals', 'Vue.js 3 Framework', 'TypeScript Masterclass', 'Tailwind CSS Design');
UPDATE workshops SET category = 'Back-end' WHERE title IN ('PHP & MySQL', 'Node.js & Express', 'Python for Beginners');
UPDATE workshops SET category = 'DevOps & Tools' WHERE title IN ('Git & GitHub Workflow', 'Docker & Containers');
