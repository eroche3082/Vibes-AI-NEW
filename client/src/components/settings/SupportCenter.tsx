import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useToast } from "@/hooks/use-toast";

const faqs = [
  {
    question: "How do I connect my Spotify account?",
    answer: "Go to Settings > Integrations and click the 'Connect' button next to Spotify. You'll be redirected to Spotify to authorize VIBES AI to access your account."
  },
  {
    question: "How do I purchase tickets through VIBES AI?",
    answer: "When viewing a festival, click on 'Get Tickets' to be redirected to our ticketing partners (Ticketmaster or Eventbrite) where you can complete your purchase."
  },
  {
    question: "Can I download my designs?",
    answer: "Yes! After creating a design in the Fashion Studio, you can download it by clicking the download button. You can also order physical products with your design through our printing partners."
  },
  {
    question: "How does the AR Festival Map work?",
    answer: "The AR Festival Map uses your device's camera to overlay festival information on the real world. Simply point your camera at the festival grounds to see stage information, artist schedules, and more."
  },
  {
    question: "How do I earn VIBES rewards points?",
    answer: "You can earn points by attending festivals, creating designs, sharing experiences, inviting friends, and more. Visit the Rewards section to see all the ways you can earn points."
  }
];

const SupportCenter = () => {
  const toast = useToast();
  const [messageData, setMessageData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setMessageData({
      ...messageData,
      [e.target.name]: e.target.value
    });
  };
  
  const handleSubmitMessage = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    if (!messageData.name || !messageData.email || !messageData.subject || !messageData.message) {
      toast("Please fill in all fields", {
        variant: "destructive",
      });
      return;
    }
    
    // Submit form (would normally be an API call)
    toast("Your message has been sent. We'll get back to you soon!", {
      variant: "success",
    });
    
    // Reset form
    setMessageData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  };
  
  return (
    <div className="space-y-6">
      <Card className="glass-card border-transparent">
        <CardHeader>
          <CardTitle className="text-white">Frequently Asked Questions</CardTitle>
          <CardDescription className="text-gray-300">
            Find answers to common questions about VIBES AI
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b border-gray-800">
                <AccordionTrigger className="text-white hover:text-magenta">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-300">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <Card className="glass-card border-transparent h-full">
            <CardHeader>
              <CardTitle className="text-white">Contact Support</CardTitle>
              <CardDescription className="text-gray-300">
                Send us a message and we'll get back to you as soon as possible
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmitMessage} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Name</label>
                    <Input 
                      name="name"
                      value={messageData.name}
                      onChange={handleInputChange}
                      className="bg-app-dark-light border-gray-700 text-white"
                      placeholder="Your name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Email</label>
                    <Input 
                      name="email"
                      value={messageData.email}
                      onChange={handleInputChange}
                      className="bg-app-dark-light border-gray-700 text-white"
                      placeholder="Your email"
                      type="email"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Subject</label>
                  <Input 
                    name="subject"
                    value={messageData.subject}
                    onChange={handleInputChange}
                    className="bg-app-dark-light border-gray-700 text-white"
                    placeholder="What's this about?"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Message</label>
                  <Textarea 
                    name="message"
                    value={messageData.message}
                    onChange={handleInputChange}
                    className="bg-app-dark-light border-gray-700 text-white resize-none min-h-32"
                    placeholder="How can we help you?"
                  />
                </div>
                
                <div className="flex justify-end">
                  <Button 
                    type="submit"
                    className="bg-magenta hover:bg-magenta-light text-white"
                  >
                    Send Message
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
        
        <div>
          <Card className="glass-card border-transparent h-full">
            <CardHeader>
              <CardTitle className="text-white">Support Information</CardTitle>
              <CardDescription className="text-gray-300">
                Other ways to get help with VIBES AI
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-3 rounded-lg bg-app-dark-light/50">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-app-dark flex items-center justify-center mr-3">
                      <i className="ri-mail-line text-magenta"></i>
                    </div>
                    <div>
                      <h4 className="text-white font-medium">Email Support</h4>
                      <p className="text-sm text-gray-400">support@vibesai.com</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-3 rounded-lg bg-app-dark-light/50">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-app-dark flex items-center justify-center mr-3">
                      <i className="ri-customer-service-2-line text-magenta"></i>
                    </div>
                    <div>
                      <h4 className="text-white font-medium">Live Chat</h4>
                      <p className="text-sm text-gray-400">Available 9 AM - 6 PM PT</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-3 rounded-lg bg-app-dark-light/50">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-app-dark flex items-center justify-center mr-3">
                      <i className="ri-question-answer-line text-magenta"></i>
                    </div>
                    <div>
                      <h4 className="text-white font-medium">Community Forum</h4>
                      <p className="text-sm text-gray-400">Ask the VIBES community</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-3 rounded-lg bg-app-dark-light/50">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-app-dark flex items-center justify-center mr-3">
                      <i className="ri-book-open-line text-magenta"></i>
                    </div>
                    <div>
                      <h4 className="text-white font-medium">Help Center</h4>
                      <p className="text-sm text-gray-400">Browse tutorials and articles</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <Button 
                className="w-full mt-4 bg-app-dark hover:bg-app-dark-lighter border border-gray-700 text-white"
                onClick={() => {
                  toast("Launching live chat...", {
                    variant: "default",
                  });
                }}
              >
                <i className="ri-chat-1-line mr-2"></i>
                Start Live Chat
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SupportCenter;
