import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AppContext from "@/components/sections/AppContext";
import { SCORECAST_SEO, useSEO } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Bell,
  BrainCircuit,
  Download,
  LineChart,
  Palette,
  ShieldCheck,
  Star,
  Trophy,
} from "lucide-react";
import { decodeHtml, hasRating, scorecast, sizedImg } from "@/lib/apps";

const PLAY_URL = scorecast.url || "https://play.google.com/store/apps/details?id=com.xantechs.predictions";
const APP_ICON = scorecast.icon ? sizedImg(scorecast.icon, 240) : "";
const SCREENSHOTS = Array.from(new Set(scorecast.screenshots ?? [])).map((src) => sizedImg(src, 526));

const metrics = [
  { value: "100+", label: "Competitions" },
  { value: "1X2", label: "Model probabilities" },
  { value: "Live xG", label: "Match analytics" },
  { value: "1-unit", label: "Virtual ROI tracker" },
];

const steps = [
  {
    number: "01",
    icon: Trophy,
    title: "Choose your competitions",
    text: "Follow the leagues and clubs you care about, with top competitions prioritized for faster matchday browsing.",
  },
  {
    number: "02",
    icon: BrainCircuit,
    title: "Read the model verdict",
    text: "Compare AI probabilities with market odds and see confidence, value indicators and the reasoning behind each featured pick.",
  },
  {
    number: "03",
    icon: Activity,
    title: "Track the match live",
    text: "Follow minute-by-minute scores, goals, cards, possession, shots, momentum and expected goals as the match unfolds.",
  },
  {
    number: "04",
    icon: LineChart,
    title: "Review virtual performance",
    text: "Use the 1-unit simulation to inspect win rate, streaks, cumulative profit and ROI over time without placing real bets.",
  },
];

const features = [
  {
    icon: BrainCircuit,
    title: "AI Football Predictions",
    text: "Daily 1X2, Double Chance, Over/Under and BTTS probabilities with transparent confidence scores and model summaries.",
  },
  {
    icon: Activity,
    title: "Live Match Center",
    text: "Real-time scores, timelines, goal alerts, cards, momentum, shots and xG in one visual match view.",
  },
  {
    icon: BarChart3,
    title: "Form & H2H Analytics",
    text: "Compare recent form, head-to-head meetings and probability rings before making your own assessment.",
  },
  {
    icon: LineChart,
    title: "Verified Pick Tracker",
    text: "Track pending and settled picks with a virtual 1-unit staking model, profit chart, streaks and average odds.",
  },
  {
    icon: Bell,
    title: "Leagues & Push Alerts",
    text: "Customize your feed across 100+ leagues and receive notifications for kickoff, goals and featured predictions.",
  },
  {
    icon: Palette,
    title: "Your Matchday Style",
    text: "Switch between dark, light and system themes, choose accent colors, and set your preferred odds and time formats.",
  },
];

