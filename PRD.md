# POPIFY — Product Requirement Document (PRD)

## IMPORTANT PROJECT INSTRUCTION

The project folder already exists and is already opened in VSCode.

Project name:
`POPIFY`

DO NOT:
- create another Next.js project
- create nested project folders
- create another POPIFY folder inside POPIFY
- run create-next-app inside another folder
- generate duplicate root directories

All development MUST happen directly inside the existing POPIFY folder.

---

# Project Overview

POPIFY is a modern music streaming Progressive Web App (PWA) inspired by Spotify, Apple Music, and YouTube Music.

The application is focused on:
- free personal music streaming
- background music playback
- mobile-first experience
- emotional and nostalgic UI
- uploading personal music collections
- immersive late-night music vibes

The design references inside:
`/references`

MUST be used as the primary UI/UX inspiration for:
- layouts
- spacing
- typography
- component styling
- visual hierarchy
- animations
- player design
- mobile responsiveness
- overall aesthetic direction

---

# Main Goal

Build a premium-feeling music streaming web app where authorized users can:
- stream music
- upload songs
- organize playlists
- browse by genre
- enjoy immersive fullscreen playback
- use the app like a native mobile application

The app should feel:
- modern
- emotional
- nostalgic
- immersive
- smooth
- cinematic

---

# Core Concept

POPIFY is designed for users who:
- do not want to pay for Spotify Premium or YouTube Premium
- want background music playback
- want a personal music library
- want a modern music player experience
- enjoy emotional late-night aesthetics

---

# Technical Stack

## Frontend
- Next.js (latest stable)
- TypeScript
- Tailwind CSS
- Framer Motion

## Backend
- Supabase

## Database
- Supabase PostgreSQL

## Storage
- Supabase Storage

## Authentication
- Supabase Auth

## Deployment Target
- Vercel

---

# Authentication Requirements

IMPORTANT:
The application is PRIVATE.

Users CANNOT register publicly.

Only manually created accounts are allowed.

Authentication requirements:
- login page
- protected routes
- persistent sessions
- logout functionality
- secure authentication flow

Only authenticated users can access:
- home page
- music player
- playlists
- favorites
- uploads
- explore page

If the user is not logged in:
redirect to `/login`

NO PUBLIC SIGNUP SYSTEM.

Admin will manually create user accounts using Supabase Auth dashboard.

---

# PWA Requirements

The application MUST:
- be installable
- support background playback
- support lockscreen media controls
- work smoothly on mobile devices
- feel like a native app
- support responsive layouts

PWA features:
- splash screen
- manifest
- service worker
- offline caching for basic assets
- smooth transitions

---

# UI/UX Direction

The UI MUST follow the references inside:
`/references`

Design direction:
- dark mode first
- modern minimalist
- emotional atmosphere
- nostalgic late-night vibes
- immersive music experience
- premium aesthetic
- subtle glassmorphism
- smooth animations
- cinematic lighting

The UI should feel like:
“listening to music alone at midnight during a rainy night.”

---

# Color Palette

## Primary Colors
- deep black
- charcoal dark gray
- midnight blue

## Accent Colors
- soft neon green
- dim purple glow
- warm ambient orange
- soft blue lighting

Avoid:
- colorful UI
- bright aggressive colors
- childish design

---

# Typography

Preferred fonts:
- Inter
- Satoshi
- SF Pro Display
- Poppins

Typography style:
- elegant headings
- clean readable text
- spacious layout
- premium modern feel

---

# Mobile First Requirement

The app MUST be mobile-first.

Main target devices:
- Android devices
- iPhone X and newer
- tablets
- desktop

Mobile requirements:
- bottom navigation
- thumb-friendly interactions
- floating mini player
- fullscreen player overlay
- smooth scrolling
- responsive layout
- no horizontal overflow

---

# Main Features

## 1. Music Streaming
Users can:
- play music
- pause music
- skip next/previous
- shuffle
- repeat
- seek duration
- adjust volume

---

## 2. Background Playback
Music MUST continue playing when:
- screen is locked
- user changes tabs
- user opens another app

