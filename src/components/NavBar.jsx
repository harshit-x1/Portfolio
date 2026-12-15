import { NavLink } from 'react-router-dom'

import {
    RiHome8Line,
    RiCodeSSlashLine,
    RiFolderLine,
    RiBriefcaseLine,
    RiMailLine,
    RiDownloadLine
} from '@remixicon/react'

const NavBar = () => {

    const navClass = ({ isActive }) => `
        relative flex items-center justify-center gap-2
        px-3 md:px-4 py-3 rounded-xl
        text-sm font-medium whitespace-nowrap
        transition-all duration-300 ease-out
        ${isActive
            ? 'bg-white/15 text-white shadow-[inset_0_0_12px_rgba(255,255,255,0.04)]'
            : 'text-white/55 hover:bg-white/10 hover:text-white'
        }
    `

    return (
        <nav className="
            fixed bottom-5 left-1/2 -translate-x-1/2
            z-9999 w-[95%] md:w-auto
            flex justify-center
        ">

            <div className="
                flex items-center justify-center
                gap-1 md:gap-2
                px-2 md:px-3 py-2
                rounded-2xl
                bg-[#101010]/75
                backdrop-blur-2xl
                border border-white/15
                shadow-[0_4px_35px_rgba(0,0,0,0.5)]
                select-none
            ">

                {/* Home */}
                <NavLink
                    to="/"
                    end
                    className={navClass}
                    aria-label="Home"
                    title="Home"
                >
                    <RiHome8Line size={21} />
                </NavLink>

                {/* Skills */}
                <NavLink to="/skills" className={navClass}>
                    <RiCodeSSlashLine size={21} />
                    <span className="hidden sm:block">Skills</span>
                </NavLink>

                {/* Projects */}
                <NavLink to="/projects" className={navClass}>
                    <RiFolderLine size={21} />
                    <span className="hidden sm:block">Projects</span>
                </NavLink>

                {/* Experience */}
                <NavLink to="/experience" className={navClass}>
                    <RiBriefcaseLine size={21} />
                    <span className="hidden sm:block">Experience</span>
                </NavLink>

                {/* Contact */}
                <NavLink to="/contact" className={navClass}>
                    <RiMailLine size={21} />
                    <span className="hidden sm:block">Contact</span>
                </NavLink>

                {/* Resume */}
                <a
                    href="/resume.pdf"
                    download
                    className="
                        flex items-center justify-center gap-2
                        px-3 md:px-4 py-3 rounded-xl
                        text-sm font-medium whitespace-nowrap
                        text-white/55
                        hover:text-white hover:bg-white/10
                        transition-all duration-300
                    "
                    title="Download Resume"
                >
                    <RiDownloadLine size={21} />
                    <span className="hidden sm:block">Resume</span>
                </a>

            </div>
        </nav>
    )
}

export default NavBar