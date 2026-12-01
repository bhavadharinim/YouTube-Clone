
const videos = [
  {
    id: "qz0aGYrrlhU",
    title: "HTML Tutorial for Beginners",
    channel: "Programming Academy",
    category: "Education",
    views: "120K views",
    time: "2 days ago",
    duration: "18:25",
    subscribers: "85K subscribers",
    description: "Learn HTML step by step with this beginner-friendly tutorial.",
    avatar: "P"
  },
  {
    id: "W6NZfCO5SIk",
    title: "JavaScript Full Course for Beginners",
    channel: "Code With Me",
    category: "Education",
    views: "250K views",
    time: "1 week ago",
    duration: "22:15",
    subscribers: "120K subscribers",
    description: "Start learning JavaScript and understand the basics of programming.",
    avatar: "C"
  },
  {
    id: "kUMe1FH4CHE",
    title: "CSS Complete Tutorial",
    channel: "Web Design Hub",
    category: "Technology",
    views: "90K views",
    time: "3 days ago",
    duration: "15:40",
    subscribers: "65K subscribers",
    description: "Learn how to style websites using CSS.",
    avatar: "W"
  },
  {
    id: "jfKfPfyJRdk",
    title: "Relaxing Music and Chill Beats",
    channel: "Music World",
    category: "Music",
    views: "2M views",
    time: "1 month ago",
    duration: "Live",
    subscribers: "500K subscribers",
    description: "Enjoy a relaxing music stream.",
    avatar: "M"
  },
  {
    id: "LXb3EKWsInQ",
    title: "Gaming Highlights",
    channel: "Game Zone",
    category: "Gaming",
    views: "180K views",
    time: "5 days ago",
    duration: "12:30",
    subscribers: "90K subscribers",
    description: "Watch exciting gaming highlights.",
    avatar: "G"
  },
  {
    id: "aircAruvnKk",
    title: "How Computers Work",
    channel: "Tech World",
    category: "Technology",
    views: "75K views",
    time: "2 weeks ago",
    duration: "20:10",
    subscribers: "40K subscribers",
    description: "Explore the basics of computer science and technology.",
    avatar: "T"
  },
  {
    id: "5qap5aO4i9A",
    title: "Study Music for Concentration",
    channel: "Study Beats",
    category: "Music",
    views: "800K views",
    time: "3 weeks ago",
    duration: "1:00:00",
    subscribers: "200K subscribers",
    description: "Background music for studying and focusing.",
    avatar: "S"
  },
  {
    id: "PkZNo7MFNFg",
    title: "Learn JavaScript in One Video",
    channel: "Code School",
    category: "Education",
    views: "500K views",
    time: "1 month ago",
    duration: "3:26:00",
    subscribers: "300K subscribers",
    description: "A complete introduction to JavaScript.",
    avatar: "C"
  },
  {
    id: "ysz5S6PUM-U",
    title: "Creative Video Editing",
    channel: "Creative Studio",
    category: "Technology",
    views: "60K views",
    time: "6 days ago",
    duration: "14:20",
    subscribers: "30K subscribers",
    description: "Explore creative video editing techniques.",
    avatar: "C"
  }
];

const categories = [
  "All", "Music", "Education", "Technology", "Gaming", "Entertainment"
];

const grid = document.getElementById("videoGrid");
const homePage = document.getElementById("homePage");
const watchPage = document.getElementById("watchPage");

let currentVideo = null;
let currentCategory = "All";
let currentPage = "home";

let likedVideos = JSON.parse(
  localStorage.getItem("likedVideos") || "[]"
);

let savedVideos = JSON.parse(
  localStorage.getItem("savedVideos") || "[]"
);

let historyVideos = JSON.parse(
  localStorage.getItem("historyVideos") || "[]"
);

let subscriptions = JSON.parse(
  localStorage.getItem("subscriptions") || "[]"
);

// Create category buttons
function createCategories() {
  const bar = document.getElementById("categoryBar");
  bar.innerHTML = "";

  categories.forEach(category => {
    const button = document.createElement("button");
    button.className =
      "category-btn" + (category === currentCategory ? " active" : "");
    button.textContent = category;

    button.addEventListener("click", () => {
      currentCategory = category;
      currentPage = "home";
      updatePage();
    });

    bar.appendChild(button);
  });
}

