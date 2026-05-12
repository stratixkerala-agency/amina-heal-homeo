import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { TestimonialCard } from "@/components/TestimonialCard";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import {
  Heart,
  ShieldCheck,
  Stethoscope,
  Sparkles,
  Bug,
  Activity,
  UserRound,
  Clock,
  MapPin,
  ChevronRight,
  Phone,
  MessageSquare
} from "lucide-react";

export default function Home() {
  const services = [
    {
      title: "Homoeopathy",
      description: "Gentle and effective treatment using high-quality homoeopathic remedies for overall well-being.",
      icon: Heart
    },
    {
      title: "Skin Treatments",
      description: "Specialized care for various skin conditions including eczema, psoriasis, acne, and allergies.",
      icon: Sparkles
    },
    {
      title: "Viral & Infectious Diseases",
      description: "Natural support for recovery from viral infections and boosting the immune system.",
      icon: Bug
    },
    {
      title: "General Consultation",
      description: "Comprehensive health checkups and personalized advice for all age groups.",
      icon: Stethoscope
    },
    {
      title: "Chronic Conditions",
      description: "Long-term management of chronic ailments like arthritis, respiratory issues, and digestive disorders.",
      icon: Activity
    },
    {
      title: "Women's Health",
      description: "Dedicated care for hormonal imbalances, PCOS, and other female-specific health concerns.",
      icon: UserRound
    }
  ];

  const testimonials = [
    {
      content: "She is very kind and friendly, and pays close attention to your concerns. The treatment was very effective.",
      author: "Satisfied Patient",
      role: "Regular Visitor"
    },
    {
      content: "The best homoeopathic clinic in Kollam. Dr. Amina's approach is very professional and caring.",
      author: "Arun Kumar",
      role: "Skin Treatment Patient"
    },
    {
      content: "Highly recommended for chronic conditions. I&apos;ve seen significant improvement in my health.",
      author: "Priya Lakshmi",
      role: "Chronic Care Patient"
    }
  ];

  const faqs = [
    {
      question: "Can Homoeopathy treat mild viral infections?",
      answer: "Yes, Homoeopathy is very effective in managing symptoms of mild viral infections and helps the body's natural defense mechanism to recover faster."
    },
    {
      question: "How long does it take to see results for skin treatments?",
      answer: "The duration varies depending on the severity and nature of the condition. Many patients see improvements within a few weeks of consistent treatment."
    },
    {
      question: "Is prior appointment necessary?",
      answer: "While we do accept walk-ins, we recommend booking an appointment to ensure you receive dedicated time and minimize waiting."
    },
    {
      question: "Are the medicines safe for children?",
      answer: "Absolutely. Homoeopathic medicines are gentle, non-toxic, and very safe for children and infants."
    }
  ];

  return (
    <main className="min-h-screen pt-20">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden px-6 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full nm-inset text-accent font-semibold text-sm mb-6">
              <ShieldCheck size={16} />
              Trusted Multi-speciality Homoeopathy
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Gentle Healing for a <span className="text-accent underline decoration-accent/30 decoration-8 underline-offset-8">Healthier</span> You.
            </h1>
            <p className="text-lg md:text-xl text-slate-500 mb-10 max-w-xl leading-relaxed">
              Dr Amina&apos;s HEAL WITH HOMOEOPATHY provides premium, personalized care focusing on your long-term well-being and natural recovery.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="primary" size="lg" className="px-10">
                Book Appointment
              </Button>
              <Button variant="neumorphic" size="lg" className="px-10 gap-2">
                Our Services
                <ChevronRight size={20} />
              </Button>
            </div>
            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-background bg-slate-200 overflow-hidden nm-extruded flex items-center justify-center font-bold text-slate-400">
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <div>
                <p className="font-bold text-slate-800">500+ Happy Patients</p>
                <div className="flex text-amber-400">
                  {"★★★★★".split("").map((s, i) => <span key={i}>{s}</span>)}
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative w-[300px] h-[300px] md:w-[450px] md:h-[450px]">
              <div className="absolute inset-0 rounded-[40px] nm-extruded rotate-6 bg-accent/5"></div>
              <div className="absolute inset-0 rounded-[40px] nm-extruded -rotate-3 bg-white overflow-hidden p-4">
                <div className="w-full h-full rounded-[32px] bg-slate-100 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-linear-to-br from-accent/10 to-transparent"></div>
                  {/* Placeholder for Doctor Photo */}
                  <div className="text-center p-8 relative z-10">
                    <UserRound size={120} className="mx-auto text-accent/20 mb-4" />
                    <h3 className="text-2xl font-bold text-slate-800">Dr. Amina Nazim</h3>
                    <p className="text-accent font-semibold">BHMS, MD Hom</p>
                  </div>
                </div>
              </div>
              {/* Floating element */}
              <Card className="absolute -bottom-6 -left-6 py-4 px-6 nm-extruded hidden md:flex items-center gap-4 animate-float">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center text-secondary">
                  <Heart size={24} />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Quality Care</p>
                  <p className="font-bold text-slate-800">100% Natural</p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-slate-50/30 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <Card className="aspect-square rounded-[48px] overflow-hidden p-0 nm-extruded">
                <div className="w-full h-full bg-slate-200 flex items-center justify-center">
                  <Activity size={100} className="text-slate-300" />
                </div>
              </Card>
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl"></div>
            </div>
            <div>
              <p className="text-accent font-bold uppercase tracking-widest text-sm mb-4">Meet the Physician</p>
              <h2 className="text-3xl md:text-5xl font-bold mb-8 text-slate-800">Dedicated to Your Health & Well-being</h2>
              <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
                <p>
                  <span className="font-bold text-slate-800">Dr. Amina Nazim (BHMS, MD Hom)</span> is an experienced homoeopath dedicated to providing holistic and evidence-based treatments.
                </p>
                <p>
                  Our clinic specializes in treating a wide range of conditions with a special focus on chronic skin diseases, respiratory issues, and pediatric health. We believe in treating the person, not just the disease.
                </p>
                <p>
                  Every patient at our clinic receives personalized attention, a thorough consultation, and a treatment plan tailored to their unique needs.
                </p>
              </div>
              <div className="mt-10 grid grid-cols-2 gap-6">
                <Card variant="inset" className="p-4">
                  <h4 className="text-2xl font-bold text-accent">BHMS</h4>
                  <p className="text-sm text-slate-500">Qualification</p>
                </Card>
                <Card variant="inset" className="p-4">
                  <h4 className="text-2xl font-bold text-accent">MD Hom</h4>
                  <p className="text-sm text-slate-500">Specialization</p>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="Our Specializations"
            subtitle="Providing a wide range of homeopathic treatments for acute and chronic conditions."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                title={service.title}
                description={service.description}
                icon={service.icon}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="py-24 bg-slate-50/30 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="Why Choose Our Clinic?"
            subtitle="Experience the difference of personalized care and gentle healing."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Personalized Care", desc: "Every treatment plan is unique to you.", icon: UserRound },
              { title: "Experienced Doctor", desc: "Expertise in complex chronic cases.", icon: ShieldCheck },
              { title: "Gentle Healing", desc: "Natural remedies without side effects.", icon: Heart },
              { title: "Modern Approach", desc: "Traditional wisdom meets modern science.", icon: Activity }
            ].map((feature, i) => (
              <Card key={i} className="text-center py-10">
                <div className="w-16 h-16 rounded-full bg-background nm-inset flex items-center justify-center text-accent mx-auto mb-6">
                  <feature.icon size={32} />
                </div>
                <h4 className="text-xl font-bold mb-3">{feature.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{feature.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="Patient Stories"
            subtitle="Hear from those who have experienced our care and healing."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <TestimonialCard
                key={i}
                content={t.content}
                author={t.author}
                role={t.role}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Timings & Locations */}
      <section id="locations" className="py-24 bg-slate-50/30 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="Find Us"
            subtitle="Visit our main clinic or branch at your convenience."
          />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <Clock className="text-accent" />
                <h3 className="text-2xl font-bold">Clinic Timings</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex justify-between items-center py-3 border-b border-slate-200">
                  <span className="font-semibold">Mon – Fri</span>
                  <span className="text-accent font-bold">3:30 PM – 6:30 PM</span>
                </li>
                <li className="flex justify-between items-center py-3 border-b border-slate-200">
                  <span className="font-semibold">Saturday</span>
                  <span className="text-accent font-bold">1:00 PM – 3:00 PM</span>
                </li>
                <li className="flex justify-between items-center py-3">
                  <span className="font-semibold">Sunday</span>
                  <span className="text-slate-400">Holiday</span>
                </li>
              </ul>
            </Card>

            <Card className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <MapPin className="text-accent" />
                <h3 className="text-2xl font-bold">Main Location</h3>
              </div>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Opposite Partha&apos;s Theatre, Mangad / Kallumthazham, Kollam, Kerala – 691004
              </p>
              <Button variant="neumorphic" className="w-full gap-2">
                Get Directions
                <ChevronRight size={18} />
              </Button>
            </Card>

            <Card className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <MapPin className="text-accent" />
                <h3 className="text-2xl font-bold">Branch Office</h3>
              </div>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Opposite Hanuman Temple, Andamukkam, Kollam
              </p>
              <Button variant="neumorphic" className="w-full gap-2">
                Get Directions
                <ChevronRight size={18} />
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* Appointment & FAQ */}
      <section className="py-24 px-6 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-8">Book an Appointment</h2>
            <p className="text-lg text-slate-500 mb-10 leading-relaxed">
              Ready to start your journey towards better health? Fill out the form or reach out to us directly via call or WhatsApp.
            </p>
            <div className="space-y-6 mb-12">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full nm-extruded flex items-center justify-center text-accent">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Call Us</p>
                  <p className="text-xl font-bold text-slate-800">+91 96339 35741</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full nm-extruded flex items-center justify-center text-secondary">
                  <MessageSquare size={24} />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">WhatsApp</p>
                  <p className="text-xl font-bold text-slate-800">+91 96339 35741</p>
                </div>
              </div>
            </div>
            <ContactForm />
          </div>

          <div id="faq">
            <h2 className="text-3xl md:text-5xl font-bold mb-12">Common Questions</h2>
            <div className="space-y-6">
              {faqs.map((faq, i) => (
                <Card key={i} variant="inset" className="p-8">
                  <h4 className="text-xl font-bold mb-3 text-slate-800">{faq.question}</h4>
                  <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Floating Call Button for Mobile */}
      <a
        href="tel:+919633935741"
        className="fixed bottom-8 right-8 w-16 h-16 rounded-full bg-accent text-white flex items-center justify-center shadow-2xl z-50 md:hidden animate-bounce"
      >
        <Phone size={28} />
      </a>

      <Footer />
    </main>
  );
}
