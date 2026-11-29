# Keeper App 📝

A full-stack note-taking application built with **React**, **Express**, and **PostgreSQL**. Create, edit, and manage your notes with a beautiful, responsive interface.

## 🌐 Live Demo

https://kepper-notes-production.up.railway.app/ 

## ✨ Features

- ✅ **Create Notes** - Add new notes with title and content
- ✅ **Edit Notes** - Click edit to modify existing notes
- ✅ **Delete Notes** - Remove notes with one click
- ✅ **Persistent Storage** - Notes saved to PostgreSQL database
- ✅ **Page Refresh Safe** - Notes persist even after refresh
- ✅ **Beautiful UI** - Modern, responsive design with Material-UI
- ✅ **Real-time Updates** - See changes instantly
- ✅ **Error Handling** - Graceful error messages

### Upcoming Features

- 🔒 User Authentication (Login/Signup)
- 🔍 Search & Filter Notes
- 🏷️ Note Categories/Tags
- 📱 Enhanced Mobile Experience

## 🛠️ Tech Stack

### Frontend

- **React** 17 - UI library
- **Vite** 8 - Build tool & dev server
- **Axios** - HTTP client for API calls
- **Material-UI** - Component library & icons

### Backend

- **Node.js** - Runtime environment
- **Express** 5 - Web framework
- **PostgreSQL** - Database
- **Nodemon** - Auto-reload during development

## 📋 Project Structure

