import { Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card mt-0" style={{ background: 'var(--gradient-hero)' }}>
      <div className="container mx-auto px-6 py-12">
        {/* KEY CHANGE:
          1. Changed grid to 'md:grid-cols-2' for a symmetrical layout on desktop.
          2. Added 'md:w-fit' and 'md:mx-auto' to center the entire grid container horizontally.
        */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:w-fit md:mx-auto">
          
          {/* LOGO BLOCK */}
          <div>
            {/* Logo is centered via 'justify-center' */}
            <div className="flex items-center justify-center gap-2 mb-4">
                <img src="/Logo.png" alt="Rephresh Logo" width="20%" height="8%"></img>

            </div>
            {/* Mission statement is centered via 'text-center' */}
            <p className="text-muted-foreground text-sm text-center">
              Building a sustainable future through innovative e-waste solutions.
            </p>
          </div>
          
          {/* CONTACT INFO BLOCK */}
          <div className="text-center"> {/* Centers the H3 text */}
            <h3 className="font-semibold mb-4 text-foreground">Contact Info</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {/* List items are centered via 'justify-center' */}
              <li className="flex items-center justify-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
                <span>info@rephresh.co</span>
              </li>
              <li className="flex items-center justify-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span>Coming Soon</span>
              </li>
            </ul>
          </div>

        </div>
        
        {/* COPYRIGHT - REMOVED border-t border-border */}
        <div className="mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Rephresh Green Solutions Pvt. Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;