import { Sun, Moon } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

export default function ThemeToggle({ className = '' }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={`p-1.5 rounded-sm transition-colors duration-150 cursor-pointer flex items-center justify-center border border-[#D8D8D1] dark:border-[#333735] bg-[#ECEAE3] dark:bg-[#272B28] text-[#202321] dark:text-[#F5F4EF] hover:bg-[#D8D8D1]/50 dark:hover:bg-[#333735] ${className}`}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
    </button>
  );
}
