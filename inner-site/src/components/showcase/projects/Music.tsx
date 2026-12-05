import React from 'react';

export interface MusicProjectsProps {}

const MusicProjects: React.FC<MusicProjectsProps> = () => (
    <div className="site-page-content">
        <h1>Music</h1>
        <h3>Projects</h3>
        <br />
        <div className="text-block">
            <p>No projects yet.</p>
        </div>
    </div>
);

export default MusicProjects;