// Display video cards
function displayVideos(list) {
  grid.innerHTML = "";

  if (list.length === 0) {
    grid.innerHTML = "<p>No videos found.</p>";
    return;
  }

  list.forEach(video => {
    const card = document.createElement("article");
    card.className = "video-card";

    card.innerHTML = `
      <div class="thumbnail-wrap">
        <img class="thumbnail"
          src="https://img.youtube.com/vi/${video.id}/hqdefault.jpg"
          alt="${video.title}">
        <span class="duration">${video.duration}</span>
      </div>

      <div class="video-details">
        <div class="video-channel-avatar">${video.avatar}</div>
        <div class="video-text">
          <h3>${video.title}</h3>
          <p>${video.channel}</p>
          <p>${video.views} • ${video.time}</p>
        </div>
      </div>
    `;

    card.addEventListener("click", () => playVideo(video.id));
    grid.appendChild(card);
  });
}

// Search videos
document.getElementById("searchForm").addEventListener("submit", event => {
  event.preventDefault();

  const search = document.getElementById("searchInput")
    .value.toLowerCase().trim();

  currentPage = "home";

  const results = videos.filter(video =>
    video.title.toLowerCase().includes(search) ||
    video.channel.toLowerCase().includes(search) ||
    video.category.toLowerCase().includes(search)
  );

  document.getElementById("sectionHeading").textContent =
    search ? `Search results for "${search}"` : "Recommended videos";

  homePage.classList.remove("hidden");
  watchPage.classList.add("hidden");
  displayVideos(results);
});

// Play selected video
function playVideo(id) {
  currentVideo = videos.find(video => video.id === id);

  if (!currentVideo) return;

  homePage.classList.add("hidden");
  watchPage.classList.remove("hidden");

  document.getElementById("playerBox").innerHTML = `
    <iframe
      src="https://www.youtube.com/embed/${currentVideo.id}?autoplay=1"
      title="${currentVideo.title}"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerpolicy="strict-origin-when-cross-origin"
      allowfullscreen>
    </iframe>
  `;

  document.getElementById("watchTitle").textContent =
    currentVideo.title;

  document.getElementById("watchChannel").textContent =
    currentVideo.channel;

  document.getElementById("watchSubscribers").textContent =
    currentVideo.subscribers;

  document.getElementById("channelAvatar").textContent =
    currentVideo.avatar;

  document.getElementById("watchDescription").textContent =
    currentVideo.description + " • " + currentVideo.views;

  updateLikeButton();
  updateSaveButton();
  updateSubscribeButton();
  showComments();
  showRecommendations();

  historyVideos = [
    id,
    ...historyVideos.filter(item => item !== id)
  ];

  localStorage.setItem("historyVideos", JSON.stringify(historyVideos));
}

// Like button
document.getElementById("likeBtn").addEventListener("click", () => {
  if (!currentVideo) return;

  if (likedVideos.includes(currentVideo.id)) {
    likedVideos = likedVideos.filter(id => id !== currentVideo.id);
  } else {
    likedVideos.push(currentVideo.id);
  }

  localStorage.setItem("likedVideos", JSON.stringify(likedVideos));
  updateLikeButton();
});

function updateLikeButton() {
  const liked = likedVideos.includes(currentVideo.id);

  document.getElementById("likeBtn").classList.toggle("active", liked);
  document.getElementById("likeCount").textContent =
    liked ? "Liked" : "Like";
}

// Save video
document.getElementById("saveBtn").addEventListener("click", () => {
  if (!currentVideo) return;

  if (savedVideos.includes(currentVideo.id)) {
    savedVideos = savedVideos.filter(id => id !== currentVideo.id);
  } else {
    savedVideos.push(currentVideo.id);
  }

  localStorage.setItem("savedVideos", JSON.stringify(savedVideos));
  updateSaveButton();
});

function updateSaveButton() {
  const saved = savedVideos.includes(currentVideo.id);

  document.getElementById("saveBtn").textContent =
    saved ? "✓ Saved" : "＋ Save";
}

// Subscribe button
document.getElementById("subscribeBtn").addEventListener("click", () => {
  if (!currentVideo) return;

  if (subscriptions.includes(currentVideo.channel)) {
    subscriptions = subscriptions.filter(
      channel => channel !== currentVideo.channel
    );
  } else {
    subscriptions.push(currentVideo.channel);
  }

  localStorage.setItem("subscriptions", JSON.stringify(subscriptions));
  updateSubscribeButton();
});

