// Hardcoded data for Path Finder prototype
// All data is static and for demonstration purposes only

const INTERESTS = [
    { id: 'technology', name: 'Technology', icon: '💻', description: 'Software, hardware, and digital innovation' },
    { id: 'design', name: 'Design', icon: '🎨', description: 'Visual design, UX/UI, and creative arts' },
    { id: 'business', name: 'Business', icon: '💼', description: 'Management, entrepreneurship, and finance' },
    { id: 'healthcare', name: 'Healthcare', icon: '🏥', description: 'Medicine, nursing, and health sciences' },
    { id: 'education', name: 'Education', icon: '📚', description: 'Teaching, training, and academic research' },
    { id: 'engineering', name: 'Engineering', icon: '⚙️', description: 'Mechanical, electrical, and civil engineering' },
    { id: 'science', name: 'Science', icon: '🔬', description: 'Research, analysis, and scientific discovery' },
    { id: 'arts', name: 'Arts & Media', icon: '🎭', description: 'Creative writing, media, and performing arts' }
];

const CAREERS = [
    {
        id: 'software-developer',
        name: 'Software Developer',
        description: 'Design and develop software applications and systems',
        detailedDescription: 'Software developers create applications and systems that run on computers, mobile devices, and other platforms. They write code, test software, and collaborate with teams to build solutions that meet user needs.',
        interests: ['technology', 'engineering'],
        skills: ['Programming', 'Problem Solving', 'Team Collaboration', 'Version Control', 'Testing'],
        salary: '$70,000 - $120,000',
        education: "Bachelor's in Computer Science or related field"
    },
    {
        id: 'ux-designer',
        name: 'UX/UI Designer',
        description: 'Create user-friendly and visually appealing digital interfaces',
        detailedDescription: 'UX/UI designers focus on creating intuitive and engaging user experiences for digital products. They research user needs, design interfaces, and test designs to ensure usability and satisfaction.',
        interests: ['design', 'technology'],
        skills: ['User Research', 'Wireframing', 'Prototyping', 'Visual Design', 'Usability Testing'],
        salary: '$60,000 - $100,000',
        education: "Bachelor's in Design, HCI, or related field"
    },
    {
        id: 'data-scientist',
        name: 'Data Scientist',
        description: 'Analyze complex data to extract insights and support decision-making',
        detailedDescription: 'Data scientists use statistical methods, machine learning, and programming to analyze large datasets and uncover patterns that help organizations make data-driven decisions.',
        interests: ['technology', 'science'],
        skills: ['Statistics', 'Machine Learning', 'Python/R', 'Data Visualization', 'SQL'],
        salary: '$80,000 - $130,000',
        education: "Master's in Data Science, Statistics, or related field"
    },
    {
        id: 'product-manager',
        name: 'Product Manager',
        description: 'Lead product development and strategy',
        detailedDescription: 'Product managers bridge the gap between business, technology, and design. They define product vision, prioritize features, and work with cross-functional teams to bring products to market.',
        interests: ['business', 'technology'],
        skills: ['Strategic Thinking', 'Communication', 'Project Management', 'Market Research', 'Analytics'],
        salary: '$75,000 - $140,000',
        education: "Bachelor's in Business, Engineering, or related field"
    },
    {
        id: 'nurse',
        name: 'Registered Nurse',
        description: 'Provide patient care and support in healthcare settings',
        detailedDescription: 'Registered nurses assess patient health, administer treatments, coordinate care plans, and educate patients and families about health conditions and wellness.',
        interests: ['healthcare'],
        skills: ['Patient Care', 'Medical Knowledge', 'Communication', 'Critical Thinking', 'Empathy'],
        salary: '$60,000 - $90,000',
        education: "Bachelor's in Nursing (BSN) or Associate's Degree in Nursing"
    },
    {
        id: 'teacher',
        name: 'Teacher',
        description: 'Educate and inspire students in academic settings',
        detailedDescription: 'Teachers plan lessons, deliver instruction, assess student progress, and create engaging learning environments. They play a crucial role in student development and academic success.',
        interests: ['education'],
        skills: ['Instructional Design', 'Classroom Management', 'Communication', 'Patience', 'Adaptability'],
        salary: '$40,000 - $70,000',
        education: "Bachelor's in Education or subject area with teaching certification"
    },
    {
        id: 'mechanical-engineer',
        name: 'Mechanical Engineer',
        description: 'Design and develop mechanical systems and devices',
        detailedDescription: 'Mechanical engineers design, analyze, and manufacture mechanical systems. They work on everything from engines and machines to robotics and renewable energy systems.',
        interests: ['engineering', 'technology'],
        skills: ['CAD Software', 'Problem Solving', 'Mathematics', 'Physics', 'Project Management'],
        salary: '$65,000 - $110,000',
        education: "Bachelor's in Mechanical Engineering"
    },
    {
        id: 'marketing-manager',
        name: 'Marketing Manager',
        description: 'Develop and execute marketing strategies',
        detailedDescription: 'Marketing managers create campaigns, analyze market trends, manage budgets, and coordinate marketing efforts across various channels to promote products and services.',
        interests: ['business', 'design'],
        skills: ['Digital Marketing', 'Analytics', 'Content Creation', 'Brand Management', 'Communication'],
        salary: '$55,000 - $100,000',
        education: "Bachelor's in Marketing, Business, or Communications"
    },
    {
        id: 'graphic-designer',
        name: 'Graphic Designer',
        description: 'Create visual concepts and designs for various media',
        detailedDescription: 'Graphic designers combine art and technology to communicate ideas through images, layouts, and typography. They work on branding, advertising, web design, and print materials.',
        interests: ['design', 'arts'],
        skills: ['Adobe Creative Suite', 'Typography', 'Color Theory', 'Layout Design', 'Creativity'],
        salary: '$45,000 - $75,000',
        education: "Bachelor's in Graphic Design or related field"
    },
    {
        id: 'research-scientist',
        name: 'Research Scientist',
        description: 'Conduct experiments and research to advance scientific knowledge',
        detailedDescription: 'Research scientists design experiments, collect and analyze data, publish findings, and contribute to scientific knowledge in fields like biology, chemistry, physics, or social sciences.',
        interests: ['science', 'education'],
        skills: ['Research Methods', 'Data Analysis', 'Scientific Writing', 'Critical Thinking', 'Lab Techniques'],
        salary: '$60,000 - $110,000',
        education: "Ph.D. in relevant scientific field"
    }
];

