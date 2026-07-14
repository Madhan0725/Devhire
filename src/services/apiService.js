import axios from 'axios';

// While we install axios, we will use a mocked client wrapper for all AI/Resume operations
// to guarantee response stability and prevent key errors or backend requirements.

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const apiService = {
  // Simulate Axios request to AI resume grader
  gradeResume: async (resumeData) => {
    await sleep(1500); // simulate API call latency
    
    // Calculate mock ATS score based on skills count
    const skillsCount = resumeData.skills ? resumeData.skills.length : 0;
    const baseScore = 65;
    const computedScore = Math.min(98, baseScore + (skillsCount * 3));
    
    const missingSkills = [
      'GraphQL',
      'Docker',
      'System Design (Scale)',
      'CI/CD Pipelines',
      'Webpack / Vite Config'
    ].filter(skill => !resumeData.skills?.includes(skill));

    return {
      score: computedScore,
      strength: computedScore > 85 ? 'Strong' : computedScore > 70 ? 'Good' : 'Needs Improvement',
      atsCompatibility: Math.min(95, computedScore - 2),
      suggestions: [
        {
          id: 's-1',
          type: 'Skills',
          text: `Add missing key industry skills: ${missingSkills.slice(0, 3).join(', ')}.`
        },
        {
          id: 's-2',
          type: 'Experience',
          text: 'Quantify achievements in your TechCorp Solutions role. Use statements like "Boosted conversion rate by 14%" instead of "Worked on UI components".'
        },
        {
          id: 's-3',
          type: 'Formatting',
          text: 'Ensure contact details (GitHub, LinkedIn) are prominent in the header.'
        }
      ]
    };
  },

  // Mock AI Career Coach recommendations
  getAICoachAdvice: async (role, skills) => {
    await sleep(1200);
    return {
      review: "Your profile is highly competitive for Mid-Level Frontend roles, but requires a focus on full-stack architecture or system performance to transition to Senior roles.",
      interviewTips: [
        "Be ready to explain React Fiber rendering reconciliation loops in depth.",
        "Razorpay and CRED prioritize pixel-perfect UI. Brush up on your CSS layout engine and performance metrics (LCP, FID)."
      ],
      skillSuggestions: ["Redis", "Docker", "Next.js App Router Server Actions", "TypeScript Utility Types"],
      roadmap: [
        { phase: "Month 1", title: "Master TypeScript Advanced Types", desc: "Understand generics, mapped types, conditional types, and brand types." },
        { phase: "Month 2", title: "System Design & Caching", desc: "Learn system design, CDN configurations, and serverless edge databases." },
        { phase: "Month 3", title: "CI/CD & Testing", desc: "Gain experience with Cypress, Playwright, GitHub Actions, and containerization." }
      ],
      weakAreas: [
        "Database optimization (SQL queries)",
        "End-to-End browser automation testing",
        "Webpack bundle optimization"
      ],
      recommendedTech: ["Next.js 15", "Tailwind CSS v4", "Playwright", "Docker", "PostgreSQL"],
      learningPlan: "Focus 4 hours/week on coding challenges (hard level) and read Vercel's engineering blogs on edge networking and font optimizations."
    };
  }
};