function updateSubscribeButton() {
  const subscribed = subscriptions.includes(currentVideo.channel);
  const button = document.getElementById("subscribeBtn");

  button.textContent = subscribed ? "✓ Subscribed" : "Subscribe";
  button.classList.toggle("subscribed", subscribed);
}

// Comments (stored for this browser session)
function showComments() {
  const list = document.getElementById("commentList");
  list.innerHTML = "";

  const comments = JSON.parse(
    sessionStorage.getItem("comments_" + currentVideo.id) || "[]"
  );

  comments.forEach(comment => {
    const item = document.createElement("div");
    item.className = "comment-item";
    item.textContent = "👤  " + comment;
    list.appendChild(item);
  });
}

document.getElementById("commentForm").addEventListener("submit", event => {
  event.preventDefault();

  if (!currentVideo) return;

  const input = document.getElementById("commentInput");
  const comment = input.value.trim();

  if (!comment) return;

  const key = "comments_" + currentVideo.id;
  const comments = JSON.parse(sessionStorage.getItem(key) || "[]");

  comments.unshift(comment);
  sessionStorage.setItem(key, JSON.stringify(comments));

  input.value = "";
  showComments();
});

// Recommendations
function showRecommendations() {
  const list = document.getElementById("recommendationList");
  list.innerHTML = "";

  videos
    .filter(video => video.id !== currentVideo.id)
    .slice(0, 5)
    .forEach(video => {
      const card = document.createElement("div");
      card.className = "recommendation-card";

      card.innerHTML = `
        <img src="https://img.youtube.com/vi/${video.id}/mqdefault.jpg"
             alt="${video.title}">
        <div>
          <h4>${video.title}</h4>
          <p>${video.channel}</p>
          <p>${video.views}</p>
        </div>
      `;

      card.addEventListener("click", () => playVideo(video.id));
      list.appendChild(card);
    });
}

// Back button
document.getElementById("backBtn").addEventListener("click", () => {
  document.getElementById("playerBox").innerHTML = "";
  watchPage.classList.add("hidden");
  homePage.classList.remove("hidden");
  updatePage();
});

// Sidebar navigation
document.querySelectorAll(".side-link").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".side-link").forEach(item =>
      item.classList.remove("active")
    );

    button.classList.add("active");

    const category = button.dataset.category;
    const page = button.dataset.page;

    if (category) {
      currentCategory = category;
      currentPage = "home";
    } else {
      currentPage = page || "home";
      currentCategory = "All";
    }

    updatePage();
  });
});

// Update homepage according to selection
function updatePage() {
  watchPage.classList.add("hidden");
  homePage.classList.remove("hidden");

  document.getElementById("searchInput").value = "";
  document.getElementById("sectionHeading").textContent =
    "Recommended videos";

  createCategories();

  let results = [...videos];

  if (currentPage === "history") {
    results = videos.filter(video => historyVideos.includes(video.id));
    document.getElementById("sectionHeading").textContent = "History";
  } else if (currentPage === "liked") {
    results = videos.filter(video => likedVideos.includes(video.id));
    document.getElementById("sectionHeading").textContent = "Liked videos";
  } else if (currentPage === "watchlater") {
    results = videos.filter(video => savedVideos.includes(video.id));
    document.getElementById("sectionHeading").textContent = "Watch later";
  } else if (currentPage === "subscriptions") {
    results = videos.filter(video => subscriptions.includes(video.channel));
    document.getElementById("sectionHeading").textContent = "Subscriptions";
  } else if (currentPage === "shorts") {
    document.getElementById("sectionHeading").textContent = "Shorts";
  } else if (currentCategory !== "All") {
    results = videos.filter(video => video.category === currentCategory);
    document.getElementById("sectionHeading").textContent = currentCategory;
  }

  displayVideos(results);
}

// Dark mode
document.getElementById("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const dark = document.body.classList.contains("dark");
  document.getElementById("themeBtn").textContent =
    dark ? "☀️" : "🌙";

  localStorage.setItem("darkMode", dark);
});

if (localStorage.getItem("darkMode") === "true") {
  document.body.classList.add("dark");
  document.getElementById("themeBtn").textContent = "☀️";
}

// Sidebar toggle
document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("collapsed");
});

// Create button demo
document.getElementById("createBtn").addEventListener("click", () => {
  alert("Video upload will be available after adding a backend.");
});

// Logo takes you home
document.getElementById("homeLogo").addEventListener("click", event => {
  event.preventDefault();
  currentPage = "home";
  currentCategory = "All";
  updatePage();
});

// Start the app
createCategories();
updatePage();
