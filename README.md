# Memory Card Game 🎮

A fun and interactive classic Memory Memory Match Game built with **HTML5**, **Vanilla JavaScript**, and **Tailwind CSS**. 

## ✨ Features
* **Interactive 3D Flip Animations**: Smooth dual-face card flipping using CSS `preserve-3d`, `rotateY`, and `backface-visibility`.
* **Dynamic Grid Generation**: The JavaScript logic dynamically duplicates and shuffles 8 unique images to create a 16-card grid for every new game.
* **Smart Matching Logic**: Includes match validations, timeout flipping on wrong pairs, and anti-spam clicking locks.
* **Restart Functionality**: Quickly shuffle and restart the game at any time with the dedicated action button.
* **Responsive Design**: Tailored layout scaling powered by Tailwind CSS to fit perfectly on phones, tablets, and wide screens.

## 🛠️ Tech Stack
* **HTML5**: For core document structure and semantic layout.
* **Tailwind CSS v4 (CLI)**: Utility-first CSS framework for rapid and fully responsive styling.
* **Vanilla JavaScript (ES6)**: Managing the game logic, DOM manipulation, states, and event listeners.

## 🚀 How to Run Locally

You can run this perfectly over any simple local server (like VS Code's Live Server) or simply double click `index.html` to open it in your browser. 

If you want to modify the Tailwind CSS classes and compile the output again, you will need Node.js installed.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/memory-card-game.git
   cd memory-card-game
   ```

2. **Watch for Tailwind Changes:**
   Run the Tailwind CLI processor to watch `src/input.css` for any changes during development.
   ```bash
   npx @tailwindcss/cli -i ./src/input.css -o ./src/output.css --watch
   ```

3. **Open the Game:**
   Open the `index.html` file in your preferred web browser!

## 📁 Folder Structure

```
├── images/            # Directory containing the card face assets (image1.png - image8.png)
├── js/
│   └── js.js          # Core JavaScript game logic and state management
├── src/
│   ├── input.css      # The Tailwind input source file with custom CSS 3D rules
│   ├── output.css     # The compiled Tailwind stylesheet for the browser
│   └── all.min.css    # FontAwesome or any customized icon fallback stylesheet 
├── index.html         # The main entry document
├── package.json       # Node package manager manifest
└── README.md          # Project's documentation
```

## 🤝 Contributing
Contributions are always welcome! Feel free to open a Pull Request or an Issue to suggest features, styling improvements, or bug fixes.


