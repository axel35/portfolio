import { NextResponse } from "next/server";

const experienceData = [
    {
        title: "RISC-V Assembly : Bitset library",
        year: "2026",
        bulletPoints: [
            "Full implementation of a low-level Bitset library in RISC-V assembly (dynamic allocation, set operations, cardinality)",
            "Precise memory management (alignment, size computation, system calls) with debugging using RARS and automated tests",
        ]
    },
    {
        title: "Full-stack - Flask app : Food Safety Inspection Data Platform",
        year: "2025",
        bulletPoints: [
            "A data-driven web platform built on top of Montreal’s open food inspection records, designed to process, store, and expose inspection violation data for monitored establishments",
            "The system ingests public datasets, structures them into a persistent data model, and provides backend services to query, filter, and manage inspection records",
            "Implemented using python / Flask"
        ]
    },
    {
        title: "Full-stack — Autograding correction platform",
        year: "2025",
        bulletPoints: [
            "Full academic platform for managing courses, sessions, assignments, groups, and submissions",
            "Architecture based on React, Node.js, MongoDB, and Mongoose"
        ]
    },
    {
        title: "ThreeJS : Sun-Earth-Satellite simulation",
        year: "2025",
        bulletPoints: [
            "Hierarchical modeling of an astronomical system with animated orbits",
            "Implementation of Lagrange points with synchronized orbital motion"
        ]
    },
    {
        title: "Rendering : Textured and animated 3D rendering",
        year: "2025",
        bulletPoints: [
            "This is a Google Maps like web application to visualize a box object in a 360° environment",
            "Implemented using ThreeJS"
        ]
    },
    {
        title: "RISC-V Assembly : Mini-libc",
        year: "2025",
        bulletPoints: [
            "Development of a custom libc implementation supporting printf, strcpy, etc.",
        ]
    },
    {
        title: "SDL : The Circles",
        year: "2023",
        bulletPoints: [
            "This game based in C using the SDL library",
            "This is based on the game made by the software engineer Terry Cavanagh"
        ]
    },
    {
        title: "Mobile App : Spotcloud",
        year: "2022",
        bulletPoints: [
            "A comprehensive social network based on the idea that everyone should be able to speak in public while remaining anonymous.",
            "Implemented using React-Native / MongoDB"
        ]
    }
]

const educationData = [
    {
        date: "Sep 2015 - May 2019",
        title: "B.F.A. in Graphic Design",
        subtitle: "Pratt Institute — Brooklyn, NY"
    },
    {
        date: "Mar 2021 - Aug 2021",
        title: "UX Design Certificate",
        subtitle: "Google UX Design - Coursera"
    },
    {
        date: "Jan 2020 - Mar 2020",
        title: "Front-End Web Development Bootcamp",
        subtitle: "General Assembly — New York, NY"
    }
];


const projectOverview = {
    caseStudies: [
        { name: "Food Inspection", url: "http://18.119.156.48:5000" },
        { name: "ThreeJS orbit", url: "http://18.119.156.48/5171_2/index.html" },
        { name: "ThreeJS 3D visualization", url: "http://18.119.156.48/5171_3/index.html" },
    ],
    /*
    sideProjects: [
        { name: "Formless", url: "#" },
        { name: "Gridsnap", comingSoon: true },
        { name: "OrbitPay Mobile App", comingSoon: true },
        { name: "Siteflow Page Builder", comingSoon: true },
    ]
    */
};


export const GET = async () => {
    return NextResponse.json({
        experienceData,
        // educationData,
        projectOverview
    });
};