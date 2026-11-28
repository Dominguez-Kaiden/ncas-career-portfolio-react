import { useState } from 'react';
import './popup3.scss';

function Popup3() 
{
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <button className="button3" onClick={() => setIsOpen(true)}>
                EXPERIENCE
            </button>

            <div className={isOpen ? 'modal active3' : 'modal3'} id="modal3">
                <div className="modal-header3">
                    <div className="title3">My Work</div>
                    <button type="button3" className="close-button3" onClick={() => setIsOpen(false)} aria-label="Close modal3">
                        &times;
                    </button>
                </div>

                <div className="modal-body3">
                    Text here ....
                </div>
            </div>

            <div id="overlay3" className={isOpen ? 'active3' : ''} onClick={() => setIsOpen(false)}/>
        </>
    );
};

export default Popup3;
