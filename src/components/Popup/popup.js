import { useState } from 'react';
import './popup.scss';

function Popup() 
{
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <button className="button" onClick={() => setIsOpen(true)}>
                SKILLS SET
            </button>

            <div className={isOpen ? 'modal active' : 'modal'} id="modal">
                <div className="modal-header">
                    <div className="title">Competencies</div>
                    <button type="button" className="close-button" onClick={() => setIsOpen(false)} aria-label="Close modal">
                        &times;
                    </button>
                </div>

                <div className="modal-body">
                    TECHNICAL SKILLS
                     
                    <br/>
                    Higher-level mathematics, such as applying trigonometry, calculus 1-2,
                    graphing data along cartesian and polar coordinates, and understanding complex data-sets.
                    <br/>
                    <br/>
                    Application of computational and analytical physics-based concepts, combining concepts from
                    calculus, trigonometry and physics to solve problems that include practical real-world situations.
                    <br/>
                    Computational models involving physics-based equations and experimental data, in addition to utilizing
                    accurate values such as gravitational forces, masses, radii, known velocities, electrical forces, frictional forces,
                    and energies to simulate practical and complex real-world situations.
                    <br/>
                    <br/>
                    General coding knowledge in Java, Python, C++.
                    <br/>
                    <br/>



                    
                    
                    <br/>
                    PROFESSIONAL SKILLS
                    <br/>
                    Problem solving: Creative thinking and finding solutions that are otherwise not so obvious. When solving, capable of
                    explaining in depth how to get to the solution and intermediate proof as to why it works the way it does. 
                    <br/>
                    <br/>
                    Communication: Well-versed in communication with peers, professors and teammembers in team-based assignments
                    and capable of providing beneficial insight in group discussions.
                    <br/>
                    <br/>
                    Reliable: Reliable and sure to return data and return information in a timely manner.
                    <br/>
                    <br/>
                    Customer service: Patient and friendly with others. Considerate and is always there to lend a helping hand. Experience working
                    in high-volume guest environments while staying calm and collected under pressure. 
                    <br/>
                    <br/>
                    Time management: Capable of completing assignments and tasks in an efficient and timely manner.
                    <br/> 
                    <br/>
                    
                    






                </div>
            </div>

            <div id="overlay" className={isOpen ? 'active' : ''} onClick={() => setIsOpen(false)}/>
        </>
    );
};

export default Popup;