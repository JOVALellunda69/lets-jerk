const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

// Refresh public profile counts from GitHub. The site still works if the API is unavailable.
async function loadGitHubStats() {
  try {
    const response = await fetch("https://api.github.com/users/JOVALellunda69");
    if (!response.ok) throw new Error("GitHub profile API unavailable");
    const user = await response.json();
    document.getElementById("repos").textContent = user.public_repos ?? 0;
    document.getElementById("followers").textContent = user.followers ?? 0;
    document.getElementById("following").textContent = user.following ?? 0;
    const reposResponse = await fetch("https://api.github.com/users/JOVALellunda69/repos?per_page=100");
    if (reposResponse.ok) {
      const repos = await reposResponse.json();
      const stars = repos.reduce((total, repo) => total + (repo.stargazers_count || 0), 0);
      document.getElementById("stars").textContent = stars;
    }
  } catch (error) {
    console.info("Showing the profile counts saved when this portfolio was prepared.");
  }
}
loadGitHubStats();