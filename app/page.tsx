"use client"; // Required because this component renders client-only code (ParticlesBackground)

import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ParticlesBackground from "@/components/ParticlesBackground";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Recycle, Leaf, Zap, Shield } from "lucide-react";
import Link from "next/link"; // Required for Next.js Link

const Home = () => {
  return (
    // Applied the gradient background to the entire page wrapper for a seamless look
    <div className="min-h-screen" style={{ background: 'var(--gradient-hero)' }}>
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-48 pb-36 px-20 overflow-hidden">
        <ParticlesBackground />
        <div className="container mx-3 text-center relative z-10">
          <div className="inline-block mb-4 px-4 py-2 bg-primary/10 rounded-full border border-primary/20 animate-fade-in">
            <span className="text-primary text-2xl text-sm">Coming Soon</span>
          </div>
          <h1 className="text-6xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent animate-fade-in delay-100">
            Redefining Waste.
            <br />
            Restoring Value.
          </h1>
        </div>
      </section>

      {/* Mission Section - Seamless background applied */}
      <section className="py-5 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-5">
            <h2 className="text-4xl font-bold mb-2 text-foreground">Our Mission</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We reclaim, regenerate, and reimagine technology's lifecycle, turning sunset into sunrise for critical materials.
            </p>
          </div>
        </div>
      </section>

      {/* Features Grid - Seamless background applied */}
      <section className="py-5 pb-12 pt-2 px-6 mb-0">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 hover:shadow-2xl transition-all duration-300 border-border/50 hover:-translate-y-2 group">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4 group-hover:animate-float">
                <Recycle className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Advanced Recycling</h3>
              <p className="text-muted-foreground">
                State-of-the-art technology to recover valuable materials from e-waste.
              </p>
            </Card>

            <Card className="p-6 hover:shadow-2xl transition-all duration-300 border-border/50 hover:-translate-y-2 group">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-secondary to-primary flex items-center justify-center mb-4 group-hover:animate-float">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Eco-Friendly</h3>
              <p className="text-muted-foreground">
                Zero-waste processes that minimize environmental impact at every step.
              </p>
            </Card>

            <Card className="p-6 hover:shadow-2xl transition-all duration-300 border-border/50 hover:-translate-y-2 group">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent to-secondary flex items-center justify-center mb-4 group-hover:animate-float">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Efficient Process</h3>
              <p className="text-muted-foreground">
                Streamlined operations ensuring quick turnaround and maximum recovery rates.
              </p>
            </Card>

            <Card className="p-6 hover:shadow-2xl transition-all duration-300 border-border/50 hover:-translate-y-2 group">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 group-hover:animate-float">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Certified Safe</h3>
              <p className="text-muted-foreground">
                Meeting all environmental and safety standards with full compliance.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;