import React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";

const ThemeToggle: React.FC = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card hover:bg-accent transition-colors duration-200"
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
        >
            {theme === "light" ? (
                <Sun className="h-5 w-5 text-foreground transition-transform duration-200" />
            ) : (
                <Moon className="h-5 w-5 text-foreground transition-transform duration-200" />
            )}
        </button>
    );
};

export default ThemeToggle;
