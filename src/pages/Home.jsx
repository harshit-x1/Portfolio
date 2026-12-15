import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'

const Home = () => {

    const homeRef = useRef(null)

    useLayoutEffect(() => {

        const ctx = gsap.context(() => {

            const tl = gsap.timeline()

            tl.from('.intro', {
                y: 20,
                opacity: 0,
                duration: 0.7
            })
                .from('.heading', {
                    y: 60,
                    opacity: 0,
                    duration: 1,
                    ease: 'power4.out'
                }, '-=0.3')
                .from('.description', {
                    y: 25,
                    opacity: 0,
                    duration: 0.7
                }, '-=0.5')
                .from('.actions', {
                    y: 20,
                    opacity: 0,
                    duration: 0.6
                }, '-=0.3')
                .from('.social', {
                    opacity: 0,
                    duration: 0.6
                }, '-=0.2')

        }, homeRef)

        return () => ctx.revert()

    }, [])

    return (
        <section
            ref={homeRef}
            className="h-screen flex items-center px-6 md:px-16 lg:px-24 text-white"
        >

            <div className="max-w-5xl w-full mx-auto">

                {/* Intro */}
                <div className="intro flex items-center gap-3 mb-7">

                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>

                    <p className="text-sm text-white/50 tracking-widest uppercase">
                        Hello, I'm Harshit
                    </p>

                </div>

                {/* Heading */}
                <h1 className="heading text-5xl sm:text-6xl md:text-8xl font-semibold tracking-tight leading-[1.05]">

                    Still learning
                    <br />

                    <span className="text-white/35">
                        Always building.
                    </span>

                </h1>

                {/* Description */}
                <p className="description mt-8 max-w-2xl text-base md:text-lg leading-relaxed text-white/50">

                    I'm a BCA student and Frontend Developer focused on
                    building modern, responsive and interactive web
                    experiences using HTML, CSS, JavaScript and React.

                    I enjoy turning ideas into functional interfaces
                    and constantly improving my development skills.

                </p>


                {/* Buttons */}
                <div className="actions flex flex-wrap gap-4 mt-9">

                    <Link
                        to="/projects"
                        className="px-6 py-3 rounded-xl bg-white text-black text-sm font-medium hover:bg-white/80 transition-all"
                    >
                        Explore My Work ↗
                    </Link>

                    <Link
                        to="/contact"
                        className="px-6 py-3 rounded-xl border border-white/20 text-white text-sm hover:bg-white/10 transition-all"
                    >
                        Let's Talk
                    </Link>

                </div>

                {/* Social Links */}
                <div className="social flex items-center gap-6 mt-10">

                    <a
                        href="https://github.com/harshit-x1"
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm text-white/40 hover:text-white transition-colors"
                    >
                        GitHub ↗
                    </a>

                    <span className="w-1 h-1 rounded-full bg-white/20"></span>

                    <Link
                        to="/projects"
                        className="text-sm text-white/40 hover:text-white transition-colors"
                    >
                        My Projects ↗
                    </Link>

                </div>

            </div>

        </section>
    )
}

export default Home