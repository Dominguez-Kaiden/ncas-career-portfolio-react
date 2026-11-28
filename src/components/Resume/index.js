import './index.scss';

import pdf from '../../assets/images/Dominguez Resume.pdf';
import thumbnail from '../../assets/images/Dominguez Resume.png';
import Popup from '../Popup/popup';

const Resume = () =>
{
    return (
        <div className="container resume-page">
            <div className="text-zone">
                <h1> 
                    <br />
                    <br/>
                    <br />
                     RESUME
                </h1>
                
                <h2>
                    
                    KAIDEN DOMINGUEZ | RESUME
                    <br/>
                    <br />
                    Below is a summary of my recent work experience. 
                    <br/>
                    You will find brief descriptions of my work tasks and the kinds of skills that I built through 
                    the work experiences laid out in addition to information about my current educational journey
                    at Glendale Community College. I work earnestly and put everything that I've got into what I do.
                   
                </h2>
                <Popup>

                </Popup>
                <a href={pdf} target="_blank" rel="noopener noreferrer" className="pdf-thumbnail">
                <img src={thumbnail} alt="ncas-test-PDF-preview"/>
                <br/>
                <span>ncas test</span>
                </a> 
            </div>
        </div>



    );



};

export default Resume;