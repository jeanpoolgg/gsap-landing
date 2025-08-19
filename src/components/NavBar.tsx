import { navLinks } from "../constants"
import type { Link } from "../types"

const NavBar = () => {
  return (
    <nav>
        <div>
            <a href="#home" className="flex items-center gap-2">
                <img src="src/assets/images/logo.png" alt="Logo" />
                <p>Velvet Pour</p>
            </a>
            <ul>
                {
                    navLinks.map((link: Link ) => (
                        <li key={link.id}>
                            <a href={`#${link.id}`}>{link.title}</a>
                        </li>
                    ))
                }
            </ul>
        </div>
    </nav>
  )
}

export default NavBar