Use:
- Media Session API
- browser background playback support

---

## 3. Upload Music

Authorized users can upload:
- song title
- artist name
- genre
- cover image
- audio file

Supported audio:
- MP3 only

Upload restrictions:
- max 15MB
- optimized uploads
- validate file types

---

# Genre System

Songs MUST be categorized by genre.

Supported genres:
- Pop
- Rock
- Pop Punk
- Reggae
- Dangdut
- Indie
- Lo-fi
- EDM
- Jazz
- Acoustic
- Hip Hop

Genres are used for:
- filtering
- discovery
- recommendations
- category sections

---

# Supabase Storage Structure

Use Supabase Storage buckets:

## Buckets
- songs
- covers

Suggested structure:

songs/
- pop/
- rock/
- reggae/
- dangdut/

covers/

---

# Database Structure

## songs table

Fields:
- id
- title
- artist
- genre
- audio_url
- cover_url
- uploaded_by
- created_at
- duration
- plays
- likes

---

# Main Pages

## 1. Login Page
Requirements:
- modern dark UI
- emotional atmosphere
- minimal form
- smooth animations

---

## 2. Landing Page
Sections:
- hero section
- app preview
- feature showcase
- genre showcase
- CTA install PWA
- footer

---

## 3. Home Page
Contains:
- recently played
- trending songs
- recommended songs
- genres
- quick access playlists
- mini player

---

## 4. Explore Page
Contains:
- search bar
- genre categories
- trending music
- recommendations

---

## 5. Playlist Page
Contains:
- playlist list
- playlist details
- song management

---

## 6. Upload Page
Contains:
- drag & drop upload
- genre selector
- upload progress
- cover preview

---

## 7. Favorite Songs Page
Contains:
- liked songs
- recently liked songs

---

## 8. Profile Page
Contains:
- user information
- uploaded songs
- playlists
- logout button

---

# Music Player Requirements

MOST IMPORTANT COMPONENT.

The music player MUST include:
- album cover
- blurred background
- progress bar
- play/pause button
- next/previous
- repeat
- shuffle
- queue
- volume slider

Modes:
- mini player
- fullscreen player

The fullscreen player should feel:
- immersive
- emotional
- premium
- cinematic
- relaxing

---

# Search System

Users can search by:
- song title
- artist
- genre

Search requirements:
- fast
- responsive
- real-time filtering

---

# Playlist System

Users can:
- create playlists
- rename playlists
- delete playlists
- add songs
- remove songs

---

# Favorites System

Users can:
- like songs
- save favorites
- access liked songs page

---

# Animation Direction

Use smooth and subtle animations:
- fade transitions
- hover effects
- glowing UI effects
- floating ambient effects
- smooth page transitions

DO NOT overuse animations.

Performance is important.

---

# Performance Requirements

The application MUST:
- load quickly
- feel smooth
- be optimized for mobile
- use optimized images
- lazy load where necessary
- optimize audio loading

Priority:
- mobile performance
- mid-range Android devices
- lightweight UI

---

# Accessibility

Minimum accessibility requirements:
- readable typography
- proper contrast
- large clickable buttons
- keyboard accessible desktop navigation

---

# Development Rules

IMPORTANT:
- use reusable components
- maintain clean folder structure
- use modular architecture
- use responsive design everywhere
- follow references folder closely
- maintain consistent spacing and design language

DO NOT:
- hardcode unnecessary values
- create duplicate components
- ignore mobile responsiveness
- ignore references folder
- create another project folder

---

# Final Experience Goal

POPIFY should feel like:
- Spotify meets nostalgic midnight aesthetics
- a premium native music app
- immersive and emotional
- modern yet warm
- smooth and addictive

The user experience should feel:
- calm
- cinematic
- emotional
- modern
- relaxing
- premium

---

# Final Development Objective

Build a polished, responsive, mobile-first music streaming PWA that:
- supports background playback
- supports personal music uploads
- uses Supabase authentication and storage
- delivers a premium immersive experience
- follows the provided Stitch references closely
- feels production-quality and modern