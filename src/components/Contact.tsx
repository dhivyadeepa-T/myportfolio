import { useState, useRef } from "react";
import { Mail, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import emailjs from "emailjs-com";

const Contact = () => {
  const { toast } = useToast();
  const form = useRef<HTMLFormElement>(null);

  // ✅ FIXED: EmailJS field names must match exactly
  const [formData, setFormData] = useState({
    from_name: "",
    from_email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.current) return;

    emailjs
      .sendForm(
        "service_768qpw6",       // ✔ Your Service ID
        "template_96e198t",      // ✔ Your Template ID
        form.current,
        "dJ_QFcHcP1qOLb7Si"      // ✔ Your Public Key
      )
      .then(
        () => {
          toast({
            title: "Message Sent!",
            description: "Thank you for reaching out. I'll get back to you soon.",
          });

          setFormData({
            from_name: "",
            from_email: "",
            message: "",
          });
        },
        () => {
          toast({
            title: "Failed to send message.",
            description: "Please try again later.",
            variant: "destructive",
          });
        }
      );
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <motion.section
      id="contact"
      className="py-20 bg-background"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="container mx-auto px-4">
        {/* Title */}
        <motion.h2
          className="text-3xl md:text-5xl font-heading font-bold text-center mb-4"
          variants={{
            hidden: { opacity: 0, y: 50 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
          }}
        >
          Get In Touch
        </motion.h2>

        {/* Divider */}
        <motion.div
          className="h-1 w-24 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mb-16"
          variants={{
            hidden: { scaleX: 0 },
            visible: {
              scaleX: 1,
              transition: { duration: 0.6, delay: 0.2 },
            },
          }}
        />

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          {/* Left Side Contact Info */}
          <motion.div
            className="space-y-6"
            variants={{
              hidden: { opacity: 0, y: 50 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.6, delay: 0.4 },
              },
            }}
          >
            <div className="bg-card p-8 rounded-2xl border border-border shadow-lg">
              <h3 className="text-2xl font-heading font-bold mb-6 text-foreground">
                Contact Information
              </h3>

              <div className="space-y-4">

                {/* Email */}
                <a
                  href="mailto:dhivyadeepat.aec@gmail.com"
                  className="flex items-center gap-4 p-4 bg-secondary rounded-xl hover:bg-primary/10 hover:border-primary border border-border transition-all group"
                >
                  <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20">
                    <Mail className="text-primary" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-semibold text-foreground">
                      dhivyadeepat.aec@gmail.com
                    </p>
                  </div>
                </a>

                {/* Phone */}
                <a
                  href="tel:9842716032"
                  className="flex items-center gap-4 p-4 bg-secondary rounded-xl hover:bg-primary/10 hover:border-primary border border-border transition-all group"
                >
                  <div className="p-3 bg-accent/10 rounded-lg group-hover:bg-accent/20">
                    <Phone className="text-accent" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="font-semibold text-foreground">9842716032</p>
                  </div>
                </a>

              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="bg-card p-8 rounded-2xl border border-border shadow-lg"
            variants={{
              hidden: { opacity: 0, y: 50 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.6, delay: 0.6 },
              },
            }}
          >
            <h3 className="text-2xl font-heading font-bold mb-6 text-foreground">
              Send a Message
            </h3>

            <form ref={form} onSubmit={handleSubmit} className="space-y-4">

              {/* Name */}
              <Input
                name="from_name"
                placeholder="Your Name"
                value={formData.from_name}
                onChange={handleChange}
                required
                className="bg-secondary border-border focus:border-primary"
              />

              {/* Email */}
              <Input
                name="from_email"
                type="email"
                placeholder="Your Email"
                value={formData.from_email}
                onChange={handleChange}
                required
                className="bg-secondary border-border focus:border-primary"
              />

              {/* Message */}
              <Textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="bg-secondary border-border focus:border-primary resize-none"
              />

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold gap-2 flex items-center justify-center"
              >
                Send Message
                <Send size={18} />
              </Button>

            </form>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;
