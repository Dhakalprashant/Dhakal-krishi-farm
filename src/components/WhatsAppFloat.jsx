import { MessageCircle } from "lucide-react";

export default function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/9779847323550"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50
                 bg-green-600 hover:bg-green-700
                 text-white p-4 rounded-full
                 shadow-lg hover:shadow-xl
                 transition-all duration-300
                 hover:scale-110"
      aria-label="Chat with Dhakal Krishi Farm on WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
    </a>
  );
}