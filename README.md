🌙 Ramadan Time & Namaz Tracker (React App)

A modern Ramadan Companion Web App built with React that helps users track Sehri & Iftar countdown, view division-wise Ramadan timings, and monitor their daily Namaz activities.

🔗 Live Demo:
https://ramadan-time-siam.vercel.app/

✨ Features
⏳ Sehri & Iftar Countdown

Real-time countdown timer

Automatically updates every second

Shows time remaining for:

Sehri

Iftar

📍 Division Wise Ramadan Schedule

Users can select their division

Shows accurate Ramadan timing based on:

Dhaka

Chattogram

Rajshahi

Khulna

Barishal

Sylhet

Rangpur

Mymensingh

🕌 Namaz Tracker

Track daily prayers:

Fajr

Dhuhr

Asr

Maghrib

Isha

Checkbox system to mark completed prayers

Data saved in local storage (persists after refresh)

📱 Responsive Design

Works smoothly on:

Mobile

Tablet

Desktop

🛠️ Tech Stack

 Next.js

🎨 Tailwind CSS

💾 Local Storage

🚀 Vercel (Deployment)

⚙️ Installation & Setup
1️⃣ Clone the Repository
git clone https://github.com/rubaiat-islam-siam/ramadan-time.git
2️⃣ Go to Project Folder
cd ramadan-time
3️⃣ Install Dependencies
npm install
4️⃣ Run the Development Server
npm run dev
📂 Project Structure
src/
 ├── components/
 │    ├── CountdownTime.tsx
 │    ├── DivisionSelector.tsx
 │    ├── PrayerTracker.tsx
      ├── NamazTracker.tsx
 │
 ├── data/
 │    ├── ramadanData.ts
 │
 ├── App.jsx
 └── main.jsx
💡 How It Works
Countdown Logic

Calculates time difference between:

Current time

Sehri / Iftar time

Updates every second using setInterval

Namaz Tracker Storage

Uses browser local storage:

localStorage.setItem("namazTracker", JSON.stringify(data));

So the checked namaz remains saved even after refresh.

🚀 Future Improvements

🌍 Location auto detect

📅 Full Ramadan calendar view

🔔 Prayer notifications

📊 Namaz completion statistics

🌙 Dark mode

👨‍💻 Author

Rubaiat Islam Siam
CSE Student | React Developer 

📜 License

This project is open source and available under the MIT License.
