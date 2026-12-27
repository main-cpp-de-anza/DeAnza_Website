# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
De Anza College students, new and returning, on phones and laptops about equally. They come with one job at a time: register for classes, pick a professor, check GE progress, plan a transfer to a UC or CSU, get the free VTA SmartPass, or find a place on campus. Many are first-quarter students; some read English as a second language.

## Product Purpose
"De Anza Guide" turns scattered official De Anza processes into short, photo- and screenshot-backed step guides, plus an AI chatbot for questions the guides do not cover. Success: a student finds the right steps in seconds and finishes the task without visiting five other sites.

## Positioning
Written by students (the Main.cpp programming club) for students: real campus photos of the actual doors and stairs, real screenshots of MyPortal, and peer tips (Rate My Professor, Reddit, DaGrades) the official site will never give.

## Operating Context
Used alongside deanza.edu, MyPortal, Degree Works, ASSIST, Google Maps, and in person on campus (Hinson Campus Center, Office of College Life). Often read on a phone while walking on campus.

## Capabilities and Constraints
- Static React site (React 19, React Router HashRouter, Vite, plain CSS). Deploys: Vercel (React/ folder) and GitHub Pages.
- Pages: Home, Student Registration, Transferring (ASSIST, TAG, Honors), VTA Card, Campus Map, About Us.
- Chatbot widget on every page; backend is a separate project (SSE streaming).
- Copy may be rewritten for clarity, but facts stay the same; new facts only from official De Anza sources.
- Chatbot starts closed (user decision 2026-12-16).

## Brand Commitments
- Keep the Main.cpp club logo (`React/src/assets/deanza-logo.png`).
- Keep the color theme: forest green `#0b3c25`, mint `#d2f2e3`, mint-grey ground `#eef5f0` (header white `#ffffff`), ink `#0b1a13`.
- Keep the overall layout model (top nav with page sections, guide pages of steps, floating chatbot, footer) unless a design review says a change serves students better.

## Evidence on Hand
Real campus photos (Hinson Campus Center, Office of College Life), real screenshots of MyPortal, Degree Works, ASSIST, Rate My Professor, Reddit, DaGrades, a campus map image, club contact links, contributor first names. No testimonials, stats or deadlines on hand: do not invent them.

## Product Principles
- The student's task leads; every page answers "what do I do, in what order".
- Show the real thing: photos and screenshots over description.
- Plain words; explain acronyms (TAG, GE, ASSIST, EWRT) on first use.
- Works one-handed on a phone as well as on a laptop.

## Accessibility & Inclusion
WCAG AA contrast, visible keyboard focus, 44px tap targets, plain English for non-native speakers.
