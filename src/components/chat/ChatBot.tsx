import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { allApps, linkvault, pos, scorecast, xanscan } from "@/lib/apps";

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

const botResponses: Record<string, string> = {
  greeting:
    "Hey! 👋 I'm the XANTECHS assistant. I can tell you about our apps, the tech behind them, or how to get in touch.\n\nTry a command:\n• /apps — see all projects\n• /pos — POS app details\n• /xanscan — XanScan details\n• /linkvault — LinkVault details\n• /scorecast — AI football analytics\n• /contact — get in touch\n• /help — all commands",

  help:
    "Here are all the commands you can use:\n\n📱 **/apps** — list all live projects\n🛒 **/pos** — XANTECHS POS details\n📷 **/xanscan** — XanScan QR & OCR details\n🔗 **/linkvault** — LinkVault details\n**/scorecast** — AI football predictions & live scores\n💬 **/contact** — how to reach me\n🔧 **/tech** — tech stack & tools\n🧭 **/about** — about XANTECHS INNOVATION\n❓ **/help** — show this list\n\nOr just ask a question in plain English!",

  apps:
    `📱 **${allApps.length} Live Products on Google Play:**\n\n🛒 **XANTECHS POS** — Offline point-of-sale with barcode scanning, inventory tracking & stock alerts.\n\n📷 **XanScan** — QR scanner, OCR text extractor, PDF converter & branded QR generator.\n\n🔗 **LinkVault** — Save, organize & manage links privately. Bulk import, QR capture, JSON backup. Zero cloud.\n\n**AI Scorecast** — AI football predictions, live scores, xG stats, H2H analysis and a virtual pick ROI tracker.\n\nType /pos, /xanscan, /linkvault, or /scorecast for deep dives!`,

  pos:
    `🛒 **XANTECHS POS — Offline POS & Inventory**\n\n• Full point-of-sale system with barcode scanner\n• Real-time stock alerts & inventory tracking\n• Receipt printing & billing\n• 100% offline — no internet required\n• Biometric auth & role permissions\n• Voice commands for hands-free use\n• Optional Google Drive backup\n• ${pos.installs} installs on Google Play\n\n🔗 [View on Play Store](https://play.google.com/store/apps/details?id=com.xantechs.pos_store)\n\nBuilt for: small shops, retail stores, supermarkets, wholesalers, kiosks.`,

  xanscan:
    `📷 **XanScan — QR Scanner & PDF Toolkit**\n\n• Instant QR & barcode scanning (works in low light)\n• AI-powered OCR — extract text from images & documents\n• PDF tools: convert, compress, merge, split\n• Custom branded QR code generator with logos\n• All processing happens on-device — nothing uploaded\n• History never leaves your phone\n• ${xanscan.installs} installs on Google Play\n\n🔗 [View on Play Store](https://play.google.com/store/apps/details?id=com.xantechs.qr_ocr)\n\nBuilt for: students, professionals, anyone who scans docs.`,

  linkvault:
    `🔗 **LinkVault — Offline Link Manager**\n\n• Save, organize & search links instantly\n• Bulk import hundreds of URLs in seconds\n• Import links from Google Docs & Sheets automatically\n• QR code & OCR scanning to capture URLs\n• Custom folders, tags & private notes\n• JSON import/export for full data ownership\n• Set reminders for saved links\n• 100% offline, zero cloud, zero tracking\n• ${linkvault.installs} installs on Google Play\n\n🔗 [View on Play Store](https://play.google.com/store/apps/details?id=com.xantechs.linkvault.app)\n\nBuilt for: researchers, students, professionals, content collectors.`,

  scorecast:
    `**AI Scorecast — Football Predictions & Live Analytics**\n\n• Daily 1X2, Double Chance, Over/Under and BTTS probabilities\n• Model confidence, value indicators and clear reasoning\n• Live scores, timelines, momentum and expected goals (xG)\n• Team form and head-to-head analytics\n• Custom leagues and push alerts\n• Virtual 1-unit pick tracker with ROI charts\n\nPredictions are statistical estimates, not guarantees. The app does not accept real-money wagers.\n\n[View on Play Store](${scorecast.url})`,

  contact:
    "📬 **Get in touch:**\n\n📧 **Email:** Xantechs00@gmail.com\n⏱️ **Response time:** Within 24 hours\n🌍 **Location:** Remote-first, Worldwide\n\nYou can also use the contact form on this page — just scroll down to the Contact section!",

  tech:
    "🔧 **Tech Stack & Tools:**\n\n**Mobile:**\n• Flutter & Dart\n• Kotlin & Jetpack Compose\n• SQLite & Room for offline data\n• ML Kit & TensorFlow Lite for on-device AI\n• Firebase Messaging for alerts\n• Statistical models for football analytics\n\n**Web:**\n• React, TypeScript, Vite\n• Tailwind CSS & shadcn/ui\n• Three.js for 3D elements\n\n**Design philosophy:**\n• Offline-first where it matters\n• Connected when live data is the product\n• Transparent data practices\n• Clear optional upgrades, no dark patterns",

  about:
    `🧭 **About XANTECHS INNOVATION**\n\nXANTECHS INNOVATION is an independent product studio building useful mobile and web software.\n\n✨ **Philosophy:** Build thoughtful tools that respect your time and data.\n🎯 **Focus:** Private offline tools and connected football analytics\n📱 **Live products:** ${allApps.length} on Google Play\n🌍 **Location:** Remote-first, worldwide\n\nEvery product is designed, engineered, and shipped end to end — from wireframe to Play Store listing.`,

  offline:
    "🌐 **Offline-first Design**\n\nPOS, XanScan and LinkVault are built to keep working without an internet connection.\n\n• POS runs a full SQLite engine locally\n• XanScan processes OCR and QR on-device\n• LinkVault stores everything in local storage\n\nAI Scorecast caches downloaded fixtures for quick access, but needs a connection for current scores, odds and predictions.",

  privacy:
    "🔒 **Privacy by Default**\n\nXANTECHS apps require no account and do not sell personal data.\n\n• POS, XanScan and LinkVault keep core data on-device\n• AI Scorecast keeps tracked picks and preferences on-device\n• AI Scorecast uses anonymous Firebase Analytics and Crashlytics\n• The free AI Scorecast version serves Google AdMob ads\n• Optional PRO removes ads\n\nEach app's data practices are described in its privacy policy.",

  fallback:
    "I'm not sure I understood that. Here's what I can help with:\n\n📱 **/apps** — see all projects\n🛒 **/pos** — POS app details\n📷 **/xanscan** — XanScan details\n🔗 **/linkvault** — LinkVault details\n**/scorecast** — AI football analytics\n💬 **/contact** — how to reach me\n🔧 **/tech** — tech stack\n🧭 **/about** — about XANTECHS\n\nOr just ask me about the apps, tech, privacy, or anything else!",
};

