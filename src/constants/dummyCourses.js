// Placeholder catalogue so the site looks full. Only API courses are clickable.
// Replace/trim freely before the client demo.
const d = (n, title, category, description, price, duration, level) => ({
    _id: `dummy-${n}`,
    title,
    category,
    description,
    price,
    duration,
    level,
    comingSoon: true,
  });
  
  export const DUMMY_COURSES = [
    d(1, 'MCA Full Course', 'MCA', 'Two-year MCA programme covering advanced programming, databases and software engineering.', 59900, '2 years', 'intermediate'),
    d(2, 'BBA Foundation', 'BBA', 'Management basics, accounting, marketing and business communication in one structured path.', 39900, '3 years', 'beginner'),
    d(3, 'MBA Core Semester Pack', 'MBA', 'Finance, operations and strategy modules built for working professionals.', 64900, '2 years', 'intermediate'),
    d(4, 'B.Tech Computer Science Pack', 'B.Tech', 'Core CS subjects: data structures, operating systems, networks and algorithms.', 54900, '4 years', 'intermediate'),
    d(5, 'Data Science with Python', 'Data Science', 'Python, statistics, pandas and machine learning with guided projects.', 24900, '6 months', 'intermediate'),
    d(6, 'Digital Marketing Essentials', 'Digital Marketing', 'SEO, paid ads, social media and analytics from the ground up.', 14900, '3 months', 'beginner'),
    d(7, 'Full Stack Web Development', 'Data Science', 'HTML, React, Node and MongoDB — build and deploy real applications.', 29900, '6 months', 'beginner'),
    d(8, 'BCA Semester Crash Course', 'BCA', 'Exam-focused revision videos for every BCA semester subject.', 9900, '8 weeks', 'beginner'),
    d(9, 'Business Analytics', 'MBA', 'Excel, SQL and dashboards for decision-making in business roles.', 19900, '4 months', 'beginner'),
    d(10, 'Cyber Security Basics', 'B.Tech', 'Networking, threats and defence fundamentals for first-time learners.', 17900, '4 months', 'beginner'),
  ];