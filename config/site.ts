export const navItems = [
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
];
import { Home, LayoutDashboard, FolderKanban } from 'lucide-react';
import { FaFacebook, FaGithub, FaTelegramPlane } from 'react-icons/fa';
import { SiDocker, SiExpress, SiGit, SiLaravel, SiMongodb, SiMysql, SiNextdotjs, SiNodedotjs, SiPostgresql, SiPrisma, SiReact, SiTailwindcss, SiTypescript } from 'react-icons/si';

export const adminNav = [
    {
        label: 'Home',
        href: '/',
        icon: Home,
    },
    {
        label: 'Dashboard',
        href: '/admin',
        icon: LayoutDashboard,
    },
    {
        label: 'Projects',
        href: '/admin/projects',
        icon: FolderKanban,
    },
];

export const techCategories = [
    {
        title: 'Frontend & UI',
        description: 'Building responsive, modern, and interactive interfaces.',
        skills: [
            { name: 'React', icon: SiReact, color: 'text-sky-400' },
            { name: 'Next.js', icon: SiNextdotjs, color: 'text-foreground' },
            { name: 'TypeScript', icon: SiTypescript, color: 'text-blue-500' },
            { name: 'Tailwind CSS', icon: SiTailwindcss, color: 'text-cyan-400' },
        ],
    },
    {
        title: 'Backend & APIs',
        description: 'Designing scalable server architectures and dynamic routers.',
        skills: [
            { name: 'Node.js', icon: SiNodedotjs, color: 'text-green-500' },
            { name: 'Express.js', icon: SiExpress, color: 'text-foreground' },
            { name: 'Laravel', icon: SiLaravel, color: 'text-indigo-400' },
        ],
    },
    {
        title: 'Databases & ORM',
        description: 'Structured queries, schema design, and stored triggers.',
        skills: [
            { name: 'MongoDB', icon: SiMongodb, color: 'text-emerald-500' },
            { name: 'MySQL', icon: SiMysql, color: 'text-blue-400' },
            { name: 'PosgreSQL', icon: SiPostgresql, color: 'text-blue-400' },
            { name: 'Prisma', icon: SiPrisma, color: 'text-teal-400' },
        ],
    },
    {
        title: 'Mobile & Tools',
        description: 'Cross-platform mobile interfaces and version control.',
        skills: [
            { name: 'React Native', icon: SiReact, color: 'text-sky-400' },
            { name: 'Docker', icon: SiDocker, color: 'text-purple-500' },
            { name: 'Git & GitHub', icon: SiGit, color: 'text-orange-500' },
        ],
    },
];


export const experiences = [
    {
        type: 'education',
        role: 'Computer Science',
        institution: 'National Polytechnic Institute of Cambodia (NPIC)',
        location: 'Phnom Penh, Cambodia',
        period: '2023 - Present',
        current: true,
        description:
            'Currently pursuing a degree in Computer Science, focusing on software engineering, modern web and mobile application development, database management, and system architecture.',
        highlights: [
            'Full-Stack Web Development',
            'Database Design & Normalization',
            'Mobile App Development',
            'MERN Stack',
        ],
    },
    {
        type: 'experience',
        role: 'Full-Stack Web Developer',
        company: 'Personal Projects',
        location: 'Phnom Penh, Cambodia',
        period: '2024 - Present',
        current: true,
        description:
            'Designing and developing full-stack web applications through personal projects, focusing on modern web technologies, authentication, database management, and responsive user interfaces.',
        highlights: [
            'Next.js & TypeScript',
            'Authentication & Authorization',
            'Prisma ORM & MySQL',
            'REST API Development',
            'Responsive UI Development',
            'Git & GitHub',
        ],
    },
];


export const socials = [
    { label: 'Telegram', href: 'https://t.me/TroeunRatana', icon: FaTelegramPlane },
    { label: 'GitHub', href: 'https://github.com/Ratanatroeun003', icon: FaGithub },
    { label: 'Facebook', href: 'https://www.facebook.com/share/1a6dEsfYvu/?mibextid=wwXIfr', icon: FaFacebook },
];
export const contacts = {
    email: 'troeunratana@gmail.com',
    phone: '78911513',
    location: 'Phnom Penh, Cambodia'

};
export const me = {
    profile: '/myPic.jpg',
    resume: '/resume.pdf',
}