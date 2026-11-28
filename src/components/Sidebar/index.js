import { NavLink } from 'react-router-dom'
import './index.scss'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faNewspaper, faRocket, faUser } from '@fortawesome/free-solid-svg-icons'
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons'


const Sidebar = () => (
    <div className="nav-bar">
        
            <nav>
                <NavLink exact="true" activeclassname="active" to="/">
                    <FontAwesomeIcon icon={faRocket} color="#4d4d4e" />
                </NavLink>
                <NavLink exact="true" activeclassname="active" className="career-link" to="/career">
                    <FontAwesomeIcon icon={faUser} color="#4d4d4e" />
                </NavLink>
                <NavLink exact="true" activeclassname="active" className="resume-link" to="/resume">
                    <FontAwesomeIcon icon={faNewspaper} color="#4d4d4e" />
                </NavLink>    
            </nav>

            <ul>
                <li>
                    <a className="linkedin-link" target="_blank" rel="noreffer" href="https://www.linkedin.com/in/kaiden-dominguez-88829433a">
                        <FontAwesomeIcon icon={faLinkedin} color="#4d4d4e"/>
                    </a>
                </li>
            </ul>
            <ul>
                <li>
                    <a className="github-link" target="_blank" rel="noreffer" href="https://www.github.com/Dominguez-Kaiden">
                        <FontAwesomeIcon icon={faGithub} color="#4d4d4e" />
                    </a>
                </li>
            </ul>

            
    </div> 
)

export default Sidebar