const AIScorecast = () => {
  useSEO(SCORECAST_SEO);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section className="relative min-h-[80vh] flex items-center gradient-hero overflow-hidden">
          <div className="absolute inset-0 opacity-40" aria-hidden="true">
            <div className="absolute top-20 right-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          </div>

          <div className="container mx-auto px-4 pt-24 pb-16 relative z-10">
            <div className="max-w-3xl mx-auto text-center space-y-8 animate-fade-in">
              <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground text-sm font-medium">
                <Star className="w-4 h-4 fill-primary text-primary" />
                {scorecast.installs ? `${scorecast.installs} installs · Live on Google Play` : "Live on Google Play"}
                {hasRating(scorecast) && (
                  <>
                    <span className="text-muted-foreground/60">·</span>
                    <span className="font-mono">{scorecast.scoreText}★</span>
                  </>
                )}
              </div>

              {APP_ICON && (
                <div className="flex justify-center">
                  <img src={APP_ICON} alt="AI Scorecast app icon" width={88} height={88} className="w-22 h-22 rounded-3xl shadow-glow" />
                </div>
              )}

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-gradient">AI Scorecast</span>
                <span className="text-foreground"> — Football Predictions, Soccer Tips &amp; Live Scores</span>
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                {decodeHtml(scorecast.summary) ||
                  "AI-powered football predictions, live scores, xG statistics and data-driven match insights in one fast, visual app."}
              </p>

              <p className="text-sm text-muted-foreground">
                Listed on Google Play as{" "}
                <span className="font-semibold text-foreground">
                  {scorecast.title || "Football Predictions Scorecast"}
                </span>
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href={PLAY_URL} target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="gradient-primary w-full sm:w-auto group">
                    <Download className="mr-2 w-5 h-5" />
                    Get it on Google Play
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </a>
                <a href="#how-it-works">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto">See How It Works</Button>
                </a>
              </div>

              <p className="text-xs text-muted-foreground/80">
                Predictions are statistical estimates for informational purposes only. AI Scorecast does not accept wagers or guarantee match outcomes.
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 bg-background border-b border-border">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto text-center">
              {metrics.map((metric) => (
                <div key={metric.label} className="space-y-1">
                  <p className="text-2xl md:text-3xl font-bold text-gradient">{metric.value}</p>
                  <p className="text-sm text-muted-foreground">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
              <p className="text-primary font-semibold tracking-wide uppercase text-sm">App Preview</p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">Straight from Google Play</h2>
              <p className="text-muted-foreground text-lg">Real screenshots of the live app — from model verdicts to the virtual pick tracker.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
              {SCREENSHOTS.map((src, index) => (
                <div key={src} className="rounded-2xl overflow-hidden border border-border bg-card shadow-card hover:shadow-glow transition-shadow">
                  <img src={src} alt={`AI Scorecast screenshot ${index + 1}`} loading="lazy" className="w-full h-auto block" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <p className="text-primary font-semibold tracking-wide uppercase text-sm">How It Works</p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">From Kickoff to Model Review</h2>
              <p className="text-muted-foreground text-lg">Follow the fixture, understand the probabilities and track the model over time.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <Card key={step.number} className="border-border hover:border-primary/40 transition-colors">
                    <CardHeader>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center">
                          <Icon className="w-6 h-6 text-primary" />
                        </div>
                        <span className="text-xs font-mono text-primary">STEP {step.number}</span>
                      </div>
                      <CardTitle className="text-lg">{step.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base text-muted-foreground">{step.text}</CardDescription>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-24 bg-secondary/40">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <p className="text-primary font-semibold tracking-wide uppercase text-sm">What's Inside</p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">Football predictions, backed by a real model</h2>
              <p className="text-muted-foreground text-lg">Pre-match models, live data and performance tracking in one cohesive matchday experience.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <Card key={feature.title} className="border-border">
                    <CardHeader>
                      <div className="w-11 h-11 rounded-xl bg-accent flex items-center justify-center mb-3">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base text-muted-foreground">{feature.text}</CardDescription>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-6 p-8 rounded-2xl bg-primary/5 border border-primary/20">
              <ShieldCheck className="w-10 h-10 text-primary shrink-0" />
              <div className="space-y-3">
                <h2 className="text-2xl font-bold text-foreground">Transparent by Design</h2>
                <p className="text-muted-foreground leading-relaxed">
                  AI Scorecast presents probabilities, confidence indicators and model reasoning so you can understand the estimate instead of treating it as a guarantee. The pick tracker is a virtual analytical simulation, not a gambling service.
                </p>
                <p className="text-sm text-muted-foreground">
                  Tracked picks and preferences stay on your device. The free version includes Google AdMob ads; AI Scorecast PRO is an optional upgrade that removes ads.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-secondary/40">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-6 p-10 rounded-3xl border border-border bg-card shadow-card">
              <Trophy className="w-12 h-12 mx-auto text-primary" />
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">Predictions you can check against the result</h2>
              <p className="text-muted-foreground text-lg">
                Get daily AI football predictions, live scores, xG stats and a clear view of model performance with AI Scorecast.
              </p>
              <a href={PLAY_URL} target="_blank" rel="noopener noreferrer" className="inline-block">
                <Button size="lg" className="gradient-primary group">
                  <Download className="mr-2 w-5 h-5" />
                  Get it on Google Play
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>
          </div>
        </section>

        <AppContext seo={SCORECAST_SEO} context="Football predictions and live match analytics - daily AI picks, xG breakdowns, fixtures, results and model tracking across 100+ competitions." />
      </main>
      <Footer />
    </div>
  );
};

export default AIScorecast;
