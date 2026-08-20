"use client";
import React, { useRef, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Smile, Zap, Target, MessageCircle, CheckCircle, X  } from 'lucide-react';
import { Button } from "@/components/ui/button";

const RestOfHomepage = () => {
  const howItWorksRef = useRef<HTMLElement>(null);
  const testimonialsRef = useRef<HTMLElement>(null);
  const tipsRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const scrollToSection = (sectionId: string) => {
      const section = document.getElementById(sectionId);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
    };

    const handleHashChange = () => {
      if (window.location.hash === '#how-it-works') {
        scrollToSection('how-it-works');
      } else if (window.location.hash === '#testimonials') {
        scrollToSection('testimonials');
      } else if (window.location.hash === '#tips') {
        scrollToSection('tips');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Check hash on initial load

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const benefits = [
    { icon: <Smile className="w-8 h-8 text-primary" />, title: "Personal Touch", description: "Our AI understands wedding dynamics and your unique relationship with the groom, ensuring a speech that feels genuine and heartfelt." },
    { icon: <Zap className="w-8 h-8 text-primary" />, title: "Time-Saving", description: "Generate a full speech draft in minutes, not hours. More time for bachelor party planning!" },
    { icon: <Target className="w-8 h-8 text-primary" />, title: "Perfect Balance", description: "Strike the ideal balance between humor and sentiment, tailored to your preferences and the wedding's tone." },
    { icon: <MessageCircle className="w-8 h-8 text-primary" />, title: "Instant Feedback", description: "Get real-time suggestions and improvements as you refine your speech to perfection." },
  ];

  const howItWorks = [
    { 
      step: 1, 
      title: "Answer a Few Quick Questions", 
      description: "Spend just 5 minutes telling us about you, the groom, and your epic bromance. No essay writing, we promise."
    },
    { 
      step: 2, 
      title: "Our AI Crafts Your Speeches", 
      description: "Sit back while our AI churns out a personalized speech draft. It's like having a pro speechwriter, minus the hefty bar tab."
    },
    { 
      step: 3, 
      title: "Deliver and Enjoy the Applause", 
      description: "Pick your favorite, make any final tweaks, and boom - you're ready to nail that speech. Prepare for high-fives and maybe a few happy tears."
    }
  ];

  const testimonials = [
    { name: "Alex Johnson", role: "Best Man", quote: "BestManAI saved my speech! I was struggling to find the right words, but the AI gave me an amazing starting point that I could easily personalize. It understood the wedding context way better than ChatGPT ever could." },
    { name: "Chris Lee", role: "Best Man", quote: "I'm not a natural writer, but this tool made me sound like a pro. The groom and all the guests loved my speech! The specialized wedding knowledge really showed in the final product." },
  ];

  const faqs = [
    {
      question: "How is BestManAI different from using ChatGPT?",
      answer: "Unlike general AI tools, BestManAI is specifically trained on successful wedding speeches. It understands wedding etiquette, appropriate humor, and the right balance of sentimentality. Our AI also offers specialized features like tone adjustment and audience-specific content suggestions that general AI tools simply can't match."
    },
    {
      question: "What if I'm not satisfied with the generated speech?",
      answer: "We offer a 100% satisfaction guarantee. If you're not happy with your speech, we'll provide a full refund. But with our 98% satisfaction rate, we're confident you'll love your best man speech!"
    },
    {
      question: "I'm not a good writer. Can I still use this?",
      answer: "Absolutely! That's exactly why we created BestManAI. Our AI does the heavy lifting, so you don't need to be Shakespeare to deliver a great speech. We'll guide you through a simple questionnaire, and then our AI will craft a personalized speech based on your answers. You can then easily edit and refine it to make it sound just like you."
    },
    {
      question: "Is my information kept confidential?",
      answer: "Your privacy is our top priority. All the information you provide and the speeches generated are kept strictly confidential and it is not stored."
    },
    {
      question: "How long does it take to get my speech?",
      answer: "The entire process is quick and efficient. You'll spend about 5-10 minutes answering our tailored questions. Then, our AI will generate your speech for you in just a few seconds. So, you can have a polished, personalized speech ready in less than 10 minutes!"
    }
  ];
  interface Feature {
    included: boolean;
    text: string;
  }
  
  interface PricingTierProps {
    title: string;
    originalPrice: string;
    features: Feature[];
    buttonText: string;
    highlighted?: boolean;
  }
  
  const PricingTier: React.FC<PricingTierProps> = ({ title, originalPrice, features, buttonText, highlighted = false }) => (
    <div className={`flex-1 rounded-2xl border bg-card p-6 sm:p-8 ${highlighted ? 'border-primary/40' : 'border-border/60'}`}>
      <div className="mb-5 flex items-center justify-between gap-3">
        <h3 className="font-display text-lg font-medium">{title}</h3>
        <div className="flex items-center rounded-full bg-primary/12 px-3 py-1 text-primary">
          <span className="text-sm font-semibold">Now Free!</span>
        </div>
      </div>
      <div className="mb-6 flex items-baseline justify-center gap-2">
        <span className="mr-2 text-lg text-muted-foreground/60 line-through">{originalPrice}</span>
        <span className="font-display text-3xl font-medium text-primary">$0</span>
      </div>
      <ul className="mb-8 space-y-2.5">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center text-sm">
            {feature.included ? (
              <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
            ) : (
              <X className="w-4 h-4 text-muted-foreground/50 mr-2 flex-shrink-0" />
            )}
            <span className={feature.included ? '' : 'text-muted-foreground/60'}>{feature.text}</span>
          </li>
        ))}
      </ul>
      <a href="/creator#start">
        <Button variant={highlighted ? 'default' : 'secondary'} className="w-full">
          {buttonText}
        </Button>
      </a>
    </div>
  );

  const SectionEyebrow: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <span className="mb-4 block text-center text-xs font-semibold uppercase tracking-[0.2em] text-primary">
      {children}
    </span>
  );
  
  
  const acts = ["Act One", "Act Two", "Act Three"];

  return (
    <div className="bg-background">
      {/* How It Works Section */}
      <section id="how-it-works" ref={howItWorksRef} className="py-20 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionEyebrow>The Playbill</SectionEyebrow>
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-foreground text-center mb-4">How It Works</h2>
          {/* Keyword-anchored link to the generator landing page. The homepage
              carries the most authority on this site, so this is the strongest
              internal signal available for that head term. */}
          <p className="mx-auto mb-14 max-w-2xl text-center leading-relaxed text-muted-foreground">
            Three steps, about five minutes. See the full{' '}
            <Link href="/best-man-speech-generator" className="text-primary hover:underline">
              best man speech generator
            </Link>{' '}
            — what it asks, what it returns, and an example of the output.
          </p>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {howItWorks.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative overflow-hidden rounded-2xl border border-border/60 bg-card p-6 sm:p-8"
              >
                <span className="pointer-events-none absolute right-5 top-4 select-none font-display text-6xl font-medium leading-none text-foreground/[0.07]">
                  {step.step}
                </span>
                <div className="relative">
                  <div className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">{acts[index]}</div>
                  <h3 className="font-display text-xl font-medium mb-2">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-14 text-center">
            <a href="/creator#start">
              <Button size="lg" className="px-8">
                Try It Free
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" ref={testimonialsRef} className="border-y border-border/60 bg-card/40 py-20 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionEyebrow>Reviews From The Wings</SectionEyebrow>
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-foreground text-center mb-12">What Best Men Are Saying</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="relative rounded-2xl border border-border/60 bg-card p-6 sm:p-8"
              >
                <span className="font-display text-5xl leading-none text-primary/30">&ldquo;</span>
                <p className="-mt-3 mb-6 text-lg leading-relaxed text-foreground">{testimonial.quote}</p>
                <div className="font-semibold">{testimonial.name}</div>
                <div className="text-primary text-sm">{testimonial.role}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="tips" ref={tipsRef} className="py-20 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionEyebrow>Why This, Not ChatGPT</SectionEyebrow>
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-foreground text-center mb-12">Why Choose BestManAI?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-2xl border border-border/60 bg-card p-6 transition-colors hover:border-primary/40"
              >
                <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                  {benefit.icon}
                </div>
                <h3 className="font-display text-lg font-medium mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground text-sm">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Output Section */}
      <section className="border-y border-border/60 bg-card/40 py-20 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionEyebrow>A Line From The Cue Card</SectionEyebrow>
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-foreground text-center mb-12">See BestManAI in Action</h2>
          <div className="relative bg-card border border-border/60 rounded-2xl p-6 sm:p-8">
            <div className="absolute -top-3 left-6 rounded-full bg-primary px-4 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-primary-foreground">
              Example Speech Intro
            </div>
            <p className="text-foreground italic leading-relaxed">
              &ldquo;Good evening everyone! I can’t believe this night is finally here.<br /> <br /> My name is Michael, and while Jake and I have no brothers I like to consider us unofficial ones.<br /> <br />I’m also an amateur fortune teller. Years ago, I predicted that Jake would marry someone way out of his league. Emily, thank you for proving me correct...&rdquo;
            </p>
          </div>
          <div className="mt-10 text-center">
            <a href="/creator#start">
              <Button size="lg" className="px-8">
                Generate Your Custom Intro Now For Free
              </Button>
            </a>
          </div>
        </div>
      </section>


      {/* Pricing Section */}
      <section className="py-20 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionEyebrow>Box Office</SectionEyebrow>
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-foreground text-center mb-12">Simple, Transparent Pricing</h2>
          <div className="flex justify-center">
            <div className="w-full max-w-sm">
              <PricingTier
                title="Best Man Speech"
                originalPrice="$4.99"
                features={[
                  { included: true, text: "1 personalized speech" },
                  { included: true, text: "PDF download" },
                  { included: true, text: "Use our highest quality AI model" },
                  { included: true, text: "Ready in under a minute" },
                ]}
                buttonText="Get Started"
                highlighted={true}
              />
            </div>
          </div>
        </div>
      </section>


      {/* FAQ Section */}
      <section className="border-y border-border/60 bg-card/40 py-20 sm:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionEyebrow>Before The Curtain Rises</SectionEyebrow>
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-foreground text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className="rounded-2xl border border-border/60 bg-card p-6"
              >
                <h3 className="font-display text-lg font-medium mb-2 text-foreground">{faq.question}</h3>
                <p className="text-muted-foreground">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative overflow-hidden stage-spotlight py-24 sm:py-32">
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-foreground mb-4">Ready to Craft Your Legendary Speech?</h2>
          <p className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-muted-foreground">Join other best men who have delivered unforgettable speeches with BestManSpeechAI.</p>
          <a href="/creator#start">
            <Button size="lg" className="px-8">
              Start Your Speech Now
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
};

export default RestOfHomepage;