const findResponse = (input: string): string => {
  const trimmed = input.trim();
  const lower = trimmed.toLowerCase();

  // Command detection
  if (trimmed.startsWith("/")) {
    const cmd = lower.replace("/", "").trim();
    if (cmd === "help") return botResponses.help;
    if (cmd === "apps" || cmd === "projects") return botResponses.apps;
    if (cmd === "pos") return botResponses.pos;
    if (cmd === "xanscan" || cmd === "scan" || cmd === "qr") return botResponses.xanscan;
    if (cmd === "linkvault" || cmd === "links" || cmd === "vault") return botResponses.linkvault;
    if (cmd === "scorecast" || cmd === "football" || cmd === "predictions" || cmd === "soccer") return botResponses.scorecast;
    if (cmd === "contact" || cmd === "email") return botResponses.contact;
    if (cmd === "tech" || cmd === "stack") return botResponses.tech;
    if (cmd === "about") return botResponses.about;
    return `Unknown command: \`${trimmed}\`\n\nType /help to see all available commands.`;
  }

  // Natural language matching
  if (lower.match(/^(hi|hello|hey|greetings|good morning|good afternoon|yo|sup)/)) {
    return botResponses.greeting;
  }
  if (lower.match(/(all apps|all products|projects|what.*built|what.*made|portfolio|your work)/)) {
    return botResponses.apps;
  }
  if (lower.match(/(scorecast|football|soccer|prediction|live.score|match.analytics|xg|odds|roi.tracker)/)) {
    return botResponses.scorecast;
  }
  if (lower.match(/(pos|point.of.sale|barcode|inventory|stock|checkout|receipt|billing|retail|shop)/)) {
    return botResponses.pos;
  }
  if (lower.match(/(xanscan|qr|ocr|scan|pdf|text.extract|barcode.scan|document)/)) {
    return botResponses.xanscan;
  }
  if (lower.match(/(linkvault|link.vault|bookmark|save.link|url|link.manager|link.organizer)/)) {
    return botResponses.linkvault;
  }
  if (lower.match(/(contact|reach|email|get.in.touch|talk|message|hire|collab)/)) {
    return botResponses.contact;
  }
  if (lower.match(/(tech|technology|stack|framework|tools|languages|kotlin|react|how.*built)/)) {
    return botResponses.tech;
  }
  if (lower.match(/(about|who|xantechs|company|brand|studio|builder|maker)/)) {
    return botResponses.about;
  }
  if (lower.match(/(offline|no.internet|without.wifi|works.offline|no.connection)/)) {
    return botResponses.offline;
  }
  if (lower.match(/(privacy|private|tracking|data|secure|security|no.track)/)) {
    return botResponses.privacy;
  }
  if (lower.match(/(help|command|what.can.you|how.do.i)/)) {
    return botResponses.help;
  }

  return botResponses.fallback;
};

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: botResponses.greeting,
      isBot: true,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      isBot: false,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    const currentInput = input;
    setInput("");
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const response = findResponse(currentInput);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response,
        isBot: true,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 500 + Math.random() * 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickActions = [
    { label: "📱 My Apps", query: "/apps" },
    { label: "🔧 Tech Stack", query: "/tech" },
    { label: "💬 Contact", query: "/contact" },
  ];

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full gradient-primary shadow-glow flex items-center justify-center transition-all duration-300 hover:scale-110",
          isOpen && "rotate-90"
        )}
        aria-label="Toggle chat"
      >
        {isOpen ? (
          <X className="w-6 h-6 text-primary-foreground" />
        ) : (
          <MessageCircle className="w-6 h-6 text-primary-foreground" />
        )}
      </button>

      {/* Chat Window */}
      <div
        className={cn(
          "fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-48px)] bg-card border border-border rounded-2xl shadow-2xl transition-all duration-300 overflow-hidden",
          isOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
        )}
      >
        {/* Header */}
        <div className="gradient-primary p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
              <Bot className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-semibold text-primary-foreground">
                XANTECHS Assistant
              </h3>
              <p className="text-xs text-primary-foreground/80">
                Ask about my apps · Type /help
              </p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="h-[350px] overflow-y-auto p-4 space-y-4 bg-background/50">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "flex gap-2",
                message.isBot ? "justify-start" : "justify-end"
              )}
            >
              {message.isBot && (
                <div className="w-8 h-8 rounded-full gradient-primary flex-shrink-0 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-primary-foreground" />
                </div>
              )}
              <div
                className={cn(
                  "max-w-[80%] rounded-2xl px-4 py-2.5 text-sm",
                  message.isBot
                    ? "bg-secondary text-secondary-foreground rounded-tl-none"
                    : "gradient-primary text-primary-foreground rounded-tr-none"
                )}
              >
                <p className="whitespace-pre-wrap leading-relaxed">
                  {message.text}
                </p>
              </div>
              {!message.isBot && (
                <div className="w-8 h-8 rounded-full bg-muted flex-shrink-0 flex items-center justify-center">
                  <User className="w-4 h-4 text-muted-foreground" />
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-2 justify-start">
              <div className="w-8 h-8 rounded-full gradient-primary flex-shrink-0 flex items-center justify-center">
                <Bot className="w-4 h-4 text-primary-foreground" />
              </div>
              <div className="bg-secondary rounded-2xl rounded-tl-none px-4 py-3">
                <div className="flex gap-1">
                  <span
                    className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce"
                    style={{ animationDelay: "0ms" }}
                  />
                  <span
                    className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce"
                    style={{ animationDelay: "150ms" }}
                  />
                  <span
                    className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce"
                    style={{ animationDelay: "300ms" }}
                  />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Actions */}
        {messages.length === 1 && (
          <div className="px-4 pb-2 flex flex-wrap gap-2">
            {quickActions.map((action) => (
              <button
                key={action.label}
                onClick={() => {
                  setInput(action.query);
                  setTimeout(() => handleSend(), 100);
                }}
                className="text-xs px-3 py-1.5 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
              >
                {action.label}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="p-4 border-t border-border bg-card">
          <div className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask about my apps or type /help..."
              className="flex-1 bg-background border-border"
              disabled={isTyping}
            />
            <Button
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              size="icon"
              className="gradient-primary shadow-glow"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChatBot;
