# IndieHive 🐝

**The Indie Developer Platform for the Hive Ecosystem**

IndieHive is a modern crowdfunding and project showcase platform built on the Hive blockchain. Indie developers can publish their projects, receive community feedback, secure funding, and find collaborators — all powered by decentralized technology.

![IndieHive](https://img.shields.io/badge/Built%20on-Hive-E31337?style=for-the-badge)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

## ✨ Features

### 🏠 Home Page - Project Discovery
- Browse indie projects from the Hive community
- Filter by category (DeFi, Social, Game, Tool, Infra)
- Filter by status (Idea, MVP, Live)
- Sort by trending, newest, or most funded
- Search projects in real-time
- Trending badges for hot projects
- Skeleton loading states

### 📝 Publish Page - Share Your Project
- Structured project submission form
- Add problem/solution pitch
- Specify tech stack and needs (Funding, Contributors, Co-founder, Bounties)
- Set funding goals and milestones
- Create bounties for specific tasks
- Publish directly to Hive blockchain

### 📄 Project Details Page
- Full project overview with hero section
- Embedded demo video support (YouTube)
- **Comments section** - Discuss with the community
- Funding progress tracker
- Direct HBD donations via Hive Keychain
- Upvoting via Hive Keychain
- Bounties list
- Tech stack display
- Team information

### 🧭 Navigation
- Glass-morphism modern design
- User dropdown menu
- Notifications indicator
- Theme toggle (UI ready)
- Breadcrumb navigation
- Scroll progress indicator
- Quick action floating bar
- Responsive mobile menu

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- [Hive Keychain](https://hive-keychain.com/) browser extension

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/indiehive.git
cd indiehive
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## 💻 Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 18** | Frontend framework |
| **Vite** | Build tool & dev server |
| **React Router** | Client-side routing |
| **Framer Motion** | Animations |
| **Font Awesome** | Icons |
| **React Markdown** | Markdown rendering |
| **Hive Keychain SDK** | Blockchain interactions |

## 🔗 Hive Integration

IndieHive uses the Hive blockchain for:

- **Authentication** - Login via Hive Keychain
- **Content Storage** - Projects stored as Hive posts
- **Comments** - Native Hive comment system
- **Voting** - Upvotes via Hive voting mechanism
- **Funding** - HBD transfers for project funding
- **Community Tag** - All posts tagged with `indiehive40`

### API Endpoints Used
- `condenser_api.get_content` - Fetch project details
- `condenser_api.get_content_replies` - Fetch comments
- `bridge.get_ranked_posts` - Fetch community posts
- `condenser_api.get_account_history` - Track funding

## 📁 Project Structure

```
src/
├── components/
│   ├── Navigation.jsx    # Main navigation bar
│   ├── Navigation.css
│   ├── ProjectCard.jsx   # Project card component
│   └── SkeletonCard.jsx  # Loading skeleton
├── context/
│   └── AuthContext.jsx   # Authentication state
├── App.jsx               # Main app with routes
├── HomePage.jsx          # Project discovery page
├── HomePage.css
├── LoginPage.jsx         # Hive Keychain login
├── PublishPage.jsx       # Project submission form
├── PublishPage.css
├── PostPage.jsx          # Project details page
├── PostPage.css
└── index.css             # Global styles
```

## 🎨 Design System

The app uses CSS custom properties for theming:

```css
:root {
  --color-pink-500: #EC4899;
  --color-blue-500: #3B82F6;
  --color-gray-100: #F3F4F6;
  --color-gray-800: #1F2937;
  --transition-speed: 0.3s;
}
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- [Hive Blockchain](https://hive.io/) - Decentralized infrastructure
- [Hive Keychain](https://hive-keychain.com/) - Secure wallet integration
- [React](https://reactjs.org/) - UI framework
- [Vite](https://vitejs.dev/) - Next generation frontend tooling
- [Framer Motion](https://www.framer.com/motion/) - Animation library

---

**Built with 💜 for the Hive community**
