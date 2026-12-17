export type Chapter = { n: number; name: string; title: string; color: string };

export const chapters: Chapter[] = [
  { n: 1, name: "Beyond Power BI", title: "Beyond Power BI: The evolving customer journey", color: "#F2C811" },
  { n: 2, name: "Recognizing the opportunity", title: "Recognizing customer challenges and Fabric opportunities", color: "#E77A9A" },
  { n: 3, name: "Microsoft Fabric", title: "Microsoft Fabric: From BI to an end-to-end data platform", color: "#78E5BF" },
  { n: 4, name: "Transforming the data strategy", title: "Transforming the data strategy", color: "#46C8DC" },
  { n: 5, name: "Beyond dashboards", title: "Beyond dashboards: Copilot, Data Agents and AI", color: "#9472C9" },
  { n: 6, name: "Getting started", title: "Getting started: Licensing, capacity, trials and migration", color: "#4598D0" },
  { n: 7, name: "The partner opportunity", title: "The partner opportunity: AI-assisted delivery", color: "#D675B1" },
];

/** title, chapter (1-7), beats (1 = the scene builds fully on entry) */
export const scenes: { title: string; chapter: number; beats: number }[] = [
  { title: "Beyond Power BI: Unlocking the Microsoft Fabric Opportunity", chapter: 1, beats: 1 },
  { title: "What if your next Fabric customer is already your Power BI customer?", chapter: 1, beats: 1 },
  { title: "Meet Northstar: A typical Power BI customer", chapter: 1, beats: 1 },
  { title: "As the business grows, its data needs evolve", chapter: 1, beats: 1 },
  { title: "When reporting becomes more complicated than it should be", chapter: 2, beats: 1 },
  { title: "Different reports, different numbers: Which one is correct?", chapter: 2, beats: 3 },
  { title: "Recognizing the warning signs", chapter: 2, beats: 1 },
  { title: "When is a customer ready for Microsoft Fabric?", chapter: 2, beats: 1 },
  { title: "You don't need to be an enterprise to need Fabric", chapter: 2, beats: 1 },
  { title: "What exactly is Microsoft Fabric?", chapter: 3, beats: 1 },
  { title: "One platform. The entire data and analytics lifecycle.", chapter: 3, beats: 1 },
  { title: "Power BI isn't going away. It's becoming part of something bigger.", chapter: 3, beats: 1 },
  { title: "From a reporting strategy to a data strategy", chapter: 4, beats: 2 },
  { title: "OneLake: A shared foundation for your business data", chapter: 4, beats: 1 },
  { title: "From raw data to business-ready data", chapter: 4, beats: 1 },
  { title: "Better dashboards don't fix bad data", chapter: 4, beats: 3 },
  { title: "Building a foundation you can trust, reuse and scale", chapter: 4, beats: 1 },
  { title: "What if your employees could simply talk to their data?", chapter: 5, beats: 1 },
  { title: "Unlocking Copilot in Power BI", chapter: 5, beats: 1 },
  { title: "Fabric Data Agent: Your business data, one conversation away", chapter: 5, beats: 1 },
  { title: "Fabric as the foundation for your AI strategy", chapter: 5, beats: 1 },
  { title: "Understanding Fabric capacity", chapter: 6, beats: 1 },
  { title: "What happens to your existing Power BI licenses?", chapter: 6, beats: 3 },
  { title: "Starting small and scaling with your customer", chapter: 6, beats: 1 },
  { title: "Try before you buy: The Microsoft Fabric trial", chapter: 6, beats: 1 },
  { title: "Moving to Fabric doesn't mean starting over", chapter: 6, beats: 1 },
  { title: "From Power BI reseller to data and AI partner", chapter: 7, beats: 1 },
  { title: "The opportunity is there. But what about the skills?", chapter: 7, beats: 1 },
  { title: "AI is changing how we build data solutions", chapter: 7, beats: 1 },
  { title: "Connecting AI to Microsoft Fabric: MCP and skills", chapter: 7, beats: 4 },
  { title: "Live demonstration: From a business requirement to a Fabric solution", chapter: 7, beats: 3 },
];

export const TOTAL = scenes.length;