const SKILLS = [
    { id: 'programming', name: 'Programming', description: 'Writing code in various programming languages', icon: '💻' },
    { id: 'problem-solving', name: 'Problem Solving', description: 'Analyzing complex problems and finding solutions', icon: '🧩' },
    { id: 'communication', name: 'Communication', description: 'Effectively conveying ideas and information', icon: '💬' },
    { id: 'team-collaboration', name: 'Team Collaboration', description: 'Working effectively in team environments', icon: '👥' },
    { id: 'critical-thinking', name: 'Critical Thinking', description: 'Analyzing information objectively and making reasoned judgments', icon: '🤔' },
    { id: 'project-management', name: 'Project Management', description: 'Planning, organizing, and executing projects', icon: '📊' },
    { id: 'data-analysis', name: 'Data Analysis', description: 'Interpreting and extracting insights from data', icon: '📈' },
    { id: 'creativity', name: 'Creativity', description: 'Generating innovative ideas and solutions', icon: '✨' },
    { id: 'leadership', name: 'Leadership', description: 'Guiding and motivating teams toward goals', icon: '🎯' },
    { id: 'adaptability', name: 'Adaptability', description: 'Adjusting to new situations and challenges', icon: '🔄' }
];

const COURSES = [
    {
        id: 'intro-programming',
        title: 'Introduction to Programming',
        provider: 'Online Learning Platform',
        duration: '8 weeks',
        level: 'Beginner',
        description: 'Learn the fundamentals of programming with hands-on projects',
        careers: ['software-developer', 'data-scientist'],
        skills: ['programming', 'problem-solving']
    },
    {
        id: 'ux-fundamentals',
        title: 'UX Design Fundamentals',
        provider: 'Design School',
        duration: '10 weeks',
        level: 'Beginner',
        description: 'Master the principles of user experience design',
        careers: ['ux-designer', 'product-manager'],
        skills: ['creativity', 'communication']
    },
    {
        id: 'data-science-bootcamp',
        title: 'Data Science Bootcamp',
        provider: 'Tech Academy',
        duration: '12 weeks',
        level: 'Intermediate',
        description: 'Comprehensive training in data analysis and machine learning',
        careers: ['data-scientist', 'research-scientist'],
        skills: ['data-analysis', 'programming']
    },
    {
        id: 'business-strategy',
        title: 'Business Strategy & Management',
        provider: 'Business School',
        duration: '6 weeks',
        level: 'Intermediate',
        description: 'Learn strategic thinking and business management principles',
        careers: ['product-manager', 'marketing-manager'],
        skills: ['leadership', 'project-management']
    },
    {
        id: 'healthcare-basics',
        title: 'Healthcare Fundamentals',
        provider: 'Medical Institute',
        duration: '16 weeks',
        level: 'Beginner',
        description: 'Introduction to healthcare practices and patient care',
        careers: ['nurse'],
        skills: ['communication', 'critical-thinking']
    },
    {
        id: 'teaching-methods',
        title: 'Modern Teaching Methods',
        provider: 'Education Center',
        duration: '8 weeks',
        level: 'Beginner',
        description: 'Learn effective instructional design and classroom management',
        careers: ['teacher'],
        skills: ['communication', 'adaptability']
    },
    {
        id: 'cad-engineering',
        title: 'CAD & Engineering Design',
        provider: 'Engineering Institute',
        duration: '10 weeks',
        level: 'Intermediate',
        description: 'Master computer-aided design for engineering projects',
        careers: ['mechanical-engineer'],
        skills: ['problem-solving', 'creativity']
    },
    {
        id: 'digital-marketing',
        title: 'Digital Marketing Mastery',
        provider: 'Marketing Academy',
        duration: '8 weeks',
        level: 'Intermediate',
        description: 'Comprehensive guide to digital marketing strategies and tools',
        careers: ['marketing-manager', 'product-manager'],
        skills: ['communication', 'data-analysis']
    },
    {
        id: 'graphic-design',
        title: 'Graphic Design Essentials',
        provider: 'Art School',
        duration: '12 weeks',
        level: 'Beginner',
        description: 'Learn design principles, typography, and visual communication',
        careers: ['graphic-designer', 'ux-designer'],
        skills: ['creativity', 'communication']
    },
    {
        id: 'research-methods',
        title: 'Research Methods & Analysis',
        provider: 'University Extension',
        duration: '14 weeks',
        level: 'Advanced',
        description: 'Advanced techniques in scientific research and data analysis',
        careers: ['research-scientist', 'data-scientist'],
        skills: ['data-analysis', 'critical-thinking']
    }
];

// Interest to Career mapping (simplified for demonstration)
const INTEREST_TO_CAREERS = {
    'technology': ['software-developer', 'data-scientist', 'product-manager', 'mechanical-engineer'],
    'design': ['ux-designer', 'graphic-designer', 'marketing-manager'],
    'business': ['product-manager', 'marketing-manager'],
    'healthcare': ['nurse'],
    'education': ['teacher', 'research-scientist'],
    'engineering': ['mechanical-engineer', 'software-developer'],
    'science': ['data-scientist', 'research-scientist'],
    'arts': ['graphic-designer', 'ux-designer']
};

