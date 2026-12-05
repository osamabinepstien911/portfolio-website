import React from 'react';

export interface SoftwareProjectsProps {}

const SoftwareProjects: React.FC<SoftwareProjectsProps> = () => (
    <div className="site-page-content">
        <h1>Software</h1>
        <h3>Projects</h3>
        <br />
        <div className="text-block">
            <p>No projects yet.</p>
        </div>
    </div>
);

export default SoftwareProjects;
