const STORAGE_KEY = "misgegaan-meldingen";

const form = document.getElementById("issue-form");
const list = document.getElementById("issue-list");
const emptyState = document.getElementById("empty-state");
const clearAllButton = document.getElementById("clear-all");

function loadIssues() {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
}

function saveIssues(issues) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(issues));
}

function renderIssues() {
  const issues = loadIssues();
  list.innerHTML = "";

  if (!issues.length) {
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;

  issues.forEach((issue) => {
    const item = document.createElement("li");
    item.className = "issue";

    const createdDate = new Date(issue.createdAt).toLocaleString("nl-NL");

    item.innerHTML = `
      <div class="issue-meta">
        <span><strong>${issue.category}</strong></span>
        <span class="priority-${issue.priority}">${issue.priority}</span>
        <span>${createdDate}</span>
      </div>
      <strong>${issue.title}</strong>
      <p>${issue.description}</p>
    `;

    list.appendChild(item);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const issue = {
    title: form.title.value.trim(),
    category: form.category.value,
    priority: form.priority.value,
    description: form.description.value.trim(),
    createdAt: Date.now(),
  };

  const issues = loadIssues();
  issues.unshift(issue);
  saveIssues(issues);
  form.reset();
  renderIssues();
});

clearAllButton.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  renderIssues();
});

renderIssues();
