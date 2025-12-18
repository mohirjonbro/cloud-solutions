import React from "react";
import "./Loyihalar.css";

const stacks = [
  { title: "Backend", items: [".NET", "Java", "Python", "Go", "PHP", "Node.js"] },
  { title: "Frontend", items: ["React", "Angular", "Vue", "WordPress"] },
  { title: "Mobile", items: ["Android", "iOS", "React Native", "Flutter"] },
  { title: "Infrastructure & Networking", items: ["Linux SysAdmin", "DevOps", "Cloud Services"] },
  { title: "Testing & QA", items: ["Manual Testing", "Test Automation"] },
  { title: "Data & Business Intelligence", items: ["DBA", "Data Science", "Data Engineering", "Power BI"] },
  { title: "Digital Marketing", items: ["Social Media Ads", "PPC Campaigns", "SEO", "Creative"] },
  { title: "Product Design", items: ["UI", "UX", "Motion Design"] },
  { title: "Salesforce", items: ["CRM", "Billing", "Service Cloud", "API Development"] },
  { title: "Managed Delivery", items: ["Agile PM", "Cloud App Development", "CI/CD"] },
];

export default function Loyihalar() {
  return (
    <section className="cloud">
      <div className="cloud-container">
        <h2>«CLOUD-SOLUTIONS» TEXNOLOGIYALARI</h2>
        <span className="cloud-line"></span>

        <div className="cloud-grid">
          {stacks.map((stack, i) => (
            <div className="cloud-card" key={i}>
              <h3>{stack.title}</h3>
              <ul>
                {stack.items.map((it, idx) => (
                  <li key={idx}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
