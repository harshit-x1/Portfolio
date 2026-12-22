
import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

import {
    RiGithubLine,
    RiExternalLinkLine
} from '@remixicon/react'

import {
    SiReact,
    SiTailwindcss,
    SiJavascript,
    SiHtml5,
    SiCss,
    SiRedux,
    SiAxios
} from 'react-icons/si'

const projects = [
    {
        number: '01',
        name: 'Weather App',
        category: 'WEB APPLICATION',
        description:
            'A weather application that lets users search for cities and explore current weather information through a weather API.',
        image: '/Projects/Project-1.png',
        technologies: [
            { name: 'React', icon: SiReact },
            { name: 'Tailwind CSS', icon: SiTailwindcss },
            { name: 'Axios', icon: SiAxios },
        ],
        live: 'https://harshit-x1.github.io/Weather-app/',
        github: 'https://github.com/harshit-x1/Weather-app',
    },
    {
        number: '02',
        name: 'Productivity Dashboard',
        category: 'PRODUCTIVITY TOOL',
        description:
            'A personal productivity dashboard featuring task management, daily planning, Pomodoro timer, goals and useful widgets.',
        image: '/Projects/Project-2.png',
        technologies: [
            { name: 'HTML', icon: SiHtml5 },
            { name: 'CSS', icon: SiCss },
            { name: 'JavaScript', icon: SiJavascript },
        ],
        live: 'https://harshit-x1.github.io/Productivity-Dashboad/',
        github: 'https://github.com/harshit-x1/Github-project',
    },
    {
        number: '03',
        name: 'Expense Tracker',
        category: 'REACT APPLICATION',
        description:
            'A personal finance management application with user authentication, income and expense tracking, transaction history, spending analysis and balance management.',
        image: '/Projects/Project-3.png',
        technologies: [
            { name: 'React', icon: SiReact },
            { name: 'Redux Toolkit', icon: SiRedux },
            { name: 'Tailwind CSS', icon: SiTailwindcss },
            { name: 'Axios', icon: SiAxios },
        ],
        live: 'https://expance-tracker-p5qg.onrender.com',
        github: 'https://github.com/harshit-x1/Expance-tracker/settings/pages',
    }
]

const Projects = () => {
    const projectsRef = useRef(null)

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.project-heading', {
                y: 35,
                opacity: 0,
                duration: 0.8,
                ease: 'power3.out',
            })

            gsap.from('.project-card', {
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: 'power3.out',
                clearProps: 'all',
            })
        }, projectsRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={projectsRef}
            className="min-h-screen px-6 md:px-12 lg:px-16 pt-28 pb-36 text-white"
        >
            <div className="max-w-7xl mx-auto">

                {/* Heading */}
                <div className="project-heading mb-16">
                    <p className="text-xs tracking-[5px] text-white/40 mb-5">
                        SELECTED WORK
                    </p>

                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight">
                        Things I've
                        <span className="text-white/35"> built.</span>
                    </h1>

                    <p className="text-white/45 mt-6 max-w-xl leading-relaxed">
                        A collection of projects I've built while learning,
                        experimenting and improving my development skills.
                    </p>
                </div>

                {/* Projects */}
                <div className="flex flex-col gap-8">

                    {projects.map((project) => (
                        <article
                            key={project.number}
                            className="project-card group grid lg:grid-cols-2 gap-8 p-5 md:p-7 rounded-3xl border border-white/10 bg-[#101010]/85 backdrop-blur-xl hover:border-white/25 transition-all duration-500"
                        >

                            {/* Project Preview */}
                            <div className="relative min-h-230px md:min-h-350px rounded-2xl overflow-hidden bg-[#191919] border border-white/10">

                                <img
                                    src={project.image}
                                    alt={project.name}
                                    className="relative z-10 w-full h-350px object-cover rounded-2xl"
                                />

                                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                    <span className="text-white/10 text-5xl font-semibold">
                                        {project.name}
                                    </span>
                                </div>

                                <span className="absolute top-5 left-5 text-xs tracking-widest text-white/70 bg-black/50 backdrop-blur-md px-4 py-2 rounded-full">
                                    {project.category}
                                </span>

                                <span className="absolute bottom-5 right-5 text-5xl font-semibold text-white/20">
                                    {project.number}
                                </span>
                            </div>

                            {/* Project Details */}
                            <div className="flex flex-col justify-center py-4 lg:py-8 lg:px-5">

                                <p className="text-sm text-white/35 tracking-widest mb-4">
                                    PROJECT / {project.number}
                                </p>

                                <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
                                    {project.name}
                                </h2>

                                <p className="text-white/50 leading-relaxed mt-5 max-w-lg">
                                    {project.description}
                                </p>

                                {/* Technologies */}
                                <div className="flex flex-wrap gap-3 mt-8">
                                    {project.technologies.map((tech) => {
                                        const Icon = tech.icon

                                        return (
                                            <div
                                                key={tech.name}
                                                className="flex items-center gap-2 px-3 py-2 rounded-lg border border-white/10 bg-white/0.04  text-white/65 text-xs"
                                            >
                                                <Icon size={16} />
                                                {tech.name}
                                            </div>
                                        )
                                    })}
                                </div>

                                {/* Links */}
                                <div className="flex flex-wrap gap-4 mt-9">

                                    {project.live && (
                                        <a
                                            href={project.live}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-black text-sm font-medium hover:bg-white/80 transition-all"
                                        >
                                            Live Preview
                                            <RiExternalLinkLine size={18} />
                                        </a>
                                    )}

                                    {project.github && (
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="flex items-center gap-2 px-5 py-3 rounded-xl border border-white/20 text-white text-sm hover:bg-white/10 transition-all"
                                        >
                                            <RiGithubLine size={19} />
                                            Source Code
                                            <span>↗</span>
                                        </a>
                                    )}

                                </div>

                            </div>
                        </article>
                    ))}

                </div>

                {/* Footer */}
                <div className="mt-16 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5 border-t border-white/10 pt-8">

                    <p className="text-white/40 text-sm">
                        More projects coming soon.
                    </p>

                    <a
                        href="https://github.com/harshit-x1"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm"
                    >
                        Explore GitHub
                        <span>↗</span>
                    </a>

                </div>

            </div>
        </section>
    )
}

export default Projects
