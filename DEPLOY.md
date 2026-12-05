# North Hand Institute — Deployment Guide

## Step 1: Run the Database Setup
1. Go to supabase.com → your project → SQL Editor
2. Paste the entire contents of `supabase-setup.sql` and click Run

## Step 2: Deploy to Vercel
1. Go to github.com and create a new repository called `north-hand-institute`
2. Push this project to that repo
3. Go to vercel.com → New Project → import your GitHub repo
4. Add these Environment Variables in Vercel:
   - NEXT_PUBLIC_SUPABASE_URL = https://gfzganxksrnosvsuhctp.supabase.co
   - NEXT_PUBLIC_SUPABASE_ANON_KEY = (your anon key)
5. Click Deploy

## Step 3: Connect your domain
1. In Vercel → your project → Settings → Domains
2. Add: northhandinstitute.org
3. Follow Vercel's instructions to update your DNS

## Admin Panel
Visit: https://northhandinstitute.org/admin
Sign in with an emailed link sent to northhandinstitute@gmail.com (the only authorized admin).
Database edits are restricted to that signed-in account by Supabase row-level security.

Supabase setup for sign-in links (Authentication > URL Configuration):
- Site URL: https://northhandinstitute.org
- Redirect URLs: https://northhandinstitute.org/** (add http://localhost:3000/** for local testing)
Keep "Confirm email" turned on under Authentication > Sign In / Providers > Email.

## What you can edit in the admin:
- Upcoming Events (add/edit/delete with location, date, price, spots)
- Courses (add/edit/delete)
- Bio text, hero tagline, pull quote
