# Deployment & Setup Guide: Mindfully Yours

Follow these steps to deploy your platform on **Vercel + Supabase + Mux**.

## 1. Supabase Setup
1.  **Create Project:** Go to [supabase.com](https://supabase.com/) and create a new project.
2.  **Run SQL:** Open the "SQL Editor" in Supabase and run the contents of:
    - `backend/schema.sql`
    - `backend/stored_procedures.sql`
3.  **Get Keys:** Go to **Project Settings > API** and copy the `URL`, `anon public` key, and `service_role` secret.

## 2. Mux Setup
1.  **Create Account:** Go to [mux.com](https://www.mux.com/).
2.  **API Keys:** Go to **Settings > API Keys** and generate a new Access Token.
3.  **Signing Key:** Go to **Settings > Signing Keys** and generate a new key. You will need the **Private Key** (PEM format) for secure streaming.

## 3. Vercel Deployment
1.  **GitHub:** Push this project to a GitHub repository.
2.  **Import:** In [Vercel](https://vercel.com/), click "Add New" > "Project" and import your repo.
3.  **Environment Variables:** Copy the keys from Supabase and Mux into the Vercel project settings (Environment Variables tab). Use `.env.example` as a template.
4.  **Deploy:** Click "Deploy."

## 4. Final Verification
1.  Open your Vercel URL.
2.  Navigate to the **Explore** page.
3.  Try to unlock a "Founding Five" experience. If the coins deduct and the video unblurs, your backend is fully functional!
