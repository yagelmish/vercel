import type { LocalizableText, LocalizedString } from '@/lib/i18n'
import { getMediaUrl } from '@/lib/media'

export type ContactIconKey = 'mail' | 'briefcase' | 'code' | 'pin'

export interface HighlightItem {
  label: LocalizedString
  value: LocalizableText
}

export interface ContactItem {
  id: string
  iconKey: ContactIconKey
  label: LocalizedString
  value: LocalizableText
  href?: string
  ltrValue?: boolean
}

export const siteContent = {
  meta: {
    title: {
      en: 'Yagel Mishalov | Portfolio',
      he: 'יגל מישלוב | תיק עבודות',
    },
    description: {
      en: 'Hardware & Software Engineering Portfolio',
      he: 'תיק עבודות בהנדסת חומרה ותוכנה',
    },
  },
  brand: {
    ownerName: {
      en: 'Yagel Mishalov',
      he: 'יגל מישלוב',
    },
    portfolioTitle: {
      en: 'Projects Portfolio',
      he: 'תיק פרויקטים',
    },
  },
  sidebar: {
    navAriaLabel: {
      en: 'Portfolio sections',
      he: 'אזורי תיק העבודות',
    },
    openMenuAriaLabel: {
      en: 'Open navigation menu',
      he: 'פתח תפריט ניווט',
    },
    closeMenuAriaLabel: {
      en: 'Close navigation menu',
      he: 'סגור תפריט ניווט',
    },
    controlPanel: {
      en: 'Control Panel',
      he: 'לוח בקרה',
    },
    nav: {
      overview: {
        en: 'Overview',
        he: 'סקירה כללית',
      },
      projects: {
        en: 'Projects',
        he: 'פרויקטים',
      },
      resume: {
        en: 'Resume / Contact',
        he: 'קורות חיים / יצירת קשר',
      },
    },
    categories: {
      hardware: {
        en: 'Hardware',
        he: 'חומרה',
      },
      software: {
        en: 'Software',
        he: 'תוכנה',
      },
      learning: {
        en: 'Learning',
        he: 'למידה',
      },
    } satisfies Record<'hardware' | 'software' | 'learning', LocalizedString>,
    noProjects: {
      en: 'No projects',
      he: 'אין פרויקטים',
    },
    availability: {
      en: 'Available for Opportunities',
      he: 'פתוח להזדמנויות חדשות',
    },
    languageSwitch: {
      switchToLabel: {
        en: 'עברית',
        he: 'English',
      },
      ariaLabel: {
        en: 'Switch site language to Hebrew',
        he: 'החלף את שפת האתר לאנגלית',
      },
    },
  },
  overview: {
    backgroundImage: getMediaUrl('/images/generl/mylab.png'),
    eyebrow: {
      en: 'OVERVIEW',
      he: 'סקירה כללית',
    },
    heading: {
      en: 'B.Sc. Electrical & Electronics Engineering Student',
      he: 'סטודנט לתואר ראשון (B.Sc.) בהנדסת חשמל ואלקטרוניקה',
    },
    bio: {
      en: 'I am a second-year Electrical and Electronics Engineering undergraduate student at Ariel University, focusing on hardware, embedded systems, and IoT. My hands-on experience includes custom PCB design (EasyEDA), microcontroller development (ESP32, Raspberry Pi), energy harvesting, and sensor integration. I am currently seeking a student engineering position (available 2–3 days a week) to contribute my practical skills.',
      he: 'אני סטודנט שנה ב׳ לתואר ראשון בהנדסת חשמל ואלקטרוניקה באוניברסיטת אריאל, המתמקד בחומרה, מערכות משובצות (Embedded) ו-IoT. הניסיון המעשי שלי כולל תכנון מעגלים מודפסים מותאמים אישית (EasyEDA), פיתוח על גבי מיקרו-בקרים (ESP32, Raspberry Pi), קצירת אנרגיה ושילוב חיישנים. בימים אלה אני מחפש משרת סטודנט בהנדסה (זמינות של 2–3 ימים בשבוע) כדי לתרום מכישוריי.',
    },
    location: {
      en: 'Israel',
      he: 'ישראל',
    },
    status: {
      en: 'Seeking a Student Position / Junior Role',
      he: 'מחפש משרת סטודנט / תפקיד ג\'וניור',
    },
    highlights: [
      {
        label: { en: 'Focus', he: 'תחום התמקדות' },
        value: {
          en: 'Hardware, Microcontrollers & PCB Design',
          he: 'חומרה, מיקרו-בקרים ותכנון מעגלים מודפסים',
        },
      },
      {
        label: { en: 'Skills', he: 'כישורים' },
        value: 'C · C++ · Python · EasyEDA · uC · Prototyping',
      },
      {
        label: { en: 'Hardware', he: 'חומרה' },
        value: {
          en: 'ESP32, IoT, Energy Harvesting & Sensors',
          he: 'ESP32, IoT, קצירת אנרגיה וחיישנים',
        },
      },
      {
        label: { en: 'University', he: 'אוניברסיטה' },
        value: {
          en: 'Ariel University',
          he: 'אוניברסיטת אריאל',
        },
      },
    ] satisfies HighlightItem[],
  },
  projectsGrid: {
    eyebrow: {
      en: 'Academic & Personal Projects',
      he: 'פרויקטים אקדמיים ואישיים',
    },
    heading: {
      en: 'Selected Projects',
      he: 'פרויקטים נבחרים',
    },
    intro: {
      en: "I'm Yagel — a second-year Electrical & Electronics Engineering student at Ariel University focusing on hardware, embedded systems, PCB design, and IoT, currently seeking a student position. Explore my hands-on projects below:",
      he: 'אני יגל — סטודנט שנה ב׳ להנדסת חשמל ואלקטרוניקה באוניברסיטת אריאל, המתמקד בחומרה, מערכות משובצות (Embedded), תכנון PCB ו-IoT ומחפש משרת סטודנט. מוזמנים להתרשם מהפרויקטים שבניתי:',
    },
  },
  projectDetail: {
    backToIndex: {
      en: 'Return_To_Index',
      he: 'חזרה לאינדקס',
    },
    viewSourceOnGithub: {
      en: 'View Source on GitHub',
      he: 'צפייה בקוד המקור ב-GitHub',
    },
    viewHardwareOnGithub: {
      en: 'Hardware & PCB Files',
      he: 'צפייה בקבצי החומרה וה-PCB',
    },
    videoUnavailable: {
      en: 'Video Unavailable',
      he: 'הסרטון אינו זמין',
    },
    defaultFeaturesTitle: {
      en: 'Key Features',
      he: 'מאפיינים מרכזיים',
    },
    codeSnippetSuffix: {
      en: 'snippet',
      he: 'קטע קוד',
    },
    statusLabel: {
      en: 'Status',
      he: 'סטטוס',
    },
  },
  resume: {
    eyebrow: {
      en: 'RESUME / CONTACT',
      he: 'קורות חיים / יצירת קשר',
    },
    heading: {
      en: 'Hardware, Embedded Systems & Software',
      he: 'חומרה, מערכות משובצות ותוכנה',
    },
    bio: {
      en: "I'm actively seeking a student or junior engineering position. Reach out and I'll respond promptly — I'd be glad to share code, schematics, and project write-ups.",
      he: 'אני מחפש באופן פעיל משרת סטודנט או תפקיד מהנדס ג\'וניור. מוזמנים ליצור קשר ואחזור אליכם בהקדם — אשמח לשתף קוד, סכמות חשמליות ותיעוד פרויקטים.',
    },
    contactItems: [
      {
        id: 'email',
        iconKey: 'mail',
        label: { en: 'Email', he: 'אימייל' },
        value: 'yagelmish@gmail.com',
        href: 'mailto:yagelmish@gmail.com',
        ltrValue: true,
      },
      {
        id: 'linkedin',
        iconKey: 'briefcase',
        label: { en: 'LinkedIn', he: 'LinkedIn' },
        value: '/in/yagelmish',
        href: 'https://www.linkedin.com/in/yagelmish',
        ltrValue: true,
      },
      {
        id: 'github',
        iconKey: 'code',
        label: { en: 'GitHub', he: 'GitHub' },
        value: '@yagelmish',
        href: 'https://github.com/yagelmish',
        ltrValue: true,
      },
      {
        id: 'location',
        iconKey: 'pin',
        label: { en: 'Location', he: 'מיקום' },
        value: { en: 'Israel', he: 'ישראל' },
      },
    ] satisfies ContactItem[],
    coreSkillsLabel: {
      en: 'CORE SKILLS',
      he: 'כישורי ליבה',
    },
    skills: [
      { en: 'PCB Design', he: 'תכנון מעגלים מודפסים' },
      'EasyEDA',
      { en: 'Microcontrollers', he: 'מיקרו-בקרים' },
      'ESP32',
      'Arduino',
      'Raspberry Pi',
      'C / C++',
      'Python',
      'IoT',
      { en: 'Energy Harvesting', he: 'קצירת אנרגיה' },
      { en: 'Sensor Integration', he: 'שילוב חיישנים' },
      { en: 'Prototyping', he: 'פרוטוטייפינג' },
    ] satisfies LocalizableText[],
    downloadResume: {
      en: 'Download Résumé (PDF)',
      he: 'הורדת קורות חיים (PDF)',
    },
    resumeUrl: '/resume.pdf' as LocalizableText,
    resumeFileName: 'Yagel_Mishalov_CV_and_Grade_Sheet.pdf' as LocalizableText,
  },
} as const
