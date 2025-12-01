import { useState, useEffect } from "react";
import { Mail, Phone, ArrowDown, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { motion } from "framer-motion";

const Hero = () => {
  const [typedName, setTypedName] = useState("");
  const fullName = "DHIVYADEEPA T";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setTypedName(fullName.slice(0, index + 1));
      index++;
      if (index === fullName.length) clearInterval(interval);
    }, 150);
    return () => clearInterval(interval);
  }, []);

  const handleScrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16"
    >
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-card to-background" />

      {/* Animated Circles */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="max-w-4xl mx-auto text-center space-y-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {/* Profile Photo */}
          <motion.div className="flex justify-center">
            <Avatar className="h-40 w-40 border-4 border-primary shadow-xl">
              <AvatarImage src="/profile-photo.jpg" alt="Dhivyadeepa T" />
              <AvatarFallback className="text-4xl bg-primary/20 text-primary">
                DT
              </AvatarFallback>
            </Avatar>
          </motion.div>

          {/* Name */}
          <motion.h1
            className="text-5xl md:text-7xl font-heading font-bold leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            {typedName}
          </motion.h1>

          <motion.div
            className="h-1 w-32 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
          />

          {/* Subtitle */}
          <motion.h2
            className="text-2xl md:text-4xl font-heading text-primary"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            Web Designer & Web Developer
          </motion.h2>

          {/* Description */}
          <motion.p
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
          >
            Skilled in building responsive, user-friendly websites and experienced in UI/UX, theme customization, and performance optimization, with strong collaboration and adaptability.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, staggerChildren: 0.2 }}
          >
         <a
  href="mailto:dhivyadeepat.aec@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
>
  <Button className="flex items-center gap-2">
    <Mail size={20} /> Get In Touch
  </Button>
</a>

<a
  href="https://drive.google.com/uc?export=download&id=1VxQV6nKuAr73jgoTt9YVfG92kjRoGM_t"
  target="_blank"
  rel="noopener noreferrer"
>
  <Button variant="secondary" className="flex items-center gap-2">
    <Download size={20} /> Download Resume
  </Button>
</a>  
<a href="tel:+919842716032">
    <Button variant="outline" className="flex items-center gap-2">
      <Phone size={20} /> Call Me
    </Button>
  </a>
          </motion.div>

          {/* Scroll Down */}
          <motion.button
            onClick={handleScrollToContact}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 text-primary hover:text-accent transition-colors"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
          >
            <ArrowDown size={32} className="animate-bounce" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
