import { useEffect } from "react";
import { useLocation } from "react-router";
import { motion } from "motion/react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import {
  Mail, Phone, MapPin, Send,
  Rocket, GraduationCap, Sparkles, Megaphone,
  CheckCircle, Globe, Shield, TreePine, Award
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ecoAssets } from "../data/ecoAssets";

export function Sponsors() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash === '#contact') {
      const element = document.getElementById('contact');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [hash]);

  const currentPartners = [
    { name: "Green Earth Foundation", type: "Environmental NGO", logo: ecoAssets.sponsorPartner1 },
    { name: "EcoTech Solutions", type: "Corporate Partner", logo: ecoAssets.sponsorPartner2 },
    { name: "Lagos Recycling Corp", type: "Logistics Partner", logo: ecoAssets.sponsorPartner3 },
    { name: "Global Arts Fund", type: "Creative Partner", logo: ecoAssets.sponsorPartner4 }
  ];

  const plans = [
    { icon: Rocket, title: "Expansion Projects", description: "Larger installations across campus and partner locations", timeline: "2026-2027", color: "#1F8A4D", image: ecoAssets.galleryTunnel1 },
    { icon: GraduationCap, title: "Sustainability Workshops", description: "Educational programs for students and community members", timeline: "Ongoing", color: "#0B5D3B", image: ecoAssets.galleryTeam },
    { icon: Sparkles, title: "Recycling Drives", description: "Regular collection campaigns to continue the mission", timeline: "Quarterly", color: "#B7E778", image: ecoAssets.galleryBuild1 },
    { icon: Megaphone, title: "Climate Advocacy Campaigns", description: "Amplifying environmental messages through media and events", timeline: "Ongoing", color: "#1F8A4D", image: ecoAssets.galleryLaunch2 },
  ];

  const sponsorshipBenefits = [
    "Naming rights for specific tunnel sections or future installations",
    "Prominent logo placement on all promotional materials and physical banners",
    "Speaking opportunities at launch events and sustainability seminars",
    "Social media recognition across all our official channels",
    "Featured spotlights in press releases and university newsletters",
    "Official recognition plaque and certificate of partnership",
    "Exclusive invitations to VIP events and art exhibitions",
    "Detailed annual impact reports highlighting your contribution"
  ];

  const csrAlignments = [
    { icon: Globe, title: "UN Sustainable Development Goals", description: "Directly contributing to SDG 11 (Sustainable Cities), SDG 12 (Responsible Consumption), and SDG 13 (Climate Action)." },
    { icon: TreePine, title: "Environmental Stewardship", description: "Demonstrate tangible commitment to reducing plastic waste and supporting circular economy initiatives." },
    { icon: Shield, title: "Community Development", description: "Invest in youth leadership, practical education, and grassroots environmental awareness." }
  ];

  const contactMethods = [
    { icon: Mail, title: "Email Us", detail: "livinggreenclub@pau.edu.ng", link: "mailto:livinggreenclub@pau.edu.ng" },
    { icon: Phone, title: "Call Us", detail: "+234 XXX XXX XXXX", link: "tel:+234XXXXXXXXXX" },
    { icon: MapPin, title: "Visit Us", detail: "Pan-Atlantic University, Lagos, Nigeria", link: "#" },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-[#1F8A4D] to-[#0B5D3B] text-white">
        <div className="absolute inset-0 opacity-15">
          <ImageWithFallback src={ecoAssets.sponsorHero} alt="Eco-Alchemy partnership scene" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Support & Sponsors</h1>
            <p className="text-xl text-white/90">Join us in turning a student-built installation into long-term environmental impact.</p>
          </motion.div>
        </div>
      </section>

      {/* Why Partner with Eco-Alchemy */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0B5D3B] mb-6">Why Partner with Eco-Alchemy?</h2>
              <div className="space-y-4 text-[#0B5D3B]/80 text-lg">
                <p>
                  Partnering with Eco-Alchemy means investing in a cleaner, more conscious future. We are more than an art installation; we are a movement driven by passionate youth, backed by the university community, and focused on tangible environmental education.
                </p>
                <p>
                  By aligning your brand with our initiative, you gain direct access to an engaged community of students, educators, and eco-conscious citizens. Your support helps us scale future installations, deepen our outreach, and keep the project rooted in visible, on-the-ground work.
                </p>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
              <ImageWithFallback src={ecoAssets.sponsorHero} alt="Eco-Alchemy project scene" className="w-full h-full object-cover" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Current Partners */}
      <section className="py-20 bg-[#F6F6F2]">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0B5D3B] mb-4">Current Partners</h2>
            <p className="text-[#0B5D3B]/80">Organizations driving our mission forward</p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {currentPartners.map((partner, index) => (
              <motion.div key={index} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.1 }} viewport={{ once: true }}>
                <Card className="p-6 h-full flex flex-col items-center text-center border-0 shadow-sm hover:shadow-md bg-white transition-all">
                  <div className="w-20 h-20 rounded-full overflow-hidden mb-4 border-2 border-[#1F8A4D]/10">
                    <ImageWithFallback src={partner.logo} alt={partner.name} className="w-full h-full object-cover" />
                  </div>
                  <h3 className="font-bold text-[#0B5D3B] text-sm mb-1">{partner.name}</h3>
                  <p className="text-xs text-[#1F8A4D]">{partner.type}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Initiatives */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B5D3B] mb-4">Future Initiatives</h2>
            <p className="text-lg text-[#0B5D3B]/80">Expanding impact through new projects</p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {plans.map((plan, index) => {
              return (
                <motion.div key={plan.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} viewport={{ once: true }}>
                  <Card className="p-6 h-full bg-[#F6F6F2] hover:shadow-lg transition-all hover:-translate-y-1 border-0 shadow-sm relative overflow-hidden">
                    <div className="h-36 -mx-6 -mt-6 mb-5 overflow-hidden">
                      <ImageWithFallback src={plan.image} alt={plan.title} className="w-full h-full object-cover" />
                    </div>
                    <h3 className="text-xl font-bold text-[#0B5D3B] mb-2">{plan.title}</h3>
                    <p className="text-[#0B5D3B]/80 mb-4 text-sm">{plan.description}</p>
                    <div className="inline-block px-3 py-1 rounded-full text-xs font-semibold" style={{ backgroundColor: `${plan.color}20`, color: plan.color }}>
                      {plan.timeline}
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sponsorship Benefits */}
      <section className="py-20 bg-[#F6F6F2]">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B5D3B] mb-4">Sponsorship Benefits</h2>
            <p className="text-lg text-[#0B5D3B]/80">We deeply value our partners and ensure they receive comprehensive recognition for their vital support.</p>
          </motion.div>
          <Card className="p-8 md:p-12 max-w-4xl mx-auto bg-white border-0 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-[#1F8A4D] to-[#B7E778]" />
            <div className="grid md:grid-cols-2 gap-6">
              {sponsorshipBenefits.map((benefit, index) => (
                <motion.div key={index} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05 }} viewport={{ once: true }} className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-[#1F8A4D] flex-shrink-0 mt-0.5" />
                  <span className="text-[#0B5D3B]/90 font-medium">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* CSR & Impact Alignments */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B5D3B] mb-4">CSR & Impact Alignment</h2>
            <p className="text-lg text-[#0B5D3B]/80 max-w-2xl mx-auto">How partnering with us fulfills your corporate social responsibility mandates.</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {csrAlignments.map((alignment, index) => {
              const Icon = alignment.icon;
              return (
                <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} viewport={{ once: true }}>
                  <Card className="p-8 h-full bg-[#F6F6F2] border-0 hover:shadow-md transition-shadow">
                    <div className="w-14 h-14 bg-[#1F8A4D]/10 rounded-full flex items-center justify-center mb-6">
                      <Icon className="h-7 w-7 text-[#1F8A4D]" />
                    </div>
                    <h3 className="text-xl font-bold text-[#0B5D3B] mb-3">{alignment.title}</h3>
                    <p className="text-[#0B5D3B]/80">{alignment.description}</p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact & Support */}
      <section id="contact" className="py-20 bg-gradient-to-br from-[#1F8A4D] to-[#0B5D3B] text-white">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">Get In Touch</h2>
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {contactMethods.map((method, index) => {
                const Icon = method.icon;
                return (
                  <motion.a key={method.title} href={method.link} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} viewport={{ once: true }}>
                    <Card className="p-6 text-center bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-all cursor-pointer">
                      <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 rounded-full mb-4">
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="text-lg font-bold text-white mb-2">{method.title}</h3>
                      <p className="text-sm text-white/80">{method.detail}</p>
                    </Card>
                  </motion.a>
                );
              })}
            </div>
            
            <Card className="p-8 bg-white text-[#0B5D3B] border-0 shadow-xl">
              <h3 className="text-2xl font-bold mb-6 text-center">Send a Message</h3>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" placeholder="Your name" className="border-[#0B5D3B]/20 focus:border-[#1F8A4D]" />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="your@email.com" className="border-[#0B5D3B]/20 focus:border-[#1F8A4D]" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" placeholder="Tell us more about how you want to support..." rows={4} className="border-[#0B5D3B]/20 focus:border-[#1F8A4D]" />
                </div>
                <Button type="submit" size="lg" className="w-full bg-[#1F8A4D] text-white">
                  <Send className="mr-2 h-5 w-5" />
                  Send Message
                </Button>
              </form>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
