import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { VscVscode } from 'react-icons/vsc'
import {
    SiHtml5,
    SiCss,
    SiJavascript,
    SiReact,
    SiTailwindcss,
    SiGreensock,
    SiGit,
    SiGithub,
    SiVite,
} from 'react-icons/si'

const skillGroups = [
    {
        number: '01',
        title: 'Frontend Development',
        description: 'Technologies I use to build modern web interfaces.',
        skills: [
            { name: 'HTML', icon: SiHtml5 },
           { name: 'CSS', icon: SiCss },
            { name: 'JavaScript', icon: SiJavascript },
            { name: 'React', icon: SiReact },
            { name: 'Tailwind CSS', icon: SiTailwindcss },
        ],
    },
    {
        number: '02',
        title: 'Animation',
        description: 'Tools I use to bring interfaces to life.',
        skills: [
            { name: 'GSAP', icon: SiGreensock },
        ],
    },
    {
        number: '03',
        title: 'Tools & Workflow',
        description: 'Tools I use during my development workflow.',
        skills: [
            { name: 'VS Code', icon: VscVscode  },
            { name: 'Git', icon: SiGit },
            { name: 'GitHub', icon: SiGithub },
            { name: 'Vite', icon: SiVite },
        ],
    },
]

const Skills = () => {
    const skillsRef = useRef(null)

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                defaults: { ease: 'power3.out' }
            })

            tl.fromTo(
                '.skill-heading',
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8 }
            )

            tl.fromTo(
                '.skill-card',
                { y: 40, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.7,
                    stagger: 0.15,
                },
                '-=0.3'
            )
        }, skillsRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={skillsRef}
            className="min-h-screen w-full px-6 md:px-12 lg:px-16 pt-28 pb-36 text-white"
        >
            <div className="max-w-7xl mx-auto">

                {/* Heading */}
                <div className="skill-heading mb-14">
                    <p className="text-xs md:text-sm tracking-[5px] uppercase text-white/50 mb-5">
                        What I work with
                    </p>

                    <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-tight">
                        Skills &
                        <span className="text-white/35">
                            {' '}Technologies.
                        </span>
                    </h1>

                    <p className="text-white/55 text-base md:text-lg mt-6 max-w-2xl">
                        Technologies and tools I use while learning,
                        experimenting and building projects.
                    </p>
                </div>

                {/* Skill Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                    {skillGroups.map((group, index) => (
                        <div
                            key={group.number}
                            className={`
                                skill-card group
                                p-7 md:p-9
                                rounded-2xl
                                border border-white/15
                                bg-[#101010]/90
                                backdrop-blur-xl
                                transition-all duration-300
                                hover:border-white/35
                                hover:bg-[#171717]
                                ${index === 0 ? 'md:col-span-2' : ''}
                            `}
                        >
                            <div className="flex justify-between items-start mb-8">
                                <div>
                                    <p className="text-xs tracking-widest text-white/40 mb-3">
                                        {group.number}
                                    </p>

                                    <h2 className="text-xl md:text-2xl font-semibold">
                                        {group.title}
                                    </h2>

                                    <p className="text-sm text-white/45 mt-2">
                                        {group.description}
                                    </p>
                                </div>

                                <span className="text-3xl text-white/20 group-hover:text-white/50 transition-colors">
                                    ↗
                                </span>
                            </div>

                            {/* Skill Logos */}
                            <div className="flex flex-wrap gap-4">

                                {group.skills.map((skill) => {
                                    const Icon = skill.icon

                                    return (
                                        <div
                                            key={skill.name}
                                            className="
                                                flex flex-col items-center justify-center
                                                gap-3
                                                w-28 h-28
                                                rounded-xl
                                                border border-white/10
                                                bg-white/0.04
                                                hover:bg-white/10
                                                hover:border-white/30
                                                hover:-translate-y-2
                                                transition-all duration-300
                                                group/skill
                                            "
                                        >
                                            <Icon
                                                size={34}
                                                className="text-white/75 group-hover/skill:text-white transition-colors"
                                            />

                                            <span className="text-xs text-white/65 group-hover/skill:text-white transition-colors">
                                                {skill.name}
                                            </span>
                                        </div>
                                    )
                                })}

                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    )
}

export default Skills