const projects = {
  churn: {
    kicker: "DATA ENGINEERING · PROJECT 01",
    title: "Soft-Churn Customer Analysis",
    description: "A training project focused on identifying customers who may be drifting away before they fully churn. The goal is to turn customer activity and engagement data into signals that can support proactive retention.",
    points: ["Prepare and inspect customer-level data for analysis.", "Identify soft-churn indicators using the business rules defined for the project.", "Group or segment customers to make retention insights easier to interpret.", "Present findings that could help a business prioritize customer engagement."],
    tech: ["Customer Data", "Data Cleaning", "Segmentation", "Analytics"]
  },
  retail: {
    kicker: "BIG DATA ANALYTICS · PROJECT 02",
    title: "Large-Scale Retail KPI Analytics",
    description: "A large-data training project in which a very large dataset is filtered and processed to produce business-facing KPIs. The outputs include product rankings by segment and product rankings by revenue.",
    points: ["Filter large volumes of records to the relevant business scope.", "Aggregate sales and revenue metrics for analysis.", "Calculate top 10 products by segment.", "Calculate top 10 products by revenue and prepare clear KPI outputs."],
    tech: ["Large-Scale Data Processing", "Filtering", "Aggregations", "Ranking", "KPI Reporting"]
  },
  cinema: {
    kicker: "SOFTWARE DEVELOPMENT · PROJECT 03",
    title: "InfyCinema",
    description: "An online movie ticket booking system concept inspired by cinema-booking platforms, covering movie discovery and a user-friendly booking flow.",
    points: ["Browse available films and show details.", "Choose seats through an interactive booking experience.", "Organize the application into backend and frontend components."],
    tech: ["Java", "Spring Boot", "React", "HSQL", "Microservices"]
  },
  assistant: {
    kicker: "AI & AUTOMATION · PROJECT 04",
    title: "Virtual Assistant",
    description: "A Python-based voice assistant experiment that explores speech-driven interaction and desktop/web automation.",
    points: ["Capture voice commands using speech recognition.", "Connect commands to useful actions such as web search.", "Explore hands-free automation workflows."],
    tech: ["Python", "Speech Recognition", "Automation"]
  },
  sharing: {
    kicker: "NETWORKING · PROJECT 05",
    title: "File Sharing App",
    description: "A peer-to-peer file transfer application concept inspired by lightweight file-sharing tools.",
    points: ["Explore direct file transfer between peers.", "Apply networking concepts to a practical application.", "Focus on a simple transfer flow without relying on a large external platform."],
    tech: ["Python", "Networking", "File Transfer"]
  }
};

const skillSets = {
  languages: {title:"Languages", skills:[["Ja","Java","Object-oriented programming"],["TS","TypeScript","Typed JavaScript"],["JS","JavaScript","Web interactivity"],["SQL","SQL","Data querying"],["Py","Python","Data & scripting"]]},
  backend: {title:"Backend & Frameworks", skills:[["SB","Spring Boot","Java backend framework"],["Ja","Java","Backend development"],["API","REST APIs","Service integration"],["MV","Maven","Build & dependency management"],["MS","Microservices","Distributed application concepts"]]},
  frontend: {title:"Frontend", skills:[["NG","Angular","Frontend framework"],["TS","TypeScript","Typed JavaScript"],["JS","JavaScript","Web interactivity"],["HTML","HTML","Web page structure"],["CSS","CSS","Styling & layouts"]]},
  database: {title:"Databases", skills:[["My","MySQL","Relational database"],["HS","HSQL","Relational database"],["MS","Microsoft SQL Server","Relational database"],["PL","PL/SQL","Oracle database programming"]]},
  tools: {title:"Tools & Concepts", skills:[["Git","Git","Version control"],["SQ","SonarQube","Code quality analysis"],["MV","Maven","Build & dependency management"],["API","REST APIs","Service integration"]]}
};

const skillCards = document.getElementById("skill-cards");
const skillTitle = document.getElementById("skill-title");
const skillCount = document.getElementById("skill-count");
function renderSkills(key) {
  const group = skillSets[key];
  skillTitle.textContent = group.title;
  skillCount.textContent = `${String(group.skills.length).padStart(2,"0")} SKILLS`;
  skillCards.innerHTML = group.skills.map(([symbol,name,desc]) => `<div class="skill-card fade-in"><span class="skill-symbol">${symbol}</span><b>${name}</b><small>${desc}</small></div>`).join("");
}
renderSkills("backend");

document.querySelectorAll(".skill-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".skill-tab").forEach(t => {t.classList.remove("active"); t.setAttribute("aria-selected","false");});
    tab.classList.add("active"); tab.setAttribute("aria-selected","true");
    renderSkills(tab.dataset.skill);
  });
});

document.querySelectorAll(".category").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".category").forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".project-card").forEach(card => card.hidden = filter !== "all" && card.dataset.type !== filter);
  });
});

const modal = document.getElementById("project-modal");
document.querySelectorAll(".details-button").forEach(button => {
  button.addEventListener("click", () => {
    const p = projects[button.dataset.project];
    document.getElementById("modal-kicker").textContent = p.kicker;
    document.getElementById("modal-title").textContent = p.title;
    document.getElementById("modal-description").textContent = p.description;
    document.getElementById("modal-points").innerHTML = p.points.map(point => `<li>${point}</li>`).join("");
    document.getElementById("modal-tech").innerHTML = p.tech.map(tech => `<span>${tech}</span>`).join("");
    modal.showModal();
  });
});
document.querySelector(".modal-close").addEventListener("click", () => modal.close());
modal.addEventListener("click", event => { if (event.target === modal) modal.close(); });

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".topnav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open"); menuToggle.setAttribute("aria-expanded","false");
}));
document.getElementById("year").textContent = new Date().getFullYear();
