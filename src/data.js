export const links = {
  email: 'breettaj13@gmail.com',
  linkedin: 'https://www.linkedin.com/in/breetta-j-192774327',
  github: 'https://github.com/Breetta03',
}
export const nav = [['home','Home'],['about','About'],['skills','Skills'],['projects','Projects'],['achievements','Achievements'],['experience','Experience'],['contact','Contact']]
export const education = [
  { degree:'Bachelor of Engineering (B.E.) — Computer Science and Engineering', school:'Ramco Institute of Technology, Rajapalayam', years:'2024 – 2028', score:'CGPA: 8.01/10' },
  { degree:'Higher Secondary Certificate (HSC) — State Board', school:'St. Joseph Higher Secondary School, Kovilpatti', years:'2022 – 2024', score:'Percentage: 88%' },
]
export const skills = [
  { t:'Programming Languages', i:'Code2', s:['Python','Java','C','SQL','JavaScript'] },
  { t:'Frontend Development', i:'Layout', s:['HTML','CSS','React.js','Angular'] },
  { t:'Backend Development', i:'Server', s:['Node.js','Express.js','Flask'] },
  { t:'Databases', i:'Database', s:['MySQL','MongoDB','PostgreSQL','SQLite','Firebase'] },
  { t:'Generative AI', i:'Sparkles', s:['Gemini API','Chatbot Development','LLM/API Integration'] },
  { t:'Software Testing', i:'Bug', s:['Manual Testing','Selenium WebDriver with Java','Eclipse IDE'] },
  { t:'Tools & Frameworks', i:'Wrench', s:['Git','GitHub','VS Code','Streamlit'] },
  { t:'Core Concepts', i:'Cpu', s:['Data Structures & Algorithms','Object-Oriented Programming','DBMS','Operating Systems','Computer Networks'] },
]
export const projects = [
  { id:'community', name:'Community Hub', sub:'Community Event and Volunteer Coordination Platform', when:'September 2026 – October 2026',
    desc:'Built a community event management platform using React, Node.js, Express.js, and MongoDB.',
    features:['Volunteer registration','Role-based access','QR-based attendance tracking','Certificate generation'],
    tech:['React.js','Node.js','Express.js','MongoDB'],
    view:'https://github.com/Breetta03/community-volunteer-platform', repo:'https://github.com/Breetta03/community-volunteer-platform' },
  { id:'studysure', name:'StudySure AI', sub:'AI-Powered Study Task Management & Validation System', when:'December 2025 – February 2026',
    desc:'Built an AI-powered study planner using React, Firebase, Google Gemini API, and n8n.',
    features:['AI chatbot validation','Task rescheduling','Streak tracking','Automated email reminders'],
    tech:['React.js','Firebase','Google Gemini API','n8n'],
    view:'https://sharp-oxygen-464306-p0.web.app/', repo:'https://github.com/Breetta03/studysure-ai' },
  { id:'examify', name:'Examify', sub:'AI-Powered Question Generation, Answer Evaluation & Student Performance Analysis Platform', when:'February 2025 – May 2025',
    desc:'Developed an AI-powered platform for teachers that automates question paper generation, student answer evaluation, ranking, personalized feedback, and student performance reporting.',
    features:['AI-powered question paper generation','Automated student answer evaluation','Automatic student ranking based on marks','Personalized feedback for individual students','Individual performance report generated separately for every student','One consolidated CSV file with the marks of all students'],
    note:'Evaluate 5 students: get 5 separate individual reports plus 1 consolidated CSV of all 5 students’ marks.',
    tech:['Python','Streamlit','Generative AI'],
    view:'https://ai-evaluator-7ehserqexbhxkmqdktrbe8.streamlit.app/', repo:'https://github.com/Breetta03/AI-Evaluator' },
]
export const achievements = [
  { i:'Trophy', t:'Finalist', e:'Google Solution Challenge 2026', d:'Built an AI-powered Task Manager.' },
  { i:'Medal', t:'1st Runner-Up', e:'Web Design Battle', d:'Designed and developed a responsive web solution.' },
  { i:'Award', t:'2nd Runner-Up', e:'Ragura Hackathon', d:'Built a Retrieval-Augmented Generation (RAG) project.' },
  { i:'Gift', t:'Internship Offer & Swags', e:'LearnLike Full Stack + AI Hackathon', d:'' },
]
export const experience = [
  { role:'AIML Intern', org:'DigisAIlor', loc:'Tuticorin', when:'June 2026',
    desc:'Built an AI-powered object detection and image similarity search system using Gemini and OpenCV.',
    pts:['Gemini-based image understanding','Image embeddings','PostgreSQL with pgvector','Cosine similarity-based image retrieval'], tech:['Gemini','OpenCV','PostgreSQL','pgvector'] },
  { role:'Web Development Intern', org:'Ramausys Technologies', loc:'Kovilpatti', when:'January 2025',
    desc:'Developed an Internship Application Portal using Python, Flask, SQLite, HTML, CSS, and JavaScript.',
    pts:['User authentication','Internship listings','Resume uploads','Application tracking'], tech:['Python','Flask','SQLite','HTML','CSS','JavaScript'] },
]
