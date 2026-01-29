const input = document.getElementById("searchInput");
const btn = document.getElementById("searchBtn");

const avatar = document.getElementById("avatar");
const nameEl = document.getElementById("name");
const joined = document.getElementById("joined");
const bio = document.getElementById("bio");
const repos = document.getElementById("repos");
const followers = document.getElementById("followers");
const following = document.getElementById("following");
const locationEl = document.getElementById("location");
const blog = document.getElementById("blog");
const twitter = document.getElementById("twitter");
const company = document.getElementById("company");

btn.addEventListener("click", loadUser);
input.addEventListener("keydown", e => {
  if (e.key === "Enter") loadUser();
});

function loadUser() {
  const username = input.value.trim();
  if (!username) return;

  fetch(`https://api.github.com/users/${username}`)
    .then(res => {
      if (!res.ok) throw new Error("User not found");
      return res.json();
    })
    .then(data => {
      avatar.src = data.avatar_url;

      nameEl.textContent = data.name ? data.name : data.login;

      joined.textContent =
        "Joined " +
        new Date(data.created_at).toLocaleDateString("en-US", {
          day: "2-digit",
          month: "short",
          year: "numeric"
        });

      bio.textContent = data.bio ? data.bio : "This profile has no bio";

      repos.textContent = data.public_repos;
      followers.textContent = data.followers;
      following.textContent = data.following;

      locationEl.textContent = data.location || "Not Available";

      if (data.blog) {
        blog.textContent = data.blog;
        blog.href = data.blog;
      } else {
        blog.textContent = "Not Available";
        blog.removeAttribute("href");
      }

      twitter.textContent = data.twitter_username
        ? "@" + data.twitter_username
        : "Not Available";

      company.textContent = data.company || "Not Available";
    })
    .catch(err => {
      alert("User not found");
      console.error(err);
    });
}



const darkTheme = document.getElementById("darkTheme");

// загрузка темы
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark_theme");
  darkTheme.classList.remove("fa-moon");
  darkTheme.classList.add("fa-sun");
}

darkTheme.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark_theme");

  if (isDark) {
    darkTheme.classList.remove("fa-moon");
    darkTheme.classList.add("fa-sun");
    localStorage.setItem("theme", "dark");
  } else {
    darkTheme.classList.add("fa-moon");
    darkTheme.classList.remove("fa-sun");
    localStorage.setItem("theme", "light");
  }
});
