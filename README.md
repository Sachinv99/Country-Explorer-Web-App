# 🌍 Country Explorer Web App

A modern, interactive web application to explore countries around the world with detailed information about their population, capital, region, languages, currency, and more.

![React](https://img.shields.io/badge/React-19.2.0-blue)
![Vite](https://img.shields.io/badge/Vite-7.2.4-purple)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.1.18-cyan)
![License](https://img.shields.io/badge/License-MIT-green)

## 🚀 Live Demo

[View Live Demo](#) <!-- Add your deployment link here -->

## 📸 Screenshots

<!-- Add screenshots of your application here -->

![](./src/assets/ss/home.png)
![](./src/assets/ss/country.png)
![](./src/assets/ss/country-details.png)
![](./src/assets/ss/about.png)
![](./src/assets/ss/contact-us.png)

## ✨ Features

- 🔍 **Real-time Search** - Search countries by name instantly
- 🌏 **Filter by Region** - Filter countries by Africa, America, Asia, Europe, Oceania
- 📊 **Sort Functionality** - Sort countries alphabetically (A-Z or Z-A)
- 📱 **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile
- ⚡ **Fast Performance** - Optimized with React hooks (useMemo, useCallback)
- 🎨 **Modern UI** - Clean and intuitive interface with Tailwind CSS
- 🗺️ **Detailed Country Info** - View comprehensive details for each country
- 🍔 **Mobile Navigation** - Hamburger menu for mobile devices

## 🛠️ Tech Stack

- React 19.2.0
- React Router DOM 7.12.0
- Vite 7.2.4
- Tailwind CSS 4.1.18

**Libraries:**

- Axios - HTTP client
- React Icons - Icon components

**API:**

- [Countries API](https://countries-api.davegarvey.workers.dev/countries)

## 📦 Installation

1. **Clone the repository**

```bash
git clone https://github.com/Sachinv99/country-explorer-web-app.git
cd country-explorer-web-app
```

2. **Install dependencies**

```bash
npm install
```

3. **Run development server**

```bash
npm run dev
```

4. **Open browser**

```
http://localhost:5173
```

## 🏗️ Project Structure

```
Country-Explorer-Web-App/
├── public/
│   └── images/
│       └── world.png
├── src/
│   ├── api/
│   │   ├── postApi.jsx          # API service layer
│   │   ├── countryData.json     # Static country facts
│   │   └── footerApi.json       # Footer contact data
│   ├── components/
│   │   ├── Layout/
│   │   │   ├── AppLayout.jsx    # Main layout wrapper
│   │   │   ├── CountryCard.jsx  # Country card component
│   │   │   └── CountryDetails.jsx # Individual country page
│   │   └── UI/
│   │       ├── Headers.jsx      # Navigation header
│   │       ├── Footers.jsx      # Footer component
│   │       ├── HeroSection.jsx  # Landing hero section
│   │       ├── Loader.jsx       # Loading spinner
│   │       └── SearchFilter.jsx # Search & filter controls
│   ├── pages/
│   │   ├── Home.jsx            # Home page
│   │   ├── About.jsx           # About page
│   │   ├── Country.jsx         # Countries listing page
│   │   ├── Contact.jsx         # Contact form page
│   │   └── ErrorPage.jsx       # 404 error page
│   ├── App.jsx                 # Router configuration
│   ├── main.jsx                # App entry point
│   ├── App.css                 # Global styles
│   └── index.css               # Base styles
├── eslint.config.js
├── vite.config.js
└── package.json
```

## 🎯 Key Features Explained

### Performance Optimization

```javascript
// Memoized search function
const searchCountry = useCallback(
  (country) => {
    if (search) {
      return country.name.toLowerCase().includes(search.toLowerCase());
    }
    return true;
  },
  [search]
);

// Cached filtered results
const filterCountries = useMemo(
  () =>
    countries.filter(
      (country) => searchCountry(country) && filterRegion(country)
    ),
  [countries, searchCountry, filterRegion]
);
```

### Dynamic Routing

- `/` - Home page
- `/about` - About page with country facts
- `/country` - All countries listing
- `/country/:name` - Individual country details
- `/contact` - Contact form

## 📜 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

## 🌐 API Integration

The app fetches data from a REST API:

```javascript
const api = axios.create({
  baseURL: "https://countries-api.davegarvey.workers.dev",
  timeout: 10000,
});

export const getCountryData = async () => {
  const res = await api.get("/countries");
  return res.data;
};
```

## 🎨 Styling

- Tailwind CSS for utility-first styling
- Custom CSS for specific components
- Responsive Grid layouts
- Mobile-first approach

## 🔧 Configuration

### Vite Config

```javascript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
});
```

### ESLint Config

- React Hooks rules
- React Refresh plugin
- ES2020+ support

## 🚀 Deployment

### Deploy to Vercel

```bash
npm run build
vercel --prod
```

### Deploy to Netlify

```bash
npm run build
netlify deploy --prod --dir=dist
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Sachin V

- LinkedIn: @sachin-v99
- GitHub: @Sachinv99
- LeetCode: @sachin-v99
- Email: sachin9040v@gmail.com

## 🙏 Acknowledgments

- Countries API for providing country data
- React Icons for icon components
- Tailwind CSS for styling utilities

## 📞 Contact

For any queries or suggestions, feel free to reach out:

- 📧 Email: sachin9040v@gmail.com
- 📱 Phone: +91 93281-75006
- 📍 Location: Ahmadabad, Gujarat, India

⭐ If you found this project helpful, please give it a star!

Made with ❤️ by Sachin V

```

You can copy and paste this entire content into your `README.md` file. Just remember to replace the placeholder `#` in the Live Demo section with your actual deployment URL.
```
