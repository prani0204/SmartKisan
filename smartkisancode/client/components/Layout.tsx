import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Settings, Menu, X, MessageCircle } from "lucide-react";

interface NavItem {
  name: string;
  nameHi: string;
  path: string;
}

const navItems: NavItem[] = [
  { name: "Dashboard", nameHi: "डैशबोर्ड", path: "/" },
  { name: "Crop Health", nameHi: "फसल स्वास्थ्य", path: "/crop-health" },
  { name: "Irrigation", nameHi: "सिंचाई नियंत्रण", path: "/irrigation" },
  { name: "Market Prices", nameHi: "बाजार भाव", path: "/market-prices" },
  { name: "Recommendations", nameHi: "सुझाव", path: "/recommendations" },
  { name: "Sensors", nameHi: "सेंसर", path: "/sensors" },
  { name: "IoT Devices", nameHi: "IoT डिवाइस", path: "/iot-devices" },
  { name: "Alerts", nameHi: "सूचनाएं", path: "/notifications" },
];

interface LayoutProps {
  children: React.ReactNode;
  isHindi: boolean;
  onLanguageToggle: () => void;
}

export default function Layout({ children, isHindi, onLanguageToggle }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const t = (english: string, hindi: string) => (isHindi ? hindi : english);

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-50 via-background to-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            {/* Logo */}
<Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
  <div className="w-10 h-10 rounded-lg overflow-hidden bg-white flex items-center justify-center">
    <img
      src="/logo.png"
      alt="SmartKisan Logo"
      className="w-full h-full object-contain"
    />
  </div>
  <div>
    <h1 className="text-xl font-bold text-primary">SmartKisan</h1>
    <p className="text-xs text-muted-foreground">
      {t("Smart Farming Platform", "स्मार्ट खेती मंच")}
    </p>
  </div>
</Link>


            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              {navItems.slice(0, 6).map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`text-sm font-medium transition-colors ${
                    isActive(item.path)
                      ? "text-primary border-b-2 border-primary pb-4"
                      : "text-foreground hover:text-primary"
                  }`}
                >
                  {t(item.name, item.nameHi)}
                </Link>
              ))}
            </nav>

            {/* Right side controls */}
            <div className="flex items-center gap-4">
              {/* Language Toggle */}
              <button
                onClick={onLanguageToggle}
                className="px-3 py-2 rounded-lg bg-primary-100 hover:bg-primary-200 text-primary font-medium text-sm transition-colors"
              >
                {isHindi ? "EN" : "हि"}
              </button>

              {/* Settings Icon */}
              <button className="p-2 hover:bg-muted rounded-lg transition-colors hidden sm:flex">
                <Settings className="w-5 h-5 text-foreground" />
              </button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 hover:bg-muted rounded-lg"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden pb-4 space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-2 rounded-lg transition-colors ${
                    isActive(item.path)
                      ? "bg-primary-100 text-primary font-medium"
                      : "hover:bg-primary-50 text-foreground"
                  }`}
                >
                  {t(item.name, item.nameHi)}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Floating Help Button */}
      <button className="fixed bottom-8 right-8 w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent text-white shadow-lg hover:shadow-xl transition-all hover:scale-110 flex items-center justify-center z-40">
        <MessageCircle className="w-6 h-6" />
      </button>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold text-foreground mb-4">
                {t("Product", "उत्पाद")}
              </h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    {t("Features", "विशेषताएं")}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    {t("Pricing", "मूल्य")}
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">
                {t("Company", "कंपनी")}
              </h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    {t("About", "हमारे बारे में")}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    {t("Blog", "ब्लॉग")}
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">
                {t("Support", "सहायता")}
              </h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    {t("Help Center", "सहायता केंद्र")}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    {t("Contact", "संपर्क")}
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">
                {t("Legal", "कानूनी")}
              </h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    {t("Privacy", "गोपनीयता")}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    {t("Terms", "शर्तें")}
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between">
            <p className="text-sm text-muted-foreground">
              © 2024 SmartKisan. {t("All rights reserved.", "सर्वाधिकार सुरक्षित।")}
            </p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Twitter
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Instagram
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
