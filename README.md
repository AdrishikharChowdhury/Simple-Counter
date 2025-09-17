# Counter JS

A simple, elegant counter application built with vanilla JavaScript and styled with Tailwind CSS. This project demonstrates fundamental DOM manipulation concepts and modern web development practices.

## 🚀 Features

- **Increment**: Increase the counter value by 1
- **Decrement**: Decrease the counter value by 1  
- **Reset**: Reset the counter back to 0
- **Responsive Design**: Works seamlessly across desktop, tablet, and mobile devices
- **Modern UI**: Clean, minimalist interface with shadow effects and smooth interactions

## 🛠️ Technologies Used

- **HTML5**: Semantic markup structure
- **Vanilla JavaScript**: DOM manipulation and event handling
- **Tailwind CSS**: Utility-first CSS framework via CDN
- **Modern CSS**: Flexbox layout and responsive design

## 📁 Project Structure

```
Counter JS/
├── index.html          # Main HTML file with UI structure
├── script.js           # JavaScript logic for counter functionality  
└── README.md          # Project documentation
```

## 🎯 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional installations required!

### Running the Project

1. **Clone or download** the project files
2. **Navigate** to the project directory:
   ```bash
   cd "Counter JS"
   ```
3. **Open** `index.html` in your web browser:
   ```bash
   # On most systems, you can use:
   open index.html
   # or
   xdg-open index.html
   ```

Alternatively, you can simply double-click the `index.html` file to open it in your default browser.

## 💡 How It Works

### JavaScript Functionality
- **DOM Selection**: Uses `querySelector()` to select counter display and control buttons
- **Event Listeners**: Attaches click events to increment, decrement, and reset buttons
- **State Management**: Manages counter state through DOM manipulation
- **Type Conversion**: Converts string to number for mathematical operations

### UI/UX Design
- **Centered Layout**: Uses Flexbox for perfect centering
- **Visual Hierarchy**: Large counter display with smaller control buttons
- **Color Scheme**: Clean blue and gray color palette
- **Typography**: Monospace font family for consistent character width

## 🎨 Customization

### Styling
You can customize the appearance by modifying Tailwind CSS classes in `index.html`:
- **Colors**: Change `bg-sky-600` to any Tailwind color
- **Spacing**: Adjust `gap-6`, `p-4`, `p-10` for different spacing
- **Typography**: Modify `text-8xl`, `font-extralight` for different text styles

### Functionality
Extend the JavaScript in `script.js`:
- Add step increment/decrement (±5, ±10)
- Implement counter limits (min/max values)  
- Add keyboard shortcuts
- Include local storage to persist counter value

## 🔧 Code Highlights

```javascript path=null start=null
// Clean event listener implementation
increment.addEventListener("click", () => {
    let num = Number(number.innerText);
    num += 1;
    number.innerText = `${num}`;
})
```

```html path=null start=null
<!-- Responsive, centered layout with Tailwind -->
<body class="flex h-dvh w-full justify-center items-center font-mono flex-col gap-6">
    <div id="counter" class="bg-stone-200 p-10 rounded-lg shadow-xl flex flex-col justify-center items-center gap-10">
        <!-- Counter content -->
    </div>
</body>
```

## 📱 Browser Compatibility

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+

## 🚀 Future Enhancements

- [ ] Add step counter (increment by custom amounts)
- [ ] Implement counter history/undo functionality
- [ ] Add sound effects for button interactions
- [ ] Include dark/light theme toggle
- [ ] Add keyboard navigation support
- [ ] Implement counter animations with CSS transitions

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**AdrishikharChowdhury**
- GitHub: [AdrishikharChowdhury](https://github.com/AdrishikharChowdhury)

---

⭐ If you found this project helpful, please consider giving it a star on GitHub!
