export interface Job {
    id: string;
    title: string;
    department: string;
    type: string;
    location: string;
    locationType: 'Remote' | 'Hybrid' | 'On-site';
    experience: string;
    salaryMin: number;
    salaryMax: number;
    postedDate: string; // Keeping for legacy, but will repurpose
    interviewDuration: string;
    description: string;
    requirements: string[];
    responsibilities: string[];
    benefits: string[];
}

export const jobs: Job[] = [
    {
        id: '1',
        title: 'Senior Backend Engineer',
        department: 'Engineering',
        type: 'Full-time',
        location: 'Remote',
        locationType: 'Remote',
        experience: '5+ years',
        salaryMin: 150000,
        salaryMax: 200000,
        postedDate: '1/15/2024',
        interviewDuration: '15 min',
        description: 'Lead the development of our core backend services and mentor junior engineers. You will be responsible for designing and implementing scalable solutions.',
        requirements: [
            '5+ years of experience in backend development',
            'Strong proficiency in Go, Rust, or Python',
            'Experience with distributed systems',
            'Understanding of microservices architecture',
            'Experience with cloud platforms (AWS, GCP, or Azure)'
        ],
        responsibilities: [
            'Design and implement backend services',
            'Lead technical architecture decisions',
            'Mentor junior team members',
            'Participate in code reviews',
            'Collaborate with product and design teams'
        ],
        benefits: [
            'Competitive salary ($150k - $200k)',
            'Remote-first environment',
            'Latest tech equipment',
            'Wellness benefits',
            'Stock options'
        ]
    },
    {
        id: '2',
        title: 'Backend Engineer',
        department: 'Engineering',
        type: 'Full-time',
        location: 'Remote',
        locationType: 'Remote',
        experience: '3+ years',
        salaryMin: 120000,
        salaryMax: 160000,
        postedDate: '1/18/2024',
        interviewDuration: '10 min',
        description: 'Build and maintain our backend infrastructure. Work on challenging problems at scale with a talented team.',
        requirements: [
            '3+ years of experience in backend development',
            'Proficiency in at least one backend language',
            'Experience with SQL and NoSQL databases',
            'Understanding of RESTful APIs',
            'Familiarity with containerization (Docker, Kubernetes)'
        ],
        responsibilities: [
            'Develop and maintain backend services',
            'Write clean, testable code',
            'Troubleshoot and debug issues',
            'Participate in agile ceremonies',
            'Document technical specifications'
        ],
        benefits: [
            'Competitive salary ($120k - $160k)',
            'Remote-first environment',
            'Latest tech equipment',
            'Wellness benefits',
            'Stock options'
        ]
    },
    {
        id: '3',
        title: 'Principal Backend Architect',
        department: 'Engineering',
        type: 'Full-time',
        location: 'San Francisco',
        locationType: 'Hybrid',
        experience: '8+ years',
        salaryMin: 200000,
        salaryMax: 280000,
        postedDate: '1/10/2024',
        interviewDuration: '20 min',
        description: 'Define the technical vision for our backend infrastructure. Drive architectural decisions that will scale with our growth.',
        requirements: [
            '8+ years of experience in backend development',
            'Proven track record of designing large-scale systems',
            'Deep expertise in distributed systems',
            'Experience leading technical teams',
            'Strong communication skills'
        ],
        responsibilities: [
            'Define backend architecture strategy',
            'Lead cross-team technical initiatives',
            'Evaluate and adopt new technologies',
            'Establish engineering best practices',
            'Report to VP of Engineering'
        ],
        benefits: [
            'Competitive salary ($200k - $280k)',
            'Hybrid work (San Francisco)',
            'Latest tech equipment',
            'Comprehensive health benefits',
            'Significant equity package'
        ]
    },
    {
        id: '4',
        title: 'Backend Engineer (DevOps Focus)',
        department: 'Platform',
        type: 'Full-time',
        location: 'Remote',
        locationType: 'Remote',
        experience: '4+ years',
        salaryMin: 130000,
        salaryMax: 170000,
        postedDate: '1/20/2024',
        interviewDuration: '15 min',
        description: 'Bridge the gap between development and operations. Build and maintain the infrastructure that powers our platform.',
        requirements: [
            '4+ years of experience in backend/DevOps',
            'Strong knowledge of infrastructure as code (Terraform, Pulumi)',
            'Experience with Kubernetes and container orchestration',
            'Proficiency in scripting (Python, Bash)',
            'Understanding of monitoring and observability'
        ],
        responsibilities: [
            'Design and implement CI/CD pipelines',
            'Manage and optimize cloud infrastructure',
            'Implement monitoring and alerting systems',
            'Automate operational tasks and deployments',
            'Ensure system reliability and security'
        ],
        benefits: [
            'Competitive salary ($130k - $170k)',
            'Remote-first environment',
            'Latest tech equipment',
            'Wellness benefits',
            'Stock options'
        ]
    },
    {
        id: '5',
        title: 'Junior Backend Developer',
        department: 'Engineering',
        type: 'Full-time',
        location: 'Remote',
        locationType: 'Remote',
        experience: '0-2 years',
        salaryMin: 80000,
        salaryMax: 110000,
        postedDate: '1/22/2024',
        interviewDuration: '10 min',
        description: 'Start your backend engineering career with us. Learn from experienced engineers while contributing to real projects.',
        requirements: [
            'Computer Science degree or equivalent experience',
            'Basic understanding of backend development',
            'Familiarity with at least one programming language',
            'Eagerness to learn and grow',
            'Strong problem-solving skills'
        ],
        responsibilities: [
            'Develop features under senior guidance',
            'Write unit and integration tests',
            'Participate in code reviews',
            'Learn and apply best practices',
            'Contribute to documentation'
        ],
        benefits: [
            'Competitive salary ($80k - $110k)',
            'Remote-first environment',
            'Latest tech equipment',
            'Mentorship program',
            'Learning and development budget'
        ]
    }
];
