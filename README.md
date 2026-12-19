# How Long Are You Having Lived

A simple, interactive web tool that calculates exactly how long you have been alive down to the second. Enter your birth date and time to discover your age in years, months, days, hours, minutes, and seconds.

## 🚀 Live Demo

Check out the live demo: [https://www.sieu.io.vn/github/how-long-are-you-having-lived/](https://www.sieu.io.vn/github/how-long-are-you-having-lived/)

## ✨ Features

- **Birth Date Input** – Enter your date of birth using a date picker
- **Optional Birth Time** – Specify your exact time of birth for more precise calculations
- **Comprehensive Results** – See your age displayed in years, months, days, hours, minutes, and seconds
- **Real-Time Calculation** – Results update instantly when you click the calculate button
- **Clean Interface** – Simple, user-friendly design with a clear layout
- **Responsive** – Works on desktop, tablet, and mobile devices
- **Multi-language Support (VI/EN/JA):** Fully localized in Vietnamese, English, and Japanese with instant, reload-free switching, persistent user preferences (`localStorage`), and embedded translation dictionaries for maximum performance.

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla)

## 📁 Project Structure

```
how-long-are-you-having-lived/
├── index.html                  # Main HTML file
├── style.css                   # Stylesheet
├── script.js                   # JavaScript calculation logic
└── README.md                   # Project documentation
```

## 🔧 Installation & Usage

1. **Clone the repository**
   ```bash
   git clone https://github.com/lemasieu/how-long-are-you-having-lived.git
   ```
2. **Navigate to the project folder**   
   ```bash
   cd how-long-are-you-having-lived
   ```
3. **Open the application**
   - Simply open `index.html` in your web browser
   - Or use a local development server (e.g., Live Server in VS Code)

## 📝 How It Works

1. **Enter your birth date** – Use the date picker to select your date of birth (required)
2. **Enter your birth time** – Optionally enter the exact time of your birth using the time picker
3. **Click "Tính" (Calculate)** – The tool computes the total time you have been alive
4. **View the results** – Your age is displayed in multiple units:
   - Years
   - Months
   - Days
   - Hours
   - Minutes
   - Seconds

The calculation is based on the current date and time, providing an accurate measurement of your lifespan down to the second.

## 🤝 Contributing

Contributions are welcome! Feel free to submit a Pull Request or open an Issue.
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### 🛠️ For Developers (How to add/edit translations)
To add a new language or modify existing text:
1. Open the `script.js` file.
2. Locate the `DEFAULT_TRANSLATIONS` object.
3. Add a new language key (e.g., `fr` for French) and provide the translations for all keys. 
   *Example:*
   ```javascript
   const DEFAULT_TRANSLATIONS = {
     vi: { /* ... */ },
     en: { /* ... */ },
     ja: { /* ... */ },
     // Add new language here:
     fr: {
       page_title: "...",
       // ... other keys
     }
   };
   ```

## 📄 License
This project is open-source and available under the MIT License.
