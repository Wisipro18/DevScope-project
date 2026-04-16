function ThemeToggle({toggleTheme,theme}){

return(

<button className="themeButton" onClick={toggleTheme}>
{theme === "dark" ? "☀ Light Mode" : "🌙 Dark Mode"}
</button>

);

}

export default ThemeToggle;