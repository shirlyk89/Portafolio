// Datos del portafolio
const technologies = [
  { name: "Python", icon: "file-code-2", color: "c-yellow" },
  { name: "HTML", icon: "code-2", color: "c-orange" },
  { name: "CSS", icon: "layers", color: "c-sky" },
  { name: "JavaScript", icon: "file-code-2", color: "c-yellow2" },
  { name: "Java", icon: "coffee", color: "c-rose" },
  { name: "Git", icon: "git-branch", color: "c-orange2" },
];

const flowSteps = [
  { icon: "database", label: "Diseño de\nBD" },
  { icon: "layers", label: "Tablas y\nrelaciones" },
  { icon: "check-circle-2", label: "Validaciones" },
  { icon: "file-code-2", label: "Consultas\nSQL" },
];

const goals = [
  "Participar en proyectos con impacto social.",
  "Continuar aprendiendo hasta alcanzar un nivel senior.",
  "Trabajar con una empresa de tecnología en el exterior.",
  "Crear un sistema de software escalable a gran escala.",
];

const certifications = [
  { title: "Diploma de Bachiller", issuer: "Educación secundaria", file: "certificados/diploma-bachiller.pdf", short: "BC" },
  { title: "Certificación Coursera", issuer: "Coursera", file: "certificados/coursera.pdf", short: "C" },
  { title: "Heyes English — Inglés B2", issuer: "Heyes English", file: "certificados/heyes-english.pdf", short: "EN" },
];

const services = [
  { icon: "code-2", title: "Desarrollo de aplicaciones web" },
  { icon: "database", title: "Diseño y gestión de bases de datos (SQL)" },
  { icon: "workflow", title: "Automatización de procesos con n8n" },
  { icon: "git-branch", title: "Integración de APIs y flujos de trabajo" },
  { icon: "layers", title: "Optimización y organización de información" },
];

// Render
const techGrid = document.getElementById("tech-grid");
technologies.forEach(t => {
  const el = document.createElement("div");
  el.className = "tech-item";
  el.innerHTML = `<i data-lucide="${t.icon}" class="${t.color}"></i><span>${t.name}</span>`;
  techGrid.appendChild(el);
});
const n8n = document.createElement("div");
n8n.className = "tech-n8n";
n8n.innerHTML = `<i data-lucide="workflow"></i><div><p>n8n</p><p class="xs">Automatización</p></div>`;
techGrid.appendChild(n8n);

const flow = document.getElementById("flow");
flowSteps.forEach((s, i) => {
  const step = document.createElement("div");
  step.className = "flow-step";
  step.innerHTML = `<i data-lucide="${s.icon}"></i><span>${s.label}</span>`;
  flow.appendChild(step);
  if (i < flowSteps.length - 1) {
    const sep = document.createElement("span");
    sep.className = "flow-sep";
    sep.textContent = "···";
    flow.appendChild(sep);
  }
});

const goalsEl = document.getElementById("goals");
goals.forEach(g => {
  const li = document.createElement("li");
  li.innerHTML = `<i data-lucide="check-circle-2"></i><span>${g}</span>`;
  goalsEl.appendChild(li);
});

const certsEl = document.getElementById("certs");
certifications.forEach(c => {
  const li = document.createElement("li");
  li.innerHTML = `
    <a class="cert-item" href="${c.file}" target="_blank" rel="noopener">
      <div class="cert-badge">${c.short}</div>
      <div class="cert-info">
        <p class="title">${c.title}</p>
        <p class="issuer">${c.issuer}</p>
      </div>
      <i data-lucide="file-text" class="file-ico"></i>
    </a>`;
  certsEl.appendChild(li);
});

const servicesEl = document.getElementById("services");
services.forEach(s => {
  const li = document.createElement("li");
  li.innerHTML = `<i data-lucide="${s.icon}"></i><span>${s.title}</span>`;
  servicesEl.appendChild(li);
});

document.getElementById("year").textContent = new Date().getFullYear();

// Inicializar iconos Lucide
if (window.lucide) lucide.createIcons();
