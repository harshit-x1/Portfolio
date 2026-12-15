
    import { useLayoutEffect, useRef, useState } from 'react'
    import gsap from 'gsap'
    import {
        RiMailLine,
        RiGithubLine,
        RiSendPlaneLine,
        RiLoader4Line,
        RiCheckLine
    } from '@remixicon/react'

    const Contact = () => {
        const sectionRef = useRef(null)

        const [formData, setFormData] = useState({
            name: '',
            email: '',
            subject: '',
            message: '',
        })

        const [status, setStatus] = useState('idle')

        useLayoutEffect(() => {
            const ctx = gsap.context(() => {
                gsap.from('.contact-content', {
                    y: 35,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: 'power3.out',
                })
            }, sectionRef)

            return () => ctx.revert()
        }, [])

        const handleChange = (e) => {
            setFormData({
                ...formData,
                [e.target.name]: e.target.value,
            })
        }

        const handleSubmit = async (e) => {
            e.preventDefault()

            setStatus('sending')

            try {
                const response = await fetch(
                    'https://formspree.io/f/moewwkwr',
                    {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            Accept: 'application/json',
                        },
                        body: JSON.stringify(formData),
                    }
                )

                if (response.ok) {
                    setStatus('success')
                    setFormData({
                        name: '',
                        email: '',
                        subject: '',
                        message: '',
                    })
                } else {
                    setStatus('error')
                }
            } catch {
                setStatus('error')
            }
        }

        const inputClass = `
            w-full bg-white/[0.04] border border-white/10
            rounded-xl px-4 py-4 text-white text-sm
            outline-none transition-all duration-300
            placeholder:text-white/25
            focus:border-white/40 focus:bg-white/[0.07]
        `

        return (
            <section
                ref={sectionRef}
                className="min-h-screen px-6 md:px-12 lg:px-16 pt-28 pb-36 text-white"
            >
                <div className="max-w-7xl mx-auto">

                    {/* Heading */}
                    <div className="contact-content mb-16">
                        <p className="text-xs tracking-[5px] text-white/40 mb-5">
                            GET IN TOUCH
                        </p>

                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight">
                            Let's
                            <span className="text-white/35"> Talk.</span>
                        </h1>

                        <p className="text-white/45 mt-6 max-w-xl leading-relaxed">
                            Have a project in mind, an opportunity or just
                            want to connect? Feel free to send me a message.
                        </p>
                    </div>

                    {/* Contact Layout */}
                    <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10">

                        {/* Left Side */}
                        <div className="contact-content flex flex-col gap-6">

                            <div className="p-7 rounded-3xl border border-white/10 bg-[#101010]/85">
                                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-6">
                                    <RiMailLine size={24} />
                                </div>

                                <p className="text-white/40 text-sm mb-2">
                                    EMAIL ME AT
                                </p>

                                <a
                                    href="mailto:vermakumarharshi@gmail.com"
                                    className="text-white text-sm md:text-base hover:text-white/60 transition-colors break-all"
                                >
                                    vermakumarharshi@gmail.com
                                </a>
                            </div>

                            <div className="p-7 rounded-3xl border border-white/10 bg-[#101010]/85">
                                <p className="text-white/40 text-sm mb-5">
                                    FIND ME ONLINE
                                </p>

                                <a
                                    href="https://github.com/harshit-x1"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-center gap-3 text-white/70 hover:text-white transition-colors"
                                >
                                    <RiGithubLine size={22} />
                                    GitHub
                                    <span>↗</span>
                                </a>
                            </div>

                            <div className="p-7 rounded-3xl border border-white/10 bg-white/0.03">
                                <p className="text-white text-lg font-medium">
                                    Open to opportunities.
                                </p>

                                <p className="text-white/40 text-sm mt-3 leading-relaxed">
                                    Interested in internships, collaborations
                                    and opportunities to build something useful.
                                </p>
                            </div>

                        </div>

                        {/* Right Side Form */}
                        <div className="contact-content p-6 md:p-9 rounded-3xl border border-white/10 bg-[#101010]/85">

                            <form onSubmit={handleSubmit} className="flex flex-col gap-6">

                                <div className="grid md:grid-cols-2 gap-5">

                                    <div>
                                        <label className="text-sm text-white/60 mb-3 block">
                                            Your Name
                                        </label>

                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="John Doe"
                                            className={inputClass}
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="text-sm text-white/60 mb-3 block">
                                            Your Email
                                        </label>

                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="john@example.com"
                                            className={inputClass}
                                            required
                                        />
                                    </div>

                                </div>

                                <div>
                                    <label className="text-sm text-white/60 mb-3 block">
                                        Subject
                                    </label>

                                    <input
                                        type="text"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        placeholder="What's this about?"
                                        className={inputClass}
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="text-sm text-white/60 mb-3 block">
                                        Message
                                    </label>

                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="Write your message here..."
                                        rows="6"
                                        className={`${inputClass} resize-none`}
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={status === 'sending'}
                                    className="flex items-center justify-center gap-3 w-full py-4 rounded-xl bg-white text-black font-medium text-sm hover:bg-white/80 transition-all duration-300 disabled:opacity-50"
                                >
                                    {status === 'sending' ? (
                                        <>
                                            <RiLoader4Line className="animate-spin" size={19} />
                                            Sending...
                                        </>
                                    ) : status === 'success' ? (
                                        <>
                                            <RiCheckLine size={19} />
                                            Message Sent
                                        </>
                                    ) : (
                                        <>
                                            Send Message
                                            <RiSendPlaneLine size={19} />
                                        </>
                                    )}
                                </button>

                                {status === 'success' && (
                                    <p className="text-green-400 text-sm text-center">
                                        Your message has been sent successfully!
                                    </p>
                                )}

                                {status === 'error' && (
                                    <p className="text-red-400 text-sm text-center">
                                        Something went wrong. Please try again.
                                    </p>
                                )}

                            </form>

                        </div>

                    </div>
                </div>
            </section>
        )
    }

    export default Contact
