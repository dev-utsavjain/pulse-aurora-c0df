import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-lg border-b border-white/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <Icon name="Zap" className="w-6 h-6 text-accent group-hover:scale-110 transition-transform" />
            <span className="text-xl font-bold">HLO</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/login" className="text-sm hover:text-accent transition-colors">Login</Link>
            <Link
              to="/signup"
              className="px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 text-white text-sm font-medium transition-colors"
            >
              Sign Up
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}