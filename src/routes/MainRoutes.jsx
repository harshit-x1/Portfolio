import { Routes, Route } from 'react-router-dom'
import App from '../App'
import Home from './../pages/Home'
import Skill from './../pages/Skill'
import Project from '../pages/Project'
import Experience from '../pages/Experience'
import Contect from '../pages/Contect'

const MainRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<App />}>

                <Route index element={<Home />} />

                <Route path="skills" element={<Skill />} />

                <Route path="projects" element={<Project />} />

                <Route path="experience" element={<Experience />} />

                <Route path="contact" element={<Contect />} />

            </Route>
        </Routes>
    )
}

export default MainRoutes