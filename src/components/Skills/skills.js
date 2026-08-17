import { React, useEffect, useState } from "react";

import './skills.css';
import Cloud from '../../assets/cloud.png';
import Development from '../../assets/software-development.png';
import Leadership from '../../assets/leadership.png';
import AI from '../../assets/ai.png';

const Skills = () => {
    const [cloud, setCloud] = useState('');
    const [development, setDevelopment] = useState('');
    const [leadership, setLeadership] = useState('');
    const [ai, setAI] = useState('');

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

        fetchContentByType('Cloud', setCloud);
        fetchContentByType('Development', setDevelopment);
        fetchContentByType('Leadership', setLeadership);
        fetchContentByType('AI', setAI);

    }, []);

    return (
        <section id='skills'>
            <span className="skillTitle">What I do</span>

            <span className="skillDescription">
                Lorem ipsum dolor sit amet, consectetuer adipiscing elit.
                Aenean commodo ligula eget dolor. Aenean massa.
            </span>

            <div className="skillBars">

                {/* Cloud */}
                <div className="skillBar">
                    <img src={Cloud} alt="Cloud" className="skillBarImg" />
                    <div className="skillBarText">
                        <h2>Cloud</h2>
                        <p className="welcomePara">
                            {cloud || "Loading..."}
                        </p>
                    </div>
                </div>

                {/* Development */}
                <div className="skillBar">
                    <img src={Development} alt="Development" className="skillBarImg" />
                    <div className="skillBarText">
                        <h2>Development</h2>
                        <p className="welcomePara">
                            {development || "Loading..."}
                        </p>
                    </div>
                </div>

                {/* Leadership */}
                <div className="skillBar">
                    <img src={Leadership} alt="Leadership" className="skillBarImg" />
                    <div className="skillBarText">
                        <h2>Leadership</h2>
                        <p className="welcomePara">
                            {leadership || "Loading..."}
                        </p>
                    </div>
                </div>

                {/* AI */}
                <div className="skillBar">
                    <img src={AI} alt="AI" className="skillBarImg" />
                    <div className="skillBarText">
                        <h2>AI</h2>
                        <p className="welcomePara">
                            {ai || "Loading..."}
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Skills;