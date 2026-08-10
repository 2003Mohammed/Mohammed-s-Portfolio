import { Icons } from "@/components/icons";
import {
  AwardIcon,
  Code2Icon,
  ContactIcon,
  GraduationCapIcon,
  NotebookIcon,
  UserIcon,
  WrenchIcon,
} from "lucide-react";

export const DATA = {
  name: "Mohammed Ajas Basha",
  initials: "MAB",
  // This local URL is intentionally temporary until a production portfolio URL is available.
  url: "http://localhost:3000",
  description: "Cloud & DevOps Engineer",
  summary:
    "Computer Science graduate with hands-on project experience in building cloud-based applications using AWS, Terraform, Docker, Kubernetes, and Jenkins. Developed serverless and containerized solutions through academic and personal projects while building strong foundations in Linux, networking, infrastructure automation, CI/CD, and cloud operations. Familiar with Infrastructure as Code (IaC), CI/CD pipelines, container orchestration, and system troubleshooting. Seeking an entry-level opportunity in Cloud Support, DevOps, IT Infrastructure, or Systems Administration.",
  avatarUrl: "/Formal Attire.jpg",
  heroTechnologies: ["AWS", "Terraform", "Docker", "Kubernetes", "Jenkins", "Linux"],
  skills: [
    {
      category: "Cloud Technologies",
      items: ["AWS", "EC2", "IAM", "S3", "VPC", "EKS", "ECR", "Lambda", "API Gateway", "Cognito", "Amazon Comprehend"],
    },
    {
      category: "DevOps & Infrastructure",
      items: ["Terraform", "Docker", "Kubernetes", "Jenkins", "CI/CD"],
    },
    {
      category: "Operating Systems & Networking",
      items: ["Linux (Ubuntu)", "Windows", "TCP/IP", "DNS", "HTTP/HTTPS", "SSH", "Infrastructure Monitoring", "Log Monitoring"],
    },
    {
      category: "Programming Languages",
      items: ["Java", "C++", "SQL"],
    },
    {
      category: "Development Tools",
      items: ["Git", "GitHub", "VS Code", "Postman", "Bash"],
    },
  ],
  navbar: [
    { href: "#about", icon: UserIcon, label: "About" },
    { href: "#skills", icon: WrenchIcon, label: "Skills" },
    { href: "#projects", icon: Code2Icon, label: "Projects" },
    { href: "#certifications", icon: AwardIcon, label: "Certifications" },
    { href: "#education", icon: GraduationCapIcon, label: "Education" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
    { href: "#contact", icon: ContactIcon, label: "Contact" },
  ],
  contact: {
    email: "sammohammed2003@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/2003Mohammed",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/mohammeda2003",
        icon: Icons.linkedin,
        navbar: true,
      },
      Email: {
        name: "Email",
        url: "mailto:sammohammed2003@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },
  education: [
    {
      school: "Lovely Professional University",
      href: "https://drive.google.com/file/d/13CDJTSG-5yFEEcrCwUb-lFoMAfVvNPX4/view?usp=sharing",
      degree: "Bachelor of Technology (B.Tech) in Computer Science and Engineering",
      location: "Punjab, India",
      logoUrl: "/lpu-sae-india-collegiate-club-seeklogo.png",
      start: "July 2021",
      end: "July 2025",
    },
  ],
  projects: [
    {
      title: "3-Tier Application Deployment on AWS",
      href: "https://github.com/2003Mohammed/3-tier-app-on-aws-eks",
      dates: "2026",
      description:
        "Built and deployed a three-tier application using React, Node.js, and MongoDB with AWS cloud services and Infrastructure as Code using Terraform.\n\nContainerized frontend and backend components using Docker and managed application deployments using Kubernetes orchestration.\n\nConfigured cloud infrastructure components and authentication mechanisms to enable secure application deployment and resource management.\n\nDemonstrated an end-to-end workflow covering infrastructure provisioning, containerization, and cloud application deployment.",
      technologies: ["Terraform", "Docker", "Kubernetes", "Amazon EKS", "Amazon ECR", "React", "Node.js", "MongoDB"],
      links: [
        {
          type: "View on GitHub",
          href: "https://github.com/2003Mohammed/3-tier-app-on-aws-eks",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/3 tier application on AWS EKS architecutre .png",
    },
    {
      title: "PhishNet – Cloud-Based Email & URL Phishing Detector",
      href: "https://github.com/2003Mohammed/PhishNet",
      dates: "2025",
      description:
        "Developed a serverless phishing detection application to analyze URLs and email content using AWS cloud services.\n\nIntegrated Amazon Comprehend for NLP-based analysis and implemented secure user authentication using Amazon Cognito.\n\nApplied serverless architecture concepts to build a cloud-based security application.\n\nDesigned the solution to process unstructured email data while applying cloud security and automation concepts.",
      technologies: ["AWS Lambda", "API Gateway", "Amazon Cognito", "Amazon Comprehend"],
      links: [
        {
          type: "View on GitHub",
          href: "https://github.com/2003Mohammed/PhishNet",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/Phisnet architecture.png",
    },
    {
      title: "Jenkins Setup on CentOS / RHEL",
      href: "https://github.com/2003Mohammed/jenkins-centos-setup",
      dates: "2025",
      description:
        "Configured Jenkins on CentOS/RHEL-based Linux systems, including installation with YUM/RPM, port customization, admin setup, and plugin installation.\n\nCreated a sample Freestyle job connected to a Git repository, with periodic polling and shell command execution in the workspace.\n\nDocumented the installation and setup process with screenshots and a step-by-step guide.",
      technologies: ["Jenkins", "CentOS / RHEL", "Git", "Shell"],
      links: [
        {
          type: "View on GitHub",
          href: "https://github.com/2003Mohammed/jenkins-centos-setup",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/Configuring-the-build.png",
    },
    {
      title: "AlgoViz – Algorithm & Data Structure Visualizer",
      href: "https://algoviz-lab.vercel.app",
      dates: "2025",
      description:
        "Developed an interactive web application to visualize fundamental data structures and algorithms for learning purposes.\n\nImplemented visualizations for Linked Lists, Stacks, Queues, Sorting algorithms, BFS, and DFS.\n\nAdded step-by-step execution controls and custom input support to improve algorithm understanding.\n\nDeployed the application using Vercel.",
      technologies: ["React", "Vite", "TypeScript", "Tailwind CSS", "Vercel"],
      links: [
        {
          type: "Live Demo",
          href: "https://algoviz-lab.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/Screenshot 2026-05-30 140258.png",
    },
  ],
  certifications: [
    {
      title: "Microsoft Certified: Azure Security Engineer Associate (AZ-500)",
      href: "https://learn.microsoft.com/en-us/users/mohammeda-2520/credentials/90eb97c416f61d77",
      linkLabel: "View Credential",
    },
    {
      title: "Data Structures and Algorithms – GeeksforGeeks",
      href: "https://media.geeksforgeeks.org/courses/certificates/576219ae12d60aeaa8fb6765640e8c76.pdf",
      linkLabel: "View Certificate",
    },
    {
      title: "IBM Essentials – edX",
    },
  ],
} as const;
