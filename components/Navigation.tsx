// components/Navigation.tsx
// This component does not need to be a client component since it uses no hooks or state.

const Navigation = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md" style={{ background: 'var(--gradient-hero)' }}>
      <div className="container mx-auto px-6 py-4">
        {/* Changed 'justify-between' to 'justify-center' to center the item */}
        <div className="flex items-center justify-center">
            {/* Using the corrected path /Logo.png */}
            <img src="/Logo.png" alt="Rephresh Logo" width="20%" height="8%"></img>
            {/* Removed the <span> tag containing the 'Rephresh' text */}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;