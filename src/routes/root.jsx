import {
    Links,
    Meta,
    Outlet,
    Scripts,
    ScrollRestoration,
} from 'react-router'
import TopBar from '../components/layout/TopBar'
import SideBar from '../components/layout/SideBar'

export function Layout({ children }) {
    return (
        <>
            <Meta />
            <Links />
            <body>
            <TopBar />
            <div className="main-container">
                <SideBar />
                <main className="content">
                    {children}
                    <ScrollRestoration />
                    <Scripts />
                </main>
            </div>
            </body>
        </>
    )
}

export default function Root() {
    return <Outlet />
}
