import { React, useEffect,useState} from "react"
import './welcome.css'
import profileImg from '../../assets/profileImg.jpg'
import { Link } from 'react-scroll'

import { useContentContext } from '../../hooks/useContentContext'
//components


//components
import ContentDetails from "../ContentDetails"


const Welcome =()=>{
    const [content, setContent] = useState('');
    const [welcomeTitle,setWelcomeTitle] = useState('')

    useEffect(() => {
        const fetchContentByType = async (type, setter) => {
            try {
                const response = await fetch(`/api/content/getPublishedContentByType/${type}`);
                const json = await response.json();

                if (
                    response.ok &&
                    json.content &&
                    json.content.length > 0
                ) {
                    setter(json.content[0].contentLongText);
                }
            } catch (error) {
                console.error(`Error fetching ${type}:`, error);
            }
        };

        fetchContentByType('Welcome', setContent);
        fetchContentByType('WelcomeTitle', setWelcomeTitle);


    }, []);


    return(
  

<section id="welcome">
    <div className="welcomeContent">
        <span className="thobela">Thobela</span>

        <span className="welcomeText">
            I'm <span className="welcomeName">June Mphahlele</span><br />
            {welcomeTitle || "Loading...!"}
        </span>

        <p className="welcomePara">
            {content || "Loading..."}
        </p>
    </div>

    <img src={profileImg} alt="Profile" className="profileImg" />
</section>
    )
}

export default Welcome