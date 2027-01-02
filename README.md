# Pairbook 💍

**Where Every Love Story Begins**

Pairbook is a 100% Free platform to meet people, make friends, and find a life partner.
Create your profile, share your story and photos, and connect with people who share your values.

For every faith, every culture, every heart.

---

## Live Demo

Open `index.html` in your browser - or deploy on GitHub Pages / Netlify / Vercel.

---

## Pages - Full Flow

| Page | Who Sees It? | What Is It? |
| --- | --- | --- |
| `index.html` | Before Login - New Visitor | Landing Page - Hero + Couples Photos + Why Pairbook + About Us + Terms + Privacy Policy + Contact Us |
| `login.html` | Before Login | Login / Create Account - Small clean card only |
| `home.html` | After Login | Timeline / Feed - Hero + Create Post Box + Stories + Posts + Like / Dislike / Follow / Share + Search |
| `create-post.html` | After Login | Create Post - For Self / For Relative + Photo Upload |
| `profile.html` | After Login | My Profile - Cover + Avatar + Stats + About + My Timeline + Edit Profile + Logout |
| `followers.html` | After Login | My Connections - Followers / Following Tabs |
| `messages.html` | After Login | Messages - Chat List + Chat Box (Demo) |
| `notifications.html` | After Login | Notifications - Likes / Follows / Welcome |
| `activity.html` | After Login | Activity - All / Likes / My Posts |

**Flow:**
`index.html` (Landing) → `login.html` (Log In) → `home.html` (Timeline) → `create-post.html` / `profile.html` / `messages.html` / `followers.html` / `notifications.html` / `activity.html`

---

## Features

- 100% Free - No hidden charges
- Login / Signup with Supabase Auth
- Create Post for Self or for Relative
- Photo Upload with Supabase Storage
- Profile with Cover, Avatar, About, Stats
- Followers / Following Tabs
- Messages (Demo Chat)
- Notifications
- Activity - All / Likes / My Posts
- Search in Home Feed
- Mobile Friendly - Pink Theme - No Side Scroll
- About Us / Terms / Privacy Policy / Contact Us - On Landing Page Only

---

## Tech Used

- HTML + CSS + JavaScript
- Supabase - Auth + Database + Storage
- GitHub Pages for Hosting

---

## Supabase Setup

### 1. Create Project
Go to [supabase.com](https://supabase.com) - Create a new project.

### 2. Create Table - `posts`

```sql
create table if not exists public.posts (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) on delete cascade,
  content text,
  is_deleted boolean default false,
  created_at timestamptz default now()
);
