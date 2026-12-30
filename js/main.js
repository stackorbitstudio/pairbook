// PairBook - Main Logic - Real Like / Follow with Supabase
// Locked Plan: Like and Follow are saved in Database

function getSupabase() {
  return window.pbSupabase || null;
}

function getPostId(button) {
  const card = button.closest(".post-card");
  if (!card) return null;
  return card.getAttribute("data-post-id") || null;
}

function isUuid(value) {
  if (!value) return false;
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
}

async function saveLikeToDb(postId, liked) {
  const sb = getSupabase();
  if (!sb || !isUuid(postId)) return;
  try {
    if (liked) {
      await sb.from("likes").insert({ post_id: postId });
    } else {
      await sb.from("likes").delete().eq("post_id", postId);
    }
  } catch (e) {
    console.log("Like save skipped", e.message);
  }
}

async function saveFollowToDb(userId, following) {
  const sb = getSupabase();
  if (!sb || !isUuid(userId)) return;
  try {
    if (following) {
      await sb.from("follows").insert({ following_id: userId });
    } else {
      await sb.from("follows").delete().eq("following_id", userId);
    }
  } catch (e) {
    console.log("Follow save skipped", e.message);
  }
}

function toggleLike(button) {
  const countSpan = button.querySelector("span");
  let isActive = button.classList.contains("active");
  const postId = getPostId(button);
  if (isActive) {
    button.classList.remove("active");
    if (countSpan) {
      countSpan.textContent = parseInt(countSpan.textContent) - 1;
    }
    if (postId) {
      localStorage.setItem("like_" + postId, "0");
      saveLikeToDb(postId, false);
    }
  } else {
    button.classList.add("active");
    if (countSpan) {
      countSpan.textContent = parseInt(countSpan.textContent) + 1;
    }
    if (postId) {
      localStorage.setItem("like_" + postId, "1");
      saveLikeToDb(postId, true);
    }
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
    if (card) {
      const likeBtn = card.querySelector(".like-btn");
      if (likeBtn) {
        if (likeBtn.classList.contains("active")) {
          const countSpan = likeBtn.querySelector("span");
          if (countSpan) {
            countSpan.textContent = parseInt(countSpan.textContent) - 1;
          }
          const postId = getPostId(likeBtn);
          if (postId) {
            localStorage.setItem("like_" + postId, "0");
            saveLikeToDb(postId, false);
          }
        }
        likeBtn.classList.remove("active");
      }
      setTimeout(() => {
        card.style.opacity = "0.4";
      }, 200);
    }
  }
}

function toggleFollow(button) {
  let isFollowing = button.textContent.includes("Following") || button.textContent.includes("Followed");
  const userId = button.getAttribute("data-user-id") || button.getAttribute("data-profile-id");
  if (isFollowing) {
    button.textContent = "+ Follow";
    button.classList.remove("active");
    button.style.background = "#1877f2";
    if (userId) {
      localStorage.setItem("follow_" + userId, "0");
      saveFollowToDb(userId, false);
    }
  } else {
    button.textContent = "Following ✓";
    button.classList.add("active");
    button.style.background = "#42b72a";
    if (userId) {
      localStorage.setItem("follow_" + userId, "1");
      saveFollowToDb(userId, true);
    }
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
