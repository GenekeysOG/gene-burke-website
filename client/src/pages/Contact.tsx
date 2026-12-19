import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CheckCircle, Mail, Loader2, Phone } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

// JotForm API configuration
const JOTFORM_API_KEY = "8c8cea31119f56bfdeeecfe085d02e8e";
const CONTACT_FORM_ID = "260004248937052";

export default function Contact() {
  const [name, setName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [message, setMessage] = useState("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!contactEmail.trim() || !message.trim()) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);

    try {
      // Submit to JotForm API
      // Field mappings: 6=Name, 4=Email, 5=Message
      const formData = new FormData();
      formData.append("submission[6]", name.trim());
      formData.append("submission[4]", contactEmail.trim());
      formData.append("submission[5]", message.trim());

      const response = await fetch(
        `https://api.jotform.com/form/${CONTACT_FORM_ID}/submissions?apiKey=${JOTFORM_API_KEY}`,
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.json();

      if (result.responseCode === 200) {
        setShowSuccessModal(true);
        setName("");
        setContactEmail("");
        setMessage("");
      } else {
        throw new Error(result.message || "Failed to submit form");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      toast.error("Failed to send message. Please try again or email directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-background text-foreground pt-24 pb-24 px-6 md:px-12">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-16"
        >
          {/* Header */}
          <div className="space-y-6">
            <h1 className="font-display text-5xl md:text-7xl text-white uppercase">
              Get in <span className="text-accent">Touch</span>
            </h1>
            <p className="font-sans text-xl font-light text-muted-foreground max-w-2xl">
              For collaborations, music education inquiries, or ongoing connection.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <Phone className="h-5 w-5 text-accent" />
              <a 
                href="tel:267-665-2899" 
                className="font-mono text-lg text-white hover:text-accent transition-colors"
              >
                (267) 665-2899
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="space-y-8">
            <form className="space-y-6" onSubmit={handleContactSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Name</label>
                  <Input 
                    id="name" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={isSubmitting}
                    className="bg-transparent border-white/10 focus:border-accent h-12 text-lg font-light rounded-none"
                    placeholder="Your name"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="contactEmail" className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Email *</label>
                  <Input 
                    id="contactEmail" 
                    type="email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    disabled={isSubmitting}
                    required
                    className="bg-transparent border-white/10 focus:border-accent h-12 text-lg font-light rounded-none"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Message *</label>
                <Textarea 
                  id="message" 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  disabled={isSubmitting}
                  required
                  className="bg-transparent border-white/10 focus:border-accent min-h-[200px] text-lg font-light rounded-none resize-none"
                  placeholder="How can we work together?"
                />
              </div>

              <Button 
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="w-full md:w-auto rounded-none bg-white text-black hover:bg-accent hover:text-white transition-colors font-mono uppercase tracking-widest"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Mail className="mr-2 h-4 w-4" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </div>

          {/* Newsletter Signup - Mailchimp Embed */}
          <div className="pt-16 border-t border-white/10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
              <div className="space-y-4">
                <h3 className="font-display text-2xl text-white uppercase">Join the List</h3>
                <p className="font-sans text-muted-foreground">
                  Occasional updates on music, projects, and teaching. No spam, ever.
                </p>
              </div>

              <div id="mc_embed_signup">
                <form
                  action="https://geneburke.us5.list-manage.com/subscribe/post?u=681b757d49392c31f551e0304&amp;id=16cc329b54&amp;f_id=00912aebf0"
                  method="post"
                  id="mc-embedded-subscribe-form"
                  name="mc-embedded-subscribe-form"
                  className="validate"
                  target="_self"
                  noValidate
                >
                  {/* Honeypot – do not remove */}
                  <div aria-hidden="true" style={{ position: "absolute", left: "-5000px" }}>
                    <input type="text" name="b_681b757d49392c31f551e0304_16cc329b54" tabIndex={-1} defaultValue="" />
                  </div>

                  {/* Response messages */}
                  <div id="mce-responses">
                    <div id="mce-error-response" style={{ display: "none" }} />
                    <div id="mce-success-response" style={{ display: "none" }} />
                  </div>

                  {/* Inline input + submit */}
                  <div className="flex gap-0">
                    <input
                      type="email"
                      name="EMAIL"
                      id="mce-EMAIL"
                      required
                      defaultValue=""
                      placeholder="Email address"
                      className="required email bg-transparent border border-white/10 border-r-0 focus:border-accent focus:outline-none h-12 rounded-none flex-grow px-4 text-foreground placeholder:text-muted-foreground"
                    />
                    <button
                      type="submit"
                      name="subscribe"
                      id="mc-embedded-subscribe"
                      className="h-12 w-12 rounded-none bg-white/10 text-white hover:bg-accent border border-white/10 border-l-0 flex items-center justify-center transition-colors"
                    >
                      →
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>

        </motion.div>
      </div>

      {/* Success Modal */}
      <Dialog open={showSuccessModal} onOpenChange={setShowSuccessModal}>
        <DialogContent className="bg-[#1a1a1a] border-white/10 text-white max-w-md">
          <DialogHeader className="text-center space-y-4">
            <div className="mx-auto">
              <CheckCircle className="w-16 h-16 text-accent" />
            </div>
            <DialogTitle className="font-display font-normal text-3xl uppercase">
              Message Sent
            </DialogTitle>
            <DialogDescription className="text-muted-foreground text-base">
              Thank you for reaching out! I'll get back to you as soon as possible.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-center pt-4">
            <Button
              onClick={() => setShowSuccessModal(false)}
              className="rounded-none bg-white text-black hover:bg-accent hover:text-white transition-colors font-mono uppercase tracking-widest"
            >
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
