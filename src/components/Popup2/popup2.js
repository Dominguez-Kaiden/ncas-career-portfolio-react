import { useState } from 'react';
import './popup2.scss';

function Popup2() 
{
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <button className="button2" onClick={() => setIsOpen(true)}>
                PROJECTS
            </button>

            <div className={isOpen ? 'modal active2' : 'modal2'} id="modal2">
                <div className="modal-header2">
                    <div className="title2">About Me</div>
                    <button type="button2" className="close-button2" onClick={() => setIsOpen(false)} aria-label="Close modal2">
                        &times;
                    </button>
                </div>

                <div className="modal-body2">
                    Text here ....
                    
                </div>
            </div>

            <div id="overlay2" className={isOpen ? 'active2' : ''} onClick={() => setIsOpen(false)}/>
        </>
    );
};

export default Popup2;
