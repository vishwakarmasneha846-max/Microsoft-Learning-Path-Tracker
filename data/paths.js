const learningPaths = {

    cloud: {
        id: "cloud",
        name: "Cloud",
        icon: "☁️",
        description:
            "Build foundational Azure and cloud infrastructure skills.",

        steps: [

            {
                id: "cloud-concepts",
                title: "Describe cloud concepts",
                type: "Microsoft Learn Learning Path",
                duration: "56 min",
                prerequisite: null,
                url: "https://learn.microsoft.com/en-us/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/"
            },

            {
                id: "azure-architecture",
                title: "Describe Azure architecture and services",
                type: "Microsoft Learn Learning Path",
                duration: "2 hr 48 min",
                prerequisite: "cloud-concepts",
                url: "https://learn.microsoft.com/en-us/training/paths/azure-fundamentals-describe-azure-architecture-services/"
            },

            {
                id: "azure-management",
                title: "Describe Azure management and governance",
                type: "Microsoft Learn Learning Path",
                duration: "1 hr 21 min",
                prerequisite: "azure-architecture",
                url: "https://learn.microsoft.com/en-us/training/paths/describe-azure-management-governance/"
            },

            {
                id: "azure-guided-projects",
                title: "Apply Azure skills in guided projects",
                type: "Microsoft Learn Learning Path",
                duration: "5 hr 8 min",
                prerequisite: "azure-management",
                url: "https://learn.microsoft.com/en-us/training/paths/introduction-cloud-infrastructure-apply-azure-skills-guided-projects/"
            },

            {
                id: "azure-fundamentals",
                title: "Microsoft Certified: Azure Fundamentals",
                type: "Microsoft Certification • AZ-900",
                duration: "Certification",
                prerequisite: "azure-guided-projects",
                url: "https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/"
            }

        ]
    },

ai: {
    id: "ai",
    name: "AI & Data",
    icon: "🤖",
    description:
        "Build foundational AI skills and prepare for Azure AI Fundamentals.",

    steps: [

        {
            id: "ai-concepts",
            title: "AI concepts for developers and technology professionals",
            type: "Microsoft Learn Learning Path",
            duration: "7 modules",
            prerequisite: null,
            url: "https://learn.microsoft.com/en-us/training/paths/ai-concepts/"
        },

        {
            id: "ai-applications-agents",
            title: "Get started with AI applications and agents on Azure",
            type: "Microsoft Learn Learning Path",
            duration: "7 modules",
            prerequisite: "ai-concepts",
            url: "https://learn.microsoft.com/en-us/training/paths/get-started-ai-apps-agents/"
        },

        {
            id: "azure-ai-fundamentals",
            title: "Microsoft Certified: Azure AI Fundamentals",
            type: "Microsoft Certification • AI-901",
            duration: "Certification",
            prerequisite: "ai-applications-agents",
            url: "https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-fundamentals/"
        }

    ]
},
    security: {
    id: "security",
    name: "Security",
    icon: "🔐",
    description:
        "Build foundational security, compliance, and identity knowledge for SC-900.",

    steps: [

        {
            id: "security-concepts",
            title: "Introduction to security, compliance, and identity concepts",
            type: "Microsoft Learn Learning Path",
            duration: "1 hr 37 min",
            prerequisite: null,
            url: "https://learn.microsoft.com/en-us/training/paths/describe-concepts-of-security-compliance-identity/"
        },

        {
            id: "entra",
            title: "Introduction to Microsoft Entra",
            type: "Microsoft Learn Learning Path",
            duration: "2 hr 59 min",
            prerequisite: "security-concepts",
            url: "https://learn.microsoft.com/en-us/training/paths/describe-capabilities-of-microsoft-identity-access/"
        },

        {
            id: "security-solutions",
            title: "Introduction to Microsoft security solutions",
            type: "Microsoft Learn Learning Path",
            duration: "3 hr 49 min",
            prerequisite: "entra",
            url: "https://learn.microsoft.com/en-us/training/paths/describe-capabilities-of-microsoft-security-solutions/"
        },

        {
            id: "purview",
            title: "Introduction to Microsoft Purview and Microsoft's privacy principles",
            type: "Microsoft Learn Learning Path",
            duration: "2 hr 20 min",
            prerequisite: "security-solutions",
            url: "https://learn.microsoft.com/en-us/training/paths/describe-capabilities-of-microsoft-compliance-solutions/"
        },

        {
            id: "sc-900",
            title: "Microsoft Certified: Security, Compliance, and Identity Fundamentals",
            type: "Microsoft Certification • SC-900",
            duration: "Certification",
            prerequisite: "purview",
            url: "https://learn.microsoft.com/en-us/credentials/certifications/security-compliance-and-identity-fundamentals/"
        }

    ]
},
}