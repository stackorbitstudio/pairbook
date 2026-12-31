// PairBook - Main Logic - Real Like / Dislike / Follow with Supabase
// Rule: Kabhi delete() nahi hoga - Sirf is_deleted = true hoga
function getSupabase() { return window.pbSupabase || null; }
function getPostId(button) { const card = button.closest(".post-card"); if (!card) return null; return card.getAttribute("data-post-id") || null; }
function isUuid(value) { if (!value) return false; return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value); }

// LIKE - Soft Delete wala
async function saveLikeToDb(postId, liked) {
  const sb = getSupabase();
  if (!sb || !isUuid(postId)) return;
  try {
    if (liked) {
      // Pehle check karo kya pehle se row hai?
      const { data } = await sb.from("post_likes").select("id").eq("post_id", postId).maybeSingle();
      if (data) {
        // Purani row ko wapas zinda karo
        await sb.from("post_likes").update({ is_deleted: false, deleted_at: null }).eq("id", data.id);
      } else {
        await sb.from("post_likes").insert({ post_id: postId, is_deleted: false });
      }
    } else {
      // Unlike = Delete NAHI, sirf Soft Delete
      await sb.from("post_likes").update({ is_deleted: true, deleted_at: new Date().toISOString() }).eq("post_id", postId);
    }
  } catch (e) { console.log("Like save skipped", e.message); }
}

// DISLIKE - Soft Delete wala
async function saveDislikeToDb(postId, disliked) {
  const sb = getSupabase();
  if (!sb || !isUuid(postId)) return;
  try {
    if (disliked) {
      const { data } = await sb.from("post_dislikes").select("id").eq("post_id", postId).maybeSingle();
      if (data) {
        await sb.from("post_dislikes").update({ is_deleted: false, deleted_at: null }).eq("id", data.id);
      } else {
        await sb.from("post_dislikes").insert({ post_id: postId, is_deleted: false });
      }
    } else {
      await sb.from("post_dislikes").update({ is_deleted: true, deleted_at: new Date().toISOString() }).eq("post_id", postId);
    }
  } catch (e) { console.log("Dislike save skipped", e.message); }
}

// FOLLOW - Soft Delete wala
async function saveFollowToDb(userId, following) {
  const sb = getSupabase();
  if (!sb || !isUuid(userId)) return;
  try {
    if (following) {
      const { data } = await sb.from("follows").select("id").eq("following_id", userId).maybeSingle();
      if (data) {
        await sb.from("follows").update({ is_deleted: false, deleted_at: null }).eq("id", data.id);
      } else {
        await sb.from("follows").insert({ following_id: userId, is_deleted: false });
      }
    } else {
      // Unfollow = Delete NAHI, sirf Soft Delete
      await sb.from("follows").update({ is_deleted: true, deleted_at: new Date().toISOString() }).eq("following_id", userId);
    }
  } catch (e) { console.log("Follow save skipped", e.message); }
}

function toggleLike(button) {
  const countSpan = button.querySelector("span");
  let isActive = button.classList.contains("active");
  const postId = getPostId(button);
  if (isActive) {
    button.classList.remove("active");
    if (countSpan) { countSpan.textContent = parseInt(countSpan.textContent) - 1; }
    if (postId) { localStorage.setItem("like_" + postId, "0"); saveLikeToDb(postId, false); }
  } else {
    button.classList.add("active");
    if (countSpan) { countSpan.textContent = parseInt(countSpan.textContent) + 1; }
    if (postId) { localStorage.setItem("like_" + postId, "1"); saveLikeToDb(postId, true); saveDislikeToDb(postId, false); }
    const card = button.closest(".post-card");
    if (card) { const dislikeBtn = card.querySelector(".dislike-btn"); if (dislikeBtn) dislikeBtn.classList.remove("active"); }
  }
}

function toggleDislike(button) {
  const card = button.closest(".post-card");
  let isActive = button.classList.contains("active");
  const postId = getPostId(button);
  if (isActive) {
    button.classList.remove("active");
    if (card) card.style.display = "block";
    if (postId) saveDislikeToDb(postId, false);
  } else {
    button.classList.add("active");
    if (postId) { saveDislikeToDb(postId, true); saveLikeToDb(postId, false); }
    if (card) {
      const likeBtn = card.querySelector(".like-btn");
      if (likeBtn) {
        if (likeBtn.classList.contains("active")) {
          const countSpan = likeBtn.querySelector("span");
          if (countSpan) { countSpan.textContent = parseInt(countSpan.textContent) - 1; }
          const pId = getPostId(likeBtn);
          if (pId) { localStorage.setItem("like_" + pId, "0"); }
        }
        likeBtn.classList.remove("active");
      }
      setTimeout(() => { card.style.opacity = "0.4"; }, 200);
    }
  }
}

function toggleFollow(button) {
  let isFollowing = button.textContent.includes("Following") || button.textContent.includes("Followed");
  const userId = button.getAttribute("data-user-id") || button.getAttribute("data-profile-id");
  if (isFollowing) {
    button.textContent = "+ Follow"; button.classList.remove("active"); button.style.background = "#1877f2";
    if (userId) { localStorage.setItem("follow_" + userId, "0"); saveFollowToDb(userId, false); }
  } else {
    button.textContent = "Following ✓"; button.classList.add("active"); button.style.background = "#42b72a";
    if (userId) { localStorage.setItem("follow_" + userId, "1"); saveFollowToDb(userId, true); }
  }
}
function goToCreate() { window.location.href = "create-post.html"; }
function goToLogin() { window.location.href = "login.html"; }
function goToProfile() { window.location.href = "profile.html"; }
console.log("PairBook loaded successfully");
