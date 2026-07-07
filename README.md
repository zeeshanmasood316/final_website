# CineFest - Movie Ticket Booking App

A full-stack movie ticket booking web application with Pakistani payment integration (Easypaisa, JazzCash, UPI, Bank Card), CSV-based data storage, and a beautiful mobile-first design.

---

## What This App Includes

### Screens
1. **Language Selection** - Choose your preferred language
2. **Login / Sign Up** - Phone-based authentication with Pakistani +92 code
3. **Home** - Browse now showing movies with search
4. **Movie Detail** - View movie info, cast, ratings
5. **Theater Selection** - Select cinema and showtime
6. **Seat Selection** - Interactive seat map
7. **Payment Method** - Choose from 4 payment options
8. **Payment Processing** - Pay with Bank Card / Easypaisa / JazzCash / UPI
9. **Ticket Confirmation** - Digital ticket with QR code
10. **My Tickets** - View booking history
11. **Profile** - User profile and settings

### Payment Methods (Pakistani)
- **Easypaisa** - Mobile wallet
- **JazzCash** - Mobile wallet
- **UPI** - Google Pay, PhonePe, Paytm
- **Bank Card** - Visa, Mastercard

---

## How to Run Locally on Your Laptop

### Prerequisites
- **Node.js** (v18 or higher) - [Download from nodejs.org](https://nodejs.org)
- **npm** (comes with Node.js)
- **Git** (optional, for GitHub) - [Download from git-scm.com](https://git-scm.com)

### Step-by-Step Setup

```bash
# 1. Open your terminal (Command Prompt / Terminal)

# 2. Navigate to where you want the project
cd Desktop

# 3. Clone or extract the project
cd cinefest

# 4. Install dependencies
npm install

# 5. Start the development server
npm run dev

# 6. Open your browser and go to:
# http://localhost:3000
```

### Common Commands

| Command | What It Does |
|---------|-------------|
| `npm run dev` | Start development server (hot reload) |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run check` | Check TypeScript for errors |

---

## How to Edit Every Part of Your Website

### Project Structure

```
cinefest/
├── src/
│   ├── pages/              # All screens (one file per screen)
│   │   ├── LanguageSelect.tsx    # Language selection page
│   │   ├── Login.tsx             # Login/Signup page
│   │   ├── Home.tsx              # Home with movie listings
│   │   ├── MovieDetail.tsx       # Movie details page
│   │   ├── TheaterSelect.tsx     # Theater selection page
│   │   ├── SeatSelect.tsx        # Seat selection page
│   │   ├── PaymentMethod.tsx     # Payment method selection
│   │   ├── PaymentProcess.tsx    # Payment processing
│   │   ├── Confirmation.tsx      # Ticket confirmation
│   │   ├── Tickets.tsx           # My tickets page
│   │   └── Profile.tsx           # User profile page
│   │
│   ├── data/
│   │   └── appData.ts       # ALL MOVIES, THEATERS, DATA
│   │
│   ├── hooks/
│   │   ├── useAuth.ts       # Login state management
│   │   └── useBooking.ts    # Booking flow state
│   │
│   ├── types/
│   │   └── index.ts         # TypeScript types
│   │
│   ├── App.tsx              # Route definitions
│   ├── main.tsx             # App entry point
│   └── index.css            # Global styles
│
├── api/
│   ├── csv-data/            # CSV files (auto-created)
│   │   ├── users.csv        # User data
│   │   └── bookings.csv     # Booking data
│   ├── routers/
│   │   ├── user.ts          # User API
│   │   └── booking.ts       # Booking API
│   └── router.ts            # Main API router
│
├── public/
│   └── images/              # PUT YOUR IMAGES HERE
│
└── package.json
```

### How to Add Your Own Images

1. **Create the images folder** (if not exists):
   ```
   public/images/
   ```

2. **Add your images** to this folder:
   - Movie posters: `kalki-poster.jpg`, `leo-poster.jpg`, etc.
   - Movie backdrops: `kalki-backdrop.jpg`, etc.
   - Cast photos: `cast-prabhas.jpg`, etc.

3. **Update the image paths** in `src/data/appData.ts`:
   ```typescript
   posterUrl: '/images/your-movie-poster.jpg',
   backdropUrl: '/images/your-movie-backdrop.jpg',
   ```

### How to Add/Edit Movies

Open `src/data/appData.ts` and find the `movies` array. Add a new movie:

```typescript
{
  id: 'm6',                                    // Unique ID
  title: 'Your Movie Name',
  rating: 8.5,                                 // Out of 10
  duration: '2h 30m',
  genre: 'Action / Drama',
  certification: 'U/A',                        // U, U/A, A
  language: 'Hindi',
  posterUrl: '/images/your-poster.jpg',        // <-- YOUR IMAGE
  backdropUrl: '/images/your-backdrop.jpg',    // <-- YOUR IMAGE
  cast: [
    { id: 'c12', name: 'Actor Name', imageUrl: '/images/actor.jpg' },
  ],
  synopsis: 'Movie description here.',
}
```

### How to Add/Edit Theaters

Open `src/data/appData.ts` and find the `theaters` array:

```typescript
{
  id: 't5',                                    // Unique ID
  name: 'Your Cinema Name',
  distance: '3.2 km',
  rating: 4.6,
  amenities: ['parking', 'food'],              // parking, food
  showtimes: [
    { id: 'st24', time: '10:00 AM', period: 'morning', price: 150 },
    { id: 'st25', time: '01:00 PM', period: 'afternoon', price: 200 },
  ],
}
```

### How to Change the Calling Code

Open `src/data/appData.ts` and edit:

```typescript
export const PAKISTAN_CALLING_CODE = '+92';    // Change to your country code
```

### How to Change Colors/Styling

- **Global colors**: Edit `src/index.css`
- **Page-specific styles**: Edit the respective page file in `src/pages/`
- **Tailwind classes**: Each page uses Tailwind CSS classes (e.g., `bg-[#1a1a2e]`, `text-yellow-400`)

### How to View/Edit CSV Data

The CSV files are stored at:
- **Users**: `api/csv-data/users.csv`
- **Bookings**: `api/csv-data/bookings.csv`

Open them in **Excel**, **Google Sheets**, or any text editor to view/edit data.

---

## How to Add to Your GitHub Repository

### Step 1: Create a GitHub Repository
1. Go to [github.com](https://github.com) and login
2. Click the **+** button (top right) → **New repository**
3. Name it: `cinefest`
4. Choose **Public** or **Private**
5. Click **Create repository**

### Step 2: Push Your Code

```bash
# 1. Make sure you're in the project folder
cd cinefest

# 2. Initialize git (if not already done)
git init

# 3. Add all files
git add .

# 4. Commit the files
git commit -m "Initial CineFest app"

# 5. Link to your GitHub repo (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/cinefest.git

# 6. Push to GitHub
git push -u origin main

# If "main" doesn't work, try "master":
# git push -u origin master
```

### Step 3: Verify
- Go to `https://github.com/YOUR_USERNAME/cinefest`
- You should see all your files there!

### Future Updates

```bash
# After making changes:
git add .
git commit -m "Description of changes"
git push
```

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19 + TypeScript + Tailwind CSS |
| Backend | Hono + tRPC (type-safe API) |
| Storage | CSV files (users.csv, bookings.csv) |
| Build Tool | Vite |

---

## Phone Responsiveness

This app is designed **mobile-first** and works perfectly on:
- iPhones (all models)
- Android phones (all screen sizes)
- Tablets
- Desktop browsers (centered layout with max-width)

The layout automatically adapts using:
- Responsive Tailwind CSS classes
- `max-w-sm`, `max-w-md` constraints
- Flexible grid and flex layouts
- Touch-friendly button sizes (min 44px)

---

## Data Storage (CSV Files)

All data is stored in CSV files that you can open and edit:

### Users CSV Format
```
id,phone,name,email,createdAt
user_123,+923001234567,Ali,,2025-01-15T10:30:00Z
```

### Bookings CSV Format
```
id,userPhone,movieId,movieTitle,theaterName,date,time,seats,totalAmount,paymentMethod,status,createdAt
booking_456,+923001234567,m1,Kalki 2898 AD,PVR Cinemas,2025-01-20,06:00 PM,D4;D5,300,JazzCash,confirmed,2025-01-15T11:00:00Z
```

---

## Troubleshooting

### Port already in use
```bash
# Kill process on port 3000
npx kill-port 3000
# Then run: npm run dev
```

### npm install fails
```bash
# Clear cache and try again
npm cache clean --force
rm -rf node_modules
npm install
```

### Build errors
```bash
# Check TypeScript errors
npm run check
# Fix any errors shown, then rebuild
npm run build
```

---

## License

This project is for personal/commercial use. Modify as needed!
