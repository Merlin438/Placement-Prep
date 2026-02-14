export const studentData = {
    name: "Aditya Kumar",
    branch: "Computer Science",
    stats: {
        prepLevel: 65,
        screeningStatus: "Pending",
        weakAreas: ["Dynamic Programming", "Verbal Ability"],
        tasksCompleted: 12,
        consistencyScore: 88,
    },
    skillProgress: [
        { name: "Programming", value: 75, fullMark: 100 },
        { name: "Aptitude", value: 60, fullMark: 100 },
        { name: "Communication", value: 40, fullMark: 100 },
        { name: "Core CS", value: 55, fullMark: 100 },
    ],
    weeklyTrend: [
        { week: "W1", score: 30 },
        { week: "W2", score: 45 },
        { week: "W3", score: 40 },
        { week: "W4", score: 55 },
        { week: "W5", score: 65 },
    ],
    strongWeak: [
        { name: "Strong", value: 70 },
        { name: "Weak", value: 30 },
    ]
};

export const learningModules = [
    {
        id: 'programming',
        title: 'Programming Languages',
        description: 'Master C, Python, and Java from scratch.',
        icon: 'Code2',
        color: 'primary',
        topics: ['C Programming', 'Python Basics', 'Java Fundamentals', 'Syntax & Logic']
    },
    {
        id: 'aptitude',
        title: 'Aptitude & Logic',
        description: 'Quantitative, Logical & Verbal ability.',
        icon: 'Calculator',
        color: 'secondary',
        topics: ['Quantitative Aptitude', 'Logical Reasoning', 'Verbal Ability', 'Data Interpretation']
    },
    {
        id: 'dsa',
        title: 'DSA Basics',
        description: 'Arrays, Strings, Loops & Conditions.',
        icon: 'Binary',
        color: 'accent',
        topics: ['Arrays & Strings', 'Control Structures', 'Basic Algorithms', 'Problem Solving']
    },
    {
        id: 'communication',
        title: 'Communication Skills',
        description: 'Fluency, Self-Intro & Public Speaking.',
        icon: 'MessageSquare',
        color: 'success',
        topics: ['Self Introduction', 'Fluency Building', 'Public Speaking', 'Group Discussion']
    },
    {
        id: 'courses',
        title: 'Learning Paths',
        description: 'Structured beginner goals & roadmaps.',
        icon: 'BookOpen',
        color: 'warning',
        topics: ['Web Dev Basics', 'App Dev Basics', 'AI/ML Overview', 'Cybersecurity Intro']
    },
    {
        id: 'hr-prep',
        title: 'HR Preparation',
        description: 'Common interview questions & etiquette.',
        icon: 'Users',
        color: 'primary',
        topics: ['Common Questions', 'Behavioral Interview', 'Resume Building', 'Mock Interviews']
    },
];

export const screeningQuestions = [
    {
        id: 1,
        category: 'programming',
        question: "What is the output of `print(2 ** 3)` in Python?",
        options: ["6", "8", "9", "Error"],
        correct: 1
    },
    {
        id: 2,
        category: 'programming',
        question: "Which of these is NOT a valid variable name in C?",
        options: ["int_rate", "2ndValue", "value2", "_temp"],
        correct: 1
    },
    {
        id: 3,
        category: 'aptitude',
        question: "If 10% of x is 20, what is x?",
        options: ["100", "200", "50", "20"],
        correct: 1
    },
    {
        id: 4,
        category: 'aptitude',
        question: "Find the missing number: 2, 4, 8, 16, ...",
        options: ["20", "24", "30", "32"],
        correct: 3
    },
    {
        id: 5,
        category: 'dsa',
        question: "Which data structure is best for LIFO (Last In First Out)?",
        options: ["Queue", "Stack", "Array", "Tree"],
        correct: 1
    },
    {
        id: 6,
        category: 'dsa',
        question: "Worst case time complexity of accessing an index in an Array?",
        options: ["O(1)", "O(n)", "O(log n)", "O(n^2)"],
        correct: 0
    },
    {
        id: 7,
        category: 'communication',
        question: "Which is the best way to start a self-introduction?",
        options: ["My hobbies are...", "I am [Name] from [Place]...", "I want a job...", "I dislike..."],
        correct: 1
    }
];

export const analyzePerformance = (answers) => {
    let scores = { programming: 0, aptitude: 0, dsa: 0, communication: 0 };
    let total = { programming: 0, aptitude: 0, dsa: 0, communication: 0 };

    screeningQuestions.forEach((q, index) => {
        total[q.category]++;
        if (answers[index] === q.correct) {
            scores[q.category]++;
        }
    });

    const analysis = {
        strong: [],
        weak: [],
        average: []
    };

    Object.keys(scores).forEach(cat => {
        const percentage = (scores[cat] / total[cat]) * 100;
        if (percentage >= 80) analysis.strong.push(cat);
        else if (percentage < 50) analysis.weak.push(cat);
        else analysis.average.push(cat);
    });

    return {
        level: analysis.weak.length > 2 ? 'Beginner' : 'Intermediate',
        scores,
        analysis
    };
};

export const roadmaps = {
    beginner: [
        { week: 1, topic: "Introduction to Programming", status: "completed" },
        { week: 2, topic: "Basic Data Structures (Arrays, Strings)", status: "current" },
        { week: 3, topic: "Sorting & Searching Algorithms", status: "locked" },
        { week: 4, topic: "Basic Aptitude (Percentages, Ratios)", status: "locked" },
    ],
    intermediate: [
        { week: 1, topic: "Advanced Data Structures (Trees, Graphs)", status: "completed" },
        { week: 2, topic: "Dynamic Programming Basics", status: "current" },
        { week: 3, topic: "Operating Systems Core Concepts", status: "locked" },
        { week: 4, topic: "Mock Interview Practice", status: "locked" },
    ]
};
