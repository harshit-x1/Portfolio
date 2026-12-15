import { Outlet } from 'react-router-dom'
import NavBar from './components/NavBar'
import WarpSpeed from './components/wrap/wrap'

const App = () => {
    return (
        <div className="relative min-h-screen bg-black">

            <div className="fixed inset-0 z-0 pointer-events-none">
                <WarpSpeed />
            </div>

            <main className="relative z-10">
                <Outlet />
            </main>

            <NavBar />

        </div>
    )
}

export default App