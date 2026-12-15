
import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

const experiences = [
    {
        year: '2026 — PRESENT',
        role: 'Frontend Developer',
        company: 'Self Learning',
        description:
            'Learning frontend development by building practical projects and improving my understanding of modern web technologies.',
        skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS'],
        type: 'LEARNING',
    },
    {
        year: '2026 — PRESENT',
        role: 'Independent Projects',
        company: 'Personal Development',
        description:
            'Building applications like Weather App, Productivity Dashboard and Grocery Admin App to improve my skills in APIs, state management and frontend architecture.',
        skills: ['React', 'REST APIs', 'Redux Toolkit', 'GSAP'],
        type: 'PROJECTS',
    },
]

const Experience = () => {
    const sectionRef = useRef(null)

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.experience-heading', {
                y: 35,
                opacity: 0,
                duration: 0.8,
                ease: 'power3.out',
            })

            gsap.from('.experience-card', {
                y: 40,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: 'power3.out',
                clearProps: 'all',
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={sectionRef}
            className="min-h-screen px-6 md:px-12 lg:px-16 pt-28 pb-36 text-white"
        >
            <div className="max-w-7xl mx-auto">

                {/* Heading */}
                <div className="experience-heading mb-16">
                    <p className="text-xs tracking-[5px] text-white/40 mb-5">
                        MY JOURNEY
                    </p>

                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight">
                        Experience
                        <span className="text-white/35"> & Growth.</span>
                    </h1>

                    <p className="text-white/45 mt-6 max-w-xl leading-relaxed">
                        My journey so far — learning, building projects
                        and growing as a developer.
                    </p>
                </div>

                {/* Timeline */}
                <div className="relative max-w-4xl">

                    <div className="absolute left-7px top-3 bottom-5 w-px bg-white/15" />

                    <div className="flex flex-col gap-12">

                        {experiences.map((item, index) => (
                            <div
                                key={index}
                                className="experience-card relative pl-10 md:pl-14"
                            >

                                {/* Timeline Dot */}
                                <div className="absolute left-0 top-2 w-15px h-15px rounded-full bg-white border-4px border-black shadow-[0_0_15px_rgba(255,255,255,0.35)]" />

                                <div className="p-6 md:p-8 rounded-3xl border border-white/10 bg-[#101010]/85 hover:border-white/25 transition-all duration-500">

                                    <div className="flex flex-wrap justify-between items-center gap-4 mb-7">

                                        <span className="text-xs tracking-[3px] text-white/45">
                                            {item.year}
                                        </span>

                                        <span className="text-[10px] tracking-widest px-3 py-2 rounded-full border border-white/10 bg-white/0.04 text-white/50">
                                            {item.type}
                                        </span>

                                    </div>

                                    <h2 className="text-2xl md:text-3xl font-semibold">
                                        {item.role}
                                    </h2>

                                    <p className="text-white/40 mt-2 text-sm">
                                        {item.company}
                                    </p>

                                    <p className="text-white/50 leading-relaxed mt-6 max-w-2xl">
                                        {item.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mt-7">
                                        {item.skills.map((skill) => (
                                            <span
                                                key={skill}
                                                className="px-3 py-2 rounded-lg border border-white/10 bg-white/0.04 text-white/60 text-xs"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>

                                </div>

                            </div>
                        ))}

                    </div>
                </div>

                {/* Bottom Note */}
                <div className="mt-16 border-t border-white/10 pt-8">
                    <p className="text-white/35 text-sm">
                        Still learning. Still building. Always improving.
                    </p>
                </div>

            </div>
        </section>
    )
}

export default Experience
