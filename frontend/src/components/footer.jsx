import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Footer() {
  return (
    <footer className="bg-background border-t border-white/10">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Icon name="Zap" className="w-6 h-6 text-accent" />
              <span className="text-xl font-bold">HLO</span>
            </div>
            <p className="text-sm text-foreground/70">Build faster, ship smarter with our modern SaaS platform.</p>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Product</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/features" className="text-foreground/70 hover:text-accent transition-colors">Features</Link></li>
              <li><Link to="/pricing" className="text-foreground/70 hover:text-accent transition-colors">Pricing</Link></li>
              <li><Link to="/faq" className="text-foreground/70 hover:text-accent transition-colors">FAQ</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/login" className="text-foreground/70 hover:text-accent transition-colors">Login</Link></li>
              <li><Link to="/signup" className="text-foreground/70 hover:text-accent transition-colors">Sign Up</Link></li>
              <li><Link to="/forgot-password" className="text-foreground/70 hover:text-accent transition-colors">Forgot Password</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Connect</h3>
            <div className="flex gap-3">
              <a href="#" className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                <Icon name="Twitter" className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                <Icon name="Github" className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                <Icon name="Linkedin" className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/10 text-center text-sm text-foreground/50">
          © 2024 HLO. All rights reserved.
        </div>
      </div>
    </footer>
  );
}