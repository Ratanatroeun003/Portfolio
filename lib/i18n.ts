export type Locale = 'en' | 'km';

export const dictionaries = {
  en: {
    nav: {
      skills: 'Skills',
      projects: 'Projects',
      experience: 'Experience',
      contact: 'Contact',
    },
    hero: {
      available: 'Available for work',
      greetingPrefix: "Hello, I'm",
      name: 'Ratana',
      role: 'Full-Stack Web & Mobile Developer',
      bio: 'Focused on high performance, clean UI, scalable code, and modern web & mobile technologies.',
      viewProjects: 'View projects',
      resume: 'Resume',
    },
    projects: {
      eyebrow: 'My Portfolio',
      title: 'Selected Works',
      description:
        'A collection of projects where I turn ideas into functional, thoughtful, and meaningful digital experiences.',
      explore: 'Explore my latest work',
      singular: 'Project',
      plural: 'Projects',
      emptyTitle: 'Projects coming soon',
      emptyDescription:
        "I'm currently working on new projects. Check back soon to see what I've been building.",
      featured: 'Featured',
      liveDemo: 'Live Demo',
      source: 'Source',
    },
    skills: {
      eyebrow: 'Capabilities',
      title: 'Tech Stack & Tools',
      description:
        'The core technologies and frameworks I leverage to build robust web and mobile applications.',
      categories: {
        'Frontend & UI': {
          title: 'Frontend & UI',
          description: 'Building responsive, modern, and interactive interfaces.',
        },
        'Backend & APIs': {
          title: 'Backend & APIs',
          description:
            'Designing scalable server architectures and dynamic routers.',
        },
        'Databases & ORM': {
          title: 'Databases & ORM',
          description: 'Structured queries, schema design, and stored triggers.',
        },
        'Mobile & Tools': {
          title: 'Mobile & Tools',
          description:
            'Cross-platform mobile interfaces and version control.',
        },
      } as Record<string, { title: string; description: string }>,
    },
    experience: {
      eyebrow: 'My Journey',
      title: 'Education & Experience',
      description:
        'My academic background and hands-on experience building software through personal projects.',
      education: 'Education',
      personalExperience: 'Personal Experience',
      present: 'Present',
      keyHighlights: 'Key Highlights',
      items: [
        {
          role: 'Computer Science',
          organization: 'National Polytechnic Institute of Cambodia (NPIC)',
          location: 'Phnom Penh, Cambodia',
          period: '2023 - Present',
          description:
            'Currently pursuing a degree in Computer Science, focusing on software engineering, modern web and mobile application development, database management, and system architecture.',
        },
        {
          role: 'Full-Stack Web Developer',
          organization: 'Personal Projects',
          location: 'Phnom Penh, Cambodia',
          period: '2024 - Present',
          description:
            'Designing and developing full-stack web applications through personal projects, focusing on modern web technologies, authentication, database management, and responsive user interfaces.',
        },
      ],
    },
    cta: {
      badge: 'Open to Opportunities',
      titleLine1: 'Have a project in mind?',
      titleLine2: "Let's work together.",
      description:
        "I'm interested in building modern web applications, exploring new technologies, and collaborating on meaningful projects. Let's create something great together.",
      letsTalk: "Let's Talk",
      downloadResume: 'Download Resume',
      note: 'Always excited to connect and build something new.',
    },
    contact: {
      eyebrow: 'Get In Touch',
      title: "Let's Connect",
      description:
        'Have a project in mind, a question, or just want to say hi? Feel free to drop a message.',
      infoTitle: 'Contact Information & Socials',
      infoDescription:
        'I am always open to discussing new opportunities, full-stack applications, or collaboration ideas.',
      responseTime: 'Typically responds within 24 hours.',
      nameLabel: 'Your Name',
      namePlaceholder: 'Your Name',
      emailLabel: 'Your Email',
      emailPlaceholder: 'abc@gmail.com',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'Your Subject',
      messageLabel: 'Your Message',
      messagePlaceholder: 'Write your message...',
      send: 'Send Message',
      sending: 'Sending...',
      successToast: 'Message sent successfully. Thank you!',
      errorToast: 'Failed to send your message. Please try again.',
    },
    footer: {
      bio: 'Full-Stack Web & Mobile Developer focused on high performance, clean UI, scalable code, and modern technologies.',
      navigation: 'Navigation',
      featuredProjects: 'Featured Projects',
      techStack: 'Tech Stack',
      experienceJourney: 'Experience & Journey',
      contactMe: 'Contact Me',
      technologies: 'Technologies',
      connect: 'Connect',
      connectDescription:
        'Feel free to reach out via Telegram or check out my repositories on GitHub.',
      rights: 'All rights reserved. Built with Next.js & Tailwind CSS.',
    },
  },
  km: {
    nav: {
      skills: 'ជំនាញ',
      projects: 'គម្រោង',
      experience: 'បទពិសោធន៍',
      contact: 'ទំនាក់ទំនង',
    },
    hero: {
      available: 'បើកទទួលការងារថ្មី',
      greetingPrefix: 'សួស្តី! ខ្ញុំឈ្មោះ',
      name: 'រតនា',
      role: 'អ្នកអភិវឌ្ឍន៍ Web & Mobile Full-Stack',
      bio: 'ផ្តោតលើល្បឿនលឿន UI ស្អាត កូដដែលអាចពង្រីកបាន និងបច្ចេកវិទ្យាទំនើបសម្រាប់ Web និង Mobile។',
      viewProjects: 'មើលគម្រោង',
      resume: 'ប្រវត្តិរូប (CV)',
    },
    projects: {
      eyebrow: 'ស្នាដៃរបស់ខ្ញុំ',
      title: 'គម្រោងដែលបានជ្រើសរើស',
      description:
        'បណ្តុំគម្រោងដែលខ្ញុំបានប្រែក្លាយគំនិតទៅជាប្រព័ន្ធឌីជីថលជាក់ស្តែង មានប្រសិទ្ធភាព និងផ្តល់បទពិសោធន៍ល្អដល់អ្នកប្រើប្រាស់។',
      explore: 'ស្វែងយល់ពីស្នាដៃថ្មីៗរបស់ខ្ញុំ',
      singular: 'គម្រោង',
      plural: 'គម្រោង',
      emptyTitle: 'គម្រោងនឹងមកដល់ឆាប់ៗនេះ',
      emptyDescription:
        'ខ្ញុំកំពុងអភិវឌ្ឍគម្រោងថ្មីៗ។ សូមត្រឡប់មកពិនិត្យម្តងទៀតនៅពេលក្រោយ។',
      featured: 'ពិសេស',
      liveDemo: 'សាកល្បងផ្ទាល់',
      source: 'កូដគម្រោង',
    },
    skills: {
      eyebrow: 'សមត្ថភាព',
      title: 'បច្ចេកវិទ្យា និងឧបករណ៍',
      description:
        'បច្ចេកវិទ្យាស្នូល និង Framework ដែលខ្ញុំប្រើប្រាស់ដើម្បីបង្កើតកម្មវិធី Web និង Mobile ប្រកបដោយគុណភាព។',
      categories: {
        'Frontend & UI': {
          title: 'ផ្នែកខាងមុខ & UI',
          description: 'បង្កើតផ្ទាំងប្រើប្រាស់ទំនើប រស់រវើក និងត្រូវគ្នាគ្រប់អេក្រង់។',
        },
        'Backend & APIs': {
          title: 'ផ្នែកខាងក្រោយ & APIs',
          description: 'រចនាប្រព័ន្ធ Server និង API ដែលមានសុវត្ថិភាព និងអាចពង្រីកបាន។',
        },
        'Databases & ORM': {
          title: 'មូលដ្ឋានទិន្នន័យ & ORM',
          description: 'រៀបចំរចនាសម្ព័ន្ធទិន្នន័យ និង Query ប្រកបដោយប្រសិទ្ធភាព។',
        },
        'Mobile & Tools': {
          title: 'កម្មវិធីទូរស័ព្ទ & ឧបករណ៍',
          description: 'បង្កើតកម្មវិធីទូរស័ព្ទ Cross-platform និងគ្រប់គ្រងកូដ។',
        },
      } as Record<string, { title: string; description: string }>,
    },
    experience: {
      eyebrow: 'ដំណើរជីវិតការងារ',
      title: 'ការសិក្សា និងបទពិសោធន៍',
      description:
        'ប្រវត្តិសិក្សា និងបទពិសោធន៍ជាក់ស្តែងក្នុងការអភិវឌ្ឍកម្មវិធីតាមរយៈគម្រោងផ្ទាល់ខ្លួន។',
      education: 'ការសិក្សា',
      personalExperience: 'បទពិសោធន៍ផ្ទាល់ខ្លួន',
      present: 'បច្ចុប្បន្ន',
      keyHighlights: 'ចំណុចសំខាន់ៗ',
      items: [
        {
          role: 'វិទ្យាសាស្ត្រកុំព្យូទ័រ (Computer Science)',
          organization: 'វិទ្យាស្ថានជាតិពហុបច្ចេកទេសកម្ពុជា (NPIC)',
          location: 'ភ្នំពេញ, កម្ពុជា',
          period: '២០២៣ - បច្ចុប្បន្ន',
          description:
            'កំពុងសិក្សាជំនាញវិទ្យាសាស្ត្រកុំព្យូទ័រ ដោយផ្តោតលើវិស្វកម្មសូហ្វវែរ ការអភិវឌ្ឍកម្មវិធី Web និង Mobile ការគ្រប់គ្រងមូលដ្ឋានទិន្នន័យ និងស្ថាបត្យកម្មប្រព័ន្ធ។',
        },
        {
          role: 'អ្នកអភិវឌ្ឍន៍ Web Full-Stack',
          organization: 'គម្រោងផ្ទាល់ខ្លួន',
          location: 'ភ្នំពេញ, កម្ពុជា',
          period: '២០២៤ - បច្ចុប្បន្ន',
          description:
            'រចនា និងអភិវឌ្ឍកម្មវិធី Web Full-Stack តាមរយៈគម្រោងផ្ទាល់ខ្លួន ដោយផ្តោតលើបច្ចេកវិទ្យាទំនើប ប្រព័ន្ធសុវត្ថិភាព Auth ការគ្រប់គ្រងទិន្នន័យ និង UI ដែលឆ្លើយតបគ្រប់ទំហំអេក្រង់។',
        },
      ],
    },
    cta: {
      badge: 'បើកចំហសម្រាប់ឱកាសថ្មីៗ',
      titleLine1: 'មានគម្រោងក្នុងចិត្តមែនទេ?',
      titleLine2: 'តោះសហការគ្នា។',
      description:
        'ខ្ញុំចាប់អារម្មណ៍ក្នុងការបង្កើតកម្មវិធី Web ទំនើប ស្វែងយល់ពីបច្ចេកវិទ្យាថ្មីៗ និងសហការលើគម្រោងដែលមានអត្ថប្រយោជន៍។',
      letsTalk: 'ជជែកគ្នាឥឡូវ',
      downloadResume: 'ទាញយកប្រវត្តិរូប',
      note: 'រីករាយជានិច្ចក្នុងការភ្ជាប់ទំនាក់ទំនង និងបង្កើតអ្វីថ្មី។',
    },
    contact: {
      eyebrow: 'ទំនាក់ទំនង',
      title: 'ភ្ជាប់ទំនាក់ទំនង',
      description:
        'មានគម្រោង សំណួរ ឬគ្រាន់តែចង់សួរសុខទុក្ខ? សូមផ្ញើសារមកខ្ញុំតាមទម្រង់ខាងក្រោម។',
      infoTitle: 'ព័ត៌មានទំនាក់ទំនង និងបណ្តាញសង្គម',
      infoDescription:
        'ខ្ញុំតែងតែបើកចំហសម្រាប់ការពិភាក្សាអំពីឱកាសការងារថ្មីៗ គម្រោង Full-Stack ឬគំនិតសហការផ្សេងៗ។',
      responseTime: 'ជាទូទៅឆ្លើយតបវិញក្នុងរយៈពេល ២៤ ម៉ោង។',
      nameLabel: 'ឈ្មោះរបស់អ្នក',
      namePlaceholder: 'បញ្ចូលឈ្មោះរបស់អ្នក',
      emailLabel: 'អ៊ីមែលរបស់អ្នក',
      emailPlaceholder: 'abc@gmail.com',
      subjectLabel: 'ប្រធានបទ',
      subjectPlaceholder: 'ប្រធានបទនៃសារ',
      messageLabel: 'សាររបស់អ្នក',
      messagePlaceholder: 'សរសេរសាររបស់អ្នកនៅទីនេះ...',
      send: 'ផ្ញើសារ',
      sending: 'កំពុងផ្ញើ...',
      successToast: 'ផ្ញើសារបានជោគជ័យ! សូមអរគុណ។',
      errorToast: 'មិនអាចផ្ញើសារបានទេ។ សូមព្យាយាមម្តងទៀត។',
    },
    footer: {
      bio: 'អ្នកអភិវឌ្ឍន៍ Web & Mobile Full-Stack ដែលផ្តោតលើល្បឿនលឿន UI ស្អាត កូដមានគុណភាព និងបច្ចេកវិទ្យាទំនើប។',
      navigation: 'ម៉ឺនុយ',
      featuredProjects: 'គម្រោងពិសេស',
      techStack: 'បច្ចេកវិទ្យា',
      experienceJourney: 'បទពិសោធន៍ និងការសិក្សា',
      contactMe: 'ទំនាក់ទំនង',
      technologies: 'បច្ចេកវិទ្យាប្រើប្រាស់',
      connect: 'ភ្ជាប់ទំនាក់ទំនង',
      connectDescription:
        'សូមទាក់ទងមកខ្ញុំតាម Telegram ឬចូលមើលកូដរបស់ខ្ញុំនៅលើ GitHub។',
      rights: 'រក្សាសិទ្ធិគ្រប់យ៉ាង។ បង្កើតដោយ Next.js & Tailwind CSS។',
    },
  },
} as const;

export type Dictionary = (typeof dictionaries)[Locale];
