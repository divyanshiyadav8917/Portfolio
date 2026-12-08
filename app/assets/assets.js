import user_image from './user-image.png';
import code_icon from './code-icon.png';
import code_icon_dark from './code-icon-dark.png';
import edu_icon from './edu-icon.png';
import edu_icon_dark from './edu-icon-dark.png';
import project_icon from './project-icon.png';
import project_icon_dark from './project-icon-dark.png';
import vscode from './vscode.png';
import firebase from './firebase.png';
import figma from './figma.png';
import git from './git.png';
import mongodb from './mongodb.png';
import right_arrow_white from './right-arrow-white.png';
import logo from './logo.png';
import logo_dark from './logo_dark.png';
import mail_icon from './mail_icon.png';
import mail_icon_dark from './mail_icon_dark.png';
import profile_img from './profile-img.png';
import download_icon from './download-icon.png';
import hand_icon from './hand-icon.png';
import header_bg_color from './header-bg-color.png';
import moon_icon from './moon_icon.png';
import sun_icon from './sun_icon.png';
import arrow_icon from './arrow-icon.png';
import arrow_icon_dark from './arrow-icon-dark.png';
import menu_black from './menu-black.png';
import menu_white from './menu-white.png';
import close_black from './close-black.png';
import close_white from './close-white.png';
import web_icon from './web-icon.png';
import mobile_icon from './mobile-icon.png';
import ui_icon from './ui-icon.png';
import graphics_icon from './graphics-icon.png';
import right_arrow from './right-arrow.png';
import send_icon from './send-icon.png';
import right_arrow_bold from './right-arrow-bold.png';
import right_arrow_bold_dark from './right-arrow-bold-dark.png';

export const assets = {
    user_image,
    code_icon,
    code_icon_dark,
    edu_icon,
    edu_icon_dark,
    project_icon,
    project_icon_dark,
    vscode,
    firebase,
    figma,
    git,
    mongodb,
    right_arrow_white,
    logo,
    logo_dark,
    mail_icon,
    mail_icon_dark,
    profile_img,
    download_icon,
    hand_icon,
    header_bg_color,
    moon_icon,
    sun_icon,
    arrow_icon,
    arrow_icon_dark,
    menu_black,
    menu_white,
    close_black,
    close_white,
    web_icon,
    mobile_icon,
    ui_icon,
    graphics_icon,
    right_arrow,
    send_icon,
    right_arrow_bold,
    right_arrow_bold_dark
};


export const workData = [
    {
        title: 'Zerodha Clone',
        description: 'MERN Stack Trading Platform',
        bgImage: '/zerodha.jpg',

        features: [
            'User Authentication',
            'Stock Dashboard',
            'Buy and Sell Stocks',
            'Portfolio Management',
            'Order Management',
            'REST API Integration'
        ],

        technologies: [
            'React.js',
            'Node.js',
            'Express.js',
            'MongoDB',
            'JavaScript',
            'CSS'
        ],

        liveLink: 'https://your-zerodha-live-link.com',
        githubLink: "YOUR_ZERODHA_GITHUB_REPOSITORY_URL"

    },

    {
        title: 'IntellionBot',
        description: 'AI-Powered MERN Chatbot',

        bgImage: '/chatbot.jpg',

        features: [
            'AI-Powered Conversations',
            'Groq API Integration',
            'Chat History Management',
            'MongoDB Integration',
            'Interactive Chat Interface',
            'Real-Time User Interaction'
        ],

        technologies: [
            'React.js',
            'Node.js',
            'Express.js',
            'MongoDB',
            'Groq API'
        ],

        liveLink: 'https://intellion-bot-git-main-divyanshiyadav8917s-projects.vercel.app/',
        githubLink: "https://github.com/divyanshiyadav8917/IntellionBot"

    },

    {
        title: 'Wanderlust',
        description: 'Travel and Listing Web Application',

        bgImage: '/wanderlust.jpg',

        features: [
            'User Authentication',
            'Create and Manage Listings',
            'Image Upload with Multer',
            'Cloudinary Integration',
            'Mapbox Map Integration',
            'MVC Architecture'
        ],

        technologies: [
            'Node.js',
            'Express.js',
            'MongoDB',
            'EJS',
            'Passport.js',
            'Cloudinary',
            'Mapbox'
        ],

        liveLink: 'https://your-wanderlust-live-link.com',
        githubLink: "YOUR_ZERODHA_GITHUB_REPOSITORY_URL"

    },

    {
        title: 'WeatherApp',
        description: 'Weather Application',

        bgImage: '/weather.jpg',

        features: [
            'Search Weather by City',
            'Weather API Integration',
            'Display Weather Information',
            'Dynamic Weather Updates',
            'Responsive User Interface'
        ],

        technologies: [
            'HTML',
            'CSS',
            'JavaScript',
            'Weather API'
        ],

        liveLink: 'https://weatherapp-49bffe.netlify.app/',
        githubLink: "https://github.com/divyanshiyadav8917/WeatherApp"

    },

    {
        title: 'Newsdesk',
        description: 'News Application',

        bgImage: '/news.jpg',

        features: [
            'Latest News Display',
            'News API Integration',
            'Dynamic News Content',
            'Category-Based News',
            'Responsive User Interface'
        ],

        technologies: [
            'HTML',
            'CSS',
            'JavaScript',
            'News API'
        ],

        liveLink: 'https://newsdesk-9c572.netlify.app/',
        githubLink: "https://github.com/divyanshiyadav8917/Newdesk"

    }
]

export const serviceData = [
    {
        icon: assets.mobile_icon,
        title: 'Frontend Development',
        description: 'Building responsive and interactive user interfaces using HTML, CSS, JavaScript, React.js and Next.js.',
        link: '#work'
    },
    {
        icon: assets.ui_icon,
        title: 'Backend Development',
        description: 'Developing server-side applications and REST APIs using Node.js and Express.js, ensuring efficient backend functionality.',
        link: '#work'
    },
    {
        icon: assets.graphics_icon,
        title: 'Database Management',
        description: 'Working with MongoDB and SQL to manage, store, and retrieve application data securely and efficiently.',
        link: '#work'
    },
    {
        icon: assets.web_icon,
        title: 'Full Stack Development',
        description: 'Creating end-to-end web applications by integrating frontend, backend, and databases to deliver complete solutions.',
        link: '#work'
    }
];

export const infoList = [
    { icon: assets.edu_icon, iconDark: assets.edu_icon_dark, title: 'Education', description: 'B.Tech in Computer Science' },
    { icon: assets.project_icon, iconDark: assets.project_icon_dark, title: 'Languages', description: 'HTML, CSS, JavaScript, Java, Sql' },
    { icon: assets.code_icon, iconDark: assets.code_icon_dark, title: 'Technologies', description: 'React.js, Next.js, Node.js, Express.js & MongoDB' }
];

export const toolsData = [
    assets.vscode,  assets.mongodb, assets.git
];