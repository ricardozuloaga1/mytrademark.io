'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Navigation } from '@/components/navigation'
import { Accordion } from '@/components/ui/accordion'
import { AnimatedSection, SlideIn, FadeIn } from '@/components/animated-section'
import { ArrowRight, CheckCircle, Shield, Clock, Zap, FileText, Bell } from 'lucide-react'

const faqItems = [
  {
    question: 'How long does the trademark registration process take?',
    answer:
      'The entire process typically takes 8-12 months from filing to registration. We file your application within 3-5 business days after attorney review. The USPTO examination process takes 3-6 months, and if approved, publication and registration take an additional 3-4 months.',
  },
  {
    question: "What's included in your service?",
    answer:
      'Our service includes a comprehensive trademark search, expert attorney review of your application, USPTO filing, real-time status tracking, document storage, and email notifications for all status changes. We also provide support throughout the entire process.',
  },
  {
    question: 'Do I really need an attorney to file a trademark?',
    answer:
      "While you can file directly with the USPTO, having an attorney review your application significantly increases your chances of approval. Our attorneys ensure proper classification, accurate descriptions, and compliance with USPTO requirements, helping you avoid costly rejections.",
  },
  {
    question: 'What if my application is rejected?',
    answer:
      "If the USPTO issues an Office Action (rejection), we'll notify you immediately and explain your options. Our attorneys can help you respond appropriately. While we can't guarantee approval, our expert review process minimizes the risk of common rejection reasons.",
  },
  {
    question: 'Can I track my application status?',
    answer:
      'Yes! You get access to a secure client portal where you can track your application status in real-time, view documents, check deadlines, and communicate with us. We also send email notifications for all important updates.',
  },
  {
    question: 'Is my information secure?',
    answer:
      'Absolutely. We use bank-level encryption for all data transmission and storage. Your information is protected by attorney-client privilege and stored securely in compliance with legal and data protection standards.',
  },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 to-white">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-32">
          <div className="grid gap-12 md:grid-cols-2 md:gap-16">
            <SlideIn direction="left" className="flex flex-col justify-center">
              <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-gray-900 md:text-5xl lg:text-6xl">
                Affordable Trademark Registration for Your Business
              </h1>
              <p className="mb-8 text-xl text-gray-600">
                File your trademark application in minutes. Expert attorney review included.
              </p>
              <div className="mb-8 flex flex-wrap gap-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Clock className="h-5 w-5 text-primary-600" />
                  <span>Same-day filing</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Shield className="h-5 w-5 text-primary-600" />
                  <span>Attorney-reviewed</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <CheckCircle className="h-5 w-5 text-primary-600" />
                  <span>Secure & confidential</span>
                </div>
              </div>
              <div>
                <Button size="lg" className="group" onClick={() => (window.location.href = '/intake/contact')}>
                  Start Your Application
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
            </SlideIn>

            <SlideIn direction="right" className="flex items-center justify-center">
              <div className="relative h-96 w-full rounded-xl border border-gray-200 bg-gradient-to-br from-primary-100 to-primary-50 shadow-2xl">
                {/* Placeholder for hero image/illustration */}
                <div className="flex h-full items-center justify-center text-gray-400">
                  <span className="text-sm">App Interface Preview</span>
                </div>
              </div>
            </SlideIn>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-bold text-gray-900">How It Works</h2>
            <p className="text-lg text-gray-600">Three simple steps to protect your brand</p>
          </FadeIn>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                step: '1',
                title: 'Complete Application',
                description:
                  'Fill out our simple online form with your trademark details. Takes about 15 minutes.',
                delay: 0,
              },
              {
                step: '2',
                title: 'Attorney Review',
                description:
                  'A licensed attorney reviews your application for accuracy and completeness.',
                delay: 0.1,
              },
              {
                step: '3',
                title: 'USPTO Filing',
                description:
                  'We file with the USPTO and provide ongoing status tracking until registration.',
                delay: 0.2,
              },
            ].map((item) => (
              <AnimatedSection key={item.step} delay={item.delay}>
                <Card className="h-full text-center transition-all hover:shadow-md hover:-translate-y-1">
                  <CardHeader>
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary-100">
                      <span className="text-2xl font-bold text-primary-700">{item.step}</span>
                    </div>
                    <CardTitle>{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">{item.description}</CardDescription>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-bold text-gray-900">Everything You Need</h2>
            <p className="text-lg text-gray-600">
              Comprehensive trademark services in one platform
            </p>
          </FadeIn>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Shield,
                title: 'Expert Attorney Review',
                description:
                  'Every application reviewed by a licensed trademark attorney before filing.',
                delay: 0,
              },
              {
                icon: Zap,
                title: 'Fast Processing',
                description: 'Applications filed within 3-5 business days after payment.',
                delay: 0.1,
              },
              {
                icon: Bell,
                title: 'Real-time Tracking',
                description: 'Monitor your application status 24/7 through your secure portal.',
                delay: 0.2,
              },
              {
                icon: FileText,
                title: 'Secure Document Storage',
                description: 'All your trademark documents stored securely and accessible anytime.',
                delay: 0.3,
              },
              {
                icon: CheckCircle,
                title: 'Automated Updates',
                description: 'Get notified instantly when your trademark status changes.',
                delay: 0.4,
              },
              {
                icon: Shield,
                title: 'Bank-Level Security',
                description:
                  'Your data protected with enterprise-grade encryption and security.',
                delay: 0.5,
              },
            ].map((feature) => (
              <AnimatedSection key={feature.title} delay={feature.delay}>
                <div className="rounded-lg bg-white p-6 transition-all hover:shadow-md">
                  <feature.icon className="mb-4 h-12 w-12 text-primary-600" />
                  <h3 className="mb-2 text-lg font-semibold text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-bold text-gray-900">Transparent Pricing</h2>
            <p className="text-lg text-gray-600">No hidden fees. No surprises.</p>
          </FadeIn>

          <AnimatedSection className="mx-auto max-w-3xl">
            <Card className="border-2 border-primary-200 bg-white shadow-lg transition-all hover:shadow-xl">
              <CardHeader className="border-t-4 border-primary-600">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-2xl">Complete Service</CardTitle>
                  <Badge variant="primary">Best Value</Badge>
                </div>
                <CardDescription className="mt-4 text-base">
                  Everything you need to register your trademark
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 pt-6">
                <div className="space-y-3">
                  {[
                    'USPTO filing fee ($250 per class)',
                    'Attorney service fee ($XXX)',
                    'Comprehensive application review',
                    'Real-time status tracking',
                    'Secure document storage',
                    'Email notifications',
                    'Dedicated support',
                  ].map((feature) => (
                    <div key={feature} className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 flex-shrink-0 text-success-600" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-gray-200 pt-6">
                  <Button size="lg" className="w-full" onClick={() => (window.location.href = '/intake/contact')}>
                    Get Started Today
                  </Button>
                </div>
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="bg-gray-50 py-20">
        <div className="mx-auto max-w-4xl px-6">
          <FadeIn className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-bold text-gray-900">Frequently Asked Questions</h2>
            <p className="text-lg text-gray-600">
              Everything you need to know about trademark registration
            </p>
          </FadeIn>

          <AnimatedSection>
            <Accordion items={faqItems} />
          </AnimatedSection>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="bg-primary-600 py-20 text-white">
        <FadeIn className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="mb-4 text-4xl font-bold">Ready to Protect Your Brand?</h2>
          <p className="mb-8 text-xl opacity-90">
            Join hundreds of businesses who trust TrademarkPilot™ for their trademark needs.
          </p>
          <Button size="lg" variant="secondary" className="group" onClick={() => (window.location.href = '/intake/contact')}>
            Start Your Application
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </FadeIn>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-gray-900 py-12 text-gray-400">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="mb-4 text-xl font-bold text-white">TrademarkPilot™</div>
              <p className="text-sm">Professional trademark registration made simple.</p>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-semibold text-white">Product</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#how-it-works" className="hover:text-white">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-white">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-semibold text-white">Support</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#faq" className="hover:text-white">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-semibold text-white">Legal</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; {new Date().getFullYear()} TrademarkPilot™. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
