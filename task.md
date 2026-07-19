# Task: remove Stories + add admin backend for gallery

## Requirements
- Remove "Stories" (testimonials) section + nav link
- Add admin backend, login: enquiries@damienboyle.com.au / lizamaz1975$
- Admin can edit photos + text of the "project gallery" (Featured Works section)

## Plan
1. Remove Testimonials component usage + nav link
2. Better Auth (email/password) — not managed OAuth, single admin user
3. DB table `projects` (id, title, subtitle, imageUrl, order, span)
4. Seed script to create admin user + seed 3 existing projects
5. Tigris file upload (presigned PUT) for replacing project images
6. API: CRUD for /api/admin/projects (protected), public GET /api/projects for FeaturedWork
7. FeaturedWork section fetches from API instead of hardcoded array
8. Admin UI: /admin/login page, /admin page (protected) — list projects, edit title/subtitle, upload new image
9. Build + test end to end, seed admin user, verify login works

## Status: in progress
