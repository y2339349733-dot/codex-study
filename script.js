const cases = [
  {
    title: "Aural Grid",
    desc: "以秩序网格和轻材质构建音乐节品牌系统，适合展示完整 VI、海报和延展物料。",
    role: "Art Direction",
    type: "Identity System",
  },
  {
    title: "Clear Bank",
    desc: "为金融科技产品设计低噪声界面语言，强调信息密度、可信度和舒适的阅读节奏。",
    role: "UI Direction",
    type: "Interface Design",
  },
  {
    title: "Paper Moon",
    desc: "围绕纸张、留白和版面张力建立编辑视觉，可替换为杂志、画册或展览物料案例。",
    role: "Editorial",
    type: "Print System",
  },
];

const title = document.querySelector("#case-title");
const desc = document.querySelector("#case-desc");
const card = document.querySelector(".project-card");
const role = document.querySelector(".floating-note strong");
const items = document.querySelectorAll(".work-item");

items.forEach((item) => {
  item.addEventListener("click", () => {
    const index = Number(item.dataset.index);
    const current = cases[index];

    items.forEach((button) => button.classList.remove("is-active"));
    item.classList.add("is-active");

    title.textContent = current.title;
    desc.textContent = current.desc;
    role.textContent = current.role;
    card.innerHTML = `
      <span>${String(index + 1).padStart(2, "0")}</span>
      <strong>${current.title}</strong>
      <small>${current.type}</small>
    `;
  });
});