```
keeper-app/
├── src/
│   ├── components/
│   │   ├── App.jsx          # Main app component
│   │   ├── Header.jsx       # Header with title
│   │   ├── CreateArea.jsx   # Note creation form
│   │   ├── Note.jsx         # Note card component
│   │   └── Footer.jsx       # Footer
│   ├── index.jsx            # Entry point
│   └── styles.css           # Global styles
├── backend/
│   ├── index.js             # Express server
│   ├── package.json         # Backend dependencies
│   ├── .env                 # Environment variables
│   └── setup.sql            # Database schema
├── package.json             # Frontend dependencies
├── vite.config.js          # Vite configuration
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v14+)
- **PostgreSQL** (v12+)
- **npm** or **yarn**

### Installation

#### 1. Clone Repository

```bash
git clone <repository-url>
cd keeper-app
```

#### 2. Setup Backend

```bash
cd backend
npm install
```

Create `.env` file in backend folder:

```env
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/keeper_notes
PORT=3000
```

#### 3. Setup PostgreSQL Database

Open pgAdmin or PostgreSQL terminal:

```sql
CREATE DATABASE keeper_notes;
\c keeper_notes
CREATE TABLE notes (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### 4. Setup Frontend

```bash
cd ..
npm install
```

## 🏃 Running the Application

You need **2 terminals** running simultaneously:

### Terminal 1 - Backend Server

```bash
cd backend
npm run dev
# Server runs on http://localhost:3000
```

### Terminal 2 - Frontend Dev Server

```bash
npm run dev
# App runs on http://localhost:5173
```

Open your browser to **http://localhost:5173** and start taking notes! 📝

## 📸 Screenshots

### Main View - Home Page

![Home Page with Notes](screenshots/home.png)

- Clean, minimal interface with sage green background
- Rust-colored (#b8613a) accent buttons for consistent branding
- Cartographer texture pattern background
- Welcome note card with edit and delete actions
- Professional and modern design

### Creating a Note

![Create Note Form](screenshots/create.png)

- Click textarea to expand the form and reveal title input
- Material-UI floating action button (FAB) in rust color
- Smooth animation on form expansion
- Easy-to-use interface for quick note-taking
- Title and content inputs visible when focused

### Editing a Note

![Edit Mode Interface](screenshots/edit.png)

- Click pencil icon to enter edit mode
- Title and content become editable inputs
- Three action buttons: Save (checkmark), Cancel (X), Delete (trash)
- Rust-colored edit interface matching the design system
- Real-time database updates on save

### Responsive Design

![Mobile View](screenshots/mobile.png)

- Fully responsive on all devices (mobile, tablet, desktop)
- Touch-friendly buttons and inputs
- Optimized layout for smaller screens
- Maintains visual hierarchy and usability on mobile
- Notes reflow gracefully on different screen sizes

## 🔌 API Endpoints

### GET `/api/notes`

Fetch all notes

```bash
curl http://localhost:3000/api/notes
```

### POST `/api/notes`

Create a new note

```bash
curl -X POST http://localhost:3000/api/notes \
  -H "Content-Type: application/json" \
  -d '{"title": "My Note", "content": "Note content"}'
```

### PUT `/api/notes/:id`

Update a note

```bash
curl -X PUT http://localhost:3000/api/notes/1 \
  -H "Content-Type: application/json" \
  -d '{"title": "Updated Title", "content": "Updated content"}'
```

### DELETE `/api/notes/:id`

Delete a note

```bash
curl -X DELETE http://localhost:3000/api/notes/1
```

## 💻 Available Scripts

### Frontend

```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

### Backend

```bash
npm run dev      # Start with nodemon (auto-reload)
npm start        # Start production server
```

## 🎨 Design & Styling

- **Color Scheme**: Sage green (#e3ebd9) background with rust (#b8613a) accents
- **Font**: Montserrat (headers) and system font (body)
- **Icons**: Material-UI Icons
- **Layout**: Responsive flexbox design
- **Background**: Cartographer texture pattern

## 🔒 Security Features

- ✅ CORS enabled for frontend-backend communication
- ✅ Input validation on both frontend and backend
- ✅ SQL injection prevention using parameterized queries
- ✅ Environment variables for sensitive data

## 🚀 Deployment

I can deploy this app on Railway using a frontend service, a backend service,
and a PostgreSQL database in the same project.

1. Push the project to GitHub. Keep `backend/.env` and database passwords out
   of Git; `.gitignore` already excludes `.env` files.
2. Create a Railway project and add a PostgreSQL service. Run the SQL in
   `backend/setup.sql` against the Railway database to create the notes table.
   This is a separate database from my local one.
3. Add a backend service from the GitHub repository. Set its root directory
   to `/backend` and its start command to `npm start`. In the backend's
   Variables tab, add `DATABASE_URL` as a reference to the PostgreSQL
   service's `DATABASE_URL`. Generate a public domain for the backend.
4. Add a frontend service from the same repository, with its root directory
   set to `/`. Set its build command to `npm run build` and its start command
   to `npm start`. Add `VITE_API_URL` in the frontend's Variables tab:

   ```text
   https://your-backend.up.railway.app/api/notes
   ```

   Use the backend's actual public domain. Vite includes this variable during
   the build, so redeploy the frontend after changing it. The frontend build
   needs its development dependencies, including Vite.
5. Generate a public domain for the frontend and open it. Add a note with a
   title and content, then refresh the page to check that it was saved.

The local frontend still uses `http://localhost:3000/api/notes` when no
`VITE_API_URL` is set. Do not put database credentials in frontend variables:
Vite makes `VITE_` variables visible in the browser.

**Privacy:** This app does not have user authentication. Anyone with access
to the deployed app or API can view, add, edit, or delete its notes, so I
should not use it for private information.

## 📚 Learning Resources

- [React Documentation](https://react.dev)
- [Express Documentation](https://expressjs.com)
- [PostgreSQL Documentation](https://www.postgresql.org/docs)
- [Vite Guide](https://vitejs.dev)
- [Material-UI Components](https://mui.com)

## 🐛 Known Issues & Future Improvements

- [ ] User authentication (login/signup)
- [ ] Search functionality
- [ ] Note sharing feature
- [ ] Rich text editor support
- [ ] Mobile app version

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 👨‍💻 Author

**Lasharne** - Full Stack Developer

- Portfolio: [https://lasharnea.github.io/Portfolio-/]
- GitHub: (https://github.com/lasharnea)
- LinkedIn: (https://www.linkedin.com/in/lasharne-burton-williams-092690a6/)
- Email: lasharnea@hotmail.com

**⭐ If you found this useful, please consider starring the repository!**

Made with ❤️ by Lasharne B
