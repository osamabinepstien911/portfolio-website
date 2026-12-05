import React from 'react';
import { Link } from 'react-router-dom';
import profilePhoto from '../../assets/pictures/minhaj-profile.jpg';

export interface AboutProps {}

const About: React.FC<AboutProps> = () => {
    return (
        <div className="site-page-content">
            <div style={styles.welcomeRow}>
                <h1 style={styles.welcomeTitle}>Welcome</h1>
                <img
                    src={profilePhoto}
                    alt="MD Minhaj Uddin"
                    style={styles.profilePhoto}
                />
            </div>
            <h3>I'm MD Minhaj Uddin</h3>
            <br />
            <div className="text-block">
                <p>
                    I am an introvert who is constantly trying to improve,
                    although my laziness often gets the better of me. I could
                    sleep all day if given the chance. Doomscrolling is an
                    unfortunate habit, and gaming is what I usually turn to,
                    especially when my friends are online.
                </p>
                <br />
                <p>
                    I'm just an average kid trying to figure things out, improve
                    myself, and make something of my life. My parents probably
                    aren't my biggest fans either.
                </p>
            </div>
            <div className="text-block">
                <h3>About Me</h3>
                <br />
                <p>
                    I enjoy technology and computers, deep space and astronomy,
                    and science. I'm still figuring things out and trying to
                    improve, one day at a time.
                </p>
                <br />
                <div>
                    <div
                        style={{
                            flex: 1,
                            textAlign: 'justify',
                            alignSelf: 'center',
                            flexDirection: 'column',
                        }}
                    >
                        <h3>My Hobbies</h3>
                        <br />
                        <p>
                            Minecraft is my main game, and I regularly play it,
                            especially when my friends are online. I want to
                            spend time playing Elden Ring when I get back home
                            and have access to my PC, and I'm looking forward to
                            GTA VI. I also occasionally listen to music.
                        </p>
                        <br />
                        <p>
                            If you have any questions, you can reach me through
                            the <Link to="/contact">contact page</Link>.
                        </p>
                    </div>
                </div>
                <br />
                <br />
                <p>
                    Thanks for reading about me. Feel free to explore the rest
                    of the portfolio.
                </p>
            </div>
        </div>
    );
};

const styles: {
    welcomeRow: React.CSSProperties;
    welcomeTitle: React.CSSProperties;
    profilePhoto: React.CSSProperties;
} = {
    welcomeRow: {
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingRight: 8,
        marginBottom: 8,
    },
    welcomeTitle: {
        marginLeft: -16,
    },
    profilePhoto: {
        width: 88,
        height: 118,
        objectFit: 'cover',
        flexShrink: 0,
        marginLeft: 16,
    },
};

export default About;
