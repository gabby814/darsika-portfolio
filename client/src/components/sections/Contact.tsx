import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import GlassCard from "../ui/GlassCard";
import { Mail, Phone, MapPin, Send, Linkedin } from "lucide-react";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export default function Contact() {
  const { toast } = useToast();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    toast({
      title: "Message Sent!",
      description: "Thanks for reaching out. I'll get back to you soon.",
    });
    form.reset();
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-white">
            Let's <span className="text-cyan-400">Connect</span>
          </h2>
          <p className="text-white/60 max-w-xl mx-auto">
            Have a project in mind or want to discuss new opportunities? I'm always open to interesting conversations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            variants={containerVariants}
          >
            <GlassCard className="p-8 h-full">
              <motion.h3 variants={itemVariants} className="text-2xl font-bold text-white mb-8">Contact Information</motion.h3>
              
              <motion.div className="space-y-8" variants={containerVariants}>
                <motion.a 
                  variants={itemVariants}
                  href="mailto:darsikanagaraja@gmail.com" 
                  className="flex items-center gap-4 group cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
                    <Mail className="text-white group-hover:text-cyan-400" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-white/50">Email Me</p>
                    <p className="text-white font-medium group-hover:text-cyan-400 transition-colors">darsikanagaraja@gmail.com</p>
                  </div>
                </motion.a>

                <motion.a 
                  variants={itemVariants}
                  href="tel:+94765448776" 
                  className="flex items-center gap-4 group cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-purple-500/20 transition-colors">
                    <Phone className="text-white group-hover:text-purple-400" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-white/50">Call Me</p>
                    <p className="text-white font-medium group-hover:text-purple-400 transition-colors">+94 765 448 776</p>
                  </div>
                </motion.a>

                <motion.div variants={itemVariants} className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                    <MapPin className="text-white group-hover:text-blue-400" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-white/50">Location</p>
                    <p className="text-white font-medium">Colombo, Sri Lanka</p>
                  </div>
                </motion.div>

                <motion.a 
                  variants={itemVariants}
                  href="https://linkedin.com/in/darsika-nagaraja-25584b338" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-4 group cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-blue-600/20 transition-colors">
                    <Linkedin className="text-white group-hover:text-blue-500" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-white/50">Social</p>
                    <p className="text-white font-medium group-hover:text-blue-500 transition-colors">Connect on LinkedIn</p>
                  </div>
                </motion.a>
              </motion.div>
            </GlassCard>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            variants={containerVariants}
          >
            <GlassCard className="p-8">
              <motion.h3 variants={itemVariants} className="text-2xl font-bold text-white mb-6">Send a Message</motion.h3>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="form-contact">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/70">Name</FormLabel>
                        <FormControl>
                          <Input data-testid="input-name" placeholder="Your Name" {...field} className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-cyan-500/50 focus:ring-cyan-500/20" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/70">Email</FormLabel>
                        <FormControl>
                          <Input data-testid="input-email" placeholder="your@email.com" {...field} className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-cyan-500/50 focus:ring-cyan-500/20" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/70">Message</FormLabel>
                        <FormControl>
                          <Textarea data-testid="textarea-message" placeholder="How can I help you?" {...field} className="min-h-[120px] bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-cyan-500/50 focus:ring-cyan-500/20" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button data-testid="button-submit-message" type="submit" disabled={form.formState.isSubmitting} className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold py-6 shadow-lg shadow-cyan-500/25 border-0 disabled:opacity-50 disabled:cursor-not-allowed transition-all">
                    {form.formState.isSubmitting ? "Sending..." : "Send Message"} <Send className="ml-2 w-4 h-4" />
                  </Button>
                </form>
              </Form>
            </GlassCard>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
