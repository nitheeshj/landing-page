const issues = [
  {
    id: 1,
    title: "Deep pothole blocking left lane",
    description: "Large pothole near bus stop causing traffic congestion.",
    category: "Pothole",
    location: "Chennai",
    status: "open",
    likes: 12,
    comments: 2,
    image: "images/pothole.jpeg"
  },
  {
    id: 2,
    title: "Streetlight not working near school",
    description: "Complete darkness at night near school junction.",
    category: "Streetlight",
    location: "Coimbatore",
    status: "progress",
    likes: 8,
    comments: 3,
    image: "images/street-light.jpg"
  }
];

const feed = document.getElementById("issuesFeed");

// load liked issues
const likedIssues = JSON.parse(localStorage.getItem("likedIssues")) || [];

function renderFeed(list) {
  if (list.length === 0) {
    feed.innerHTML = `
      <p class="text-muted">
        No issues reported yet. Be the first to report one.
      </p>
    `;
    return;
  }

  feed.innerHTML = list.map(issue => {
    const isLiked = likedIssues.includes(issue.id);

    return `
      <article class="issue-card">
        <img src="${issue.image}" alt="Issue image">

        <div class="issue-content">
          <h2>${issue.title}</h2>
          <p>${issue.description}</p>

          <div class="meta">
            <span class="category">${issue.category}</span>
            <span>📍 ${issue.location}</span>
            <span class="status ${issue.status}">${issue.status}</span>
          </div>

          <div class="actions">
            <button class="like-btn ${isLiked ? "liked" : ""}" data-id="${issue.id}">
              ❤️ <span>${issue.likes}</span>
            </button>
            <a href="issue.html?id=${issue.id}">💬 ${issue.comments}</a>
            <a href="issue.html?id=${issue.id}">View details →</a>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

renderFeed(issues);

// like handler (event delegation)
document.addEventListener("click", e => {
  const btn = e.target.closest(".like-btn");
  if (!btn) return;

  const issueId = Number(btn.dataset.id);
  if (likedIssues.includes(issueId)) return;

  likedIssues.push(issueId);
  localStorage.setItem("likedIssues", JSON.stringify(likedIssues));

  const span = btn.querySelector("span");
  span.textContent = Number(span.textContent) + 1;

  btn.classList.add("liked");
});
