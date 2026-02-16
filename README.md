# FocusForge

A real-time collaborative virtual study room that combines Pomodoro focus sessions, behavioral distraction detection, and peer-to-peer video rooms using WebRTC.

---

## Overview

FocusForge is a productivity-focused web application designed to improve focus while studying alone or with friends. It integrates structured Pomodoro cycles with soft distraction control and private video-based accountability rooms.

The system promotes mindful studying without invasive tracking or aggressive website blocking.

---

## Key Features

- 25/5 Pomodoro focus and break cycles  
- Tab-switch detection using the Page Visibility API  
- Automatic pause and soft penalty on excessive tab switching  
- Private study rooms with unique room codes  
- Peer-to-peer video calling using WebRTC  
- Auto-mute during focus sessions  
- Privacy-first design (no browsing history or data stored)

---

## Tech Stack

### Frontend
- React + TypeScript  
- Vite  
- TailwindCSS  
- WebRTC API  

### Backend (Signaling Server)
- Node.js  
- Express  
- Socket.io  

---

## Architecture

Users connect to a lightweight signaling server to exchange connection data.  
Video and audio streams flow directly between peers using WebRTC.

The server only handles:
- Room matching  
- Offer/answer exchange  
- ICE candidate relay  

No media is stored or processed by the backend.

---

## Testing Private Rooms

1. Click **Create Room**  
2. Copy the generated room code  
3. Open another browser tab  
4. Paste the code and click **Join**  
5. Allow camera permissions  

Both users should connect via WebRTC.

---

## Future Improvements

- URL-based room routing  
- Multi-user video grid  
- Synchronized Pomodoro across participants  
- Focus analytics dashboard  
- Production deployment with TURN server  

---

## Why This Project Stands Out

FocusForge demonstrates:

- Real-time peer-to-peer architecture  
- WebRTC integration  
- Socket-based signaling  
- Behavioral UX design  
- Privacy-conscious engineering  

