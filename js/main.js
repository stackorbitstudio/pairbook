// PairBook - Main Logic
// Like / Dislike / Follow / Navigation

function toggleLike(button) {
  const countSpan = button.querySelector("span");
  let isActive = button.classList.contains("active");

  if (isActive) {
    button.classList.remove("active");
    if (countSpan) {
      countSpan.textContent = parseInt(countSpan.textContent) - 1;
    }
  } else {
    button.classList.add("active");
    if (countSpan) {
      countSpan.textContent = parseInt(countSpan.textContent) + 1;
    }
    // If user likes, remove dislike
    const card = button.closest(".post-card");
    if (card) {
      const dislikeBtn = card.querySelector(".dislike-btn");
      if (dislikeBtn) dislikeBtn.classList.remove("active");
    }
  }
}

function toggleDislike(button) {
  const card = button.closest(".post-card");
  let isActive = button.classList.contains("active");

  if (isActive) {
    button.classList.remove("active");
    if (card) card.style.display = "block";
  } else {
    button.classList.add("active");
    // If user dislikes, remove like
    if (card) {
      const likeBtn = card.querySelector(".like-btn");
      if (likeBtn) {
        if (likeBtn.classList.contains("active")) {
          const countSpan = likeBtn.querySelector("span");
          if (countSpan) {
            countSpan.textContent = parseInt(countSpan.textContent) - 1;
          }
        }
        likeBtn.classList.remove("active");
      }
      // Hide post after dislike - For You logic
      setTimeout(() => {
        card.style.opacity = "0.4";
      }, 200);
    }
  }
}

function toggleFollow(button) {
  let isFollowing = button.textContent.includes("Following") || button.textContent.includes("Followed");

  if (isFollowing) {
    button.textContent = "+ Follow";
    button.classList.remove("active");
    button.style.background = "#1877f2";
  } else {
    button.textContent = "Following ✓";
    button.classList.add("active");
    button.style.background = "#42b72a";
  }
}

function goToCreate() {
  window.location.href = "create-post.html";
}

function goToLogin() {
  window.location.href = "login.html";
}

function goToProfile() {
  window.location.href = "profile.html";
}

console.log("PairBook loaded successfully");
