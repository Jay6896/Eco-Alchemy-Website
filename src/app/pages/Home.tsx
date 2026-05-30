import { Link } from "react-router";
import { motion } from "motion/react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { ArrowRight } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ecoAssets } from "../data/ecoAssets";

export function Home() {
  const stats = [
    { label: "Contributors", value: "150+", image: ecoAssets.contributorsHome, note: "Students, volunteers, and staff" },
    { label: "Plastic Bottles", value: "1000+", image: ecoAssets.bottlesHome, note: "Collected, cleaned, and repurposed" },
    { label: "Partners", value: "15+", image: ecoAssets.partnersHome, note: "Supporters across campus and community" },
    { label: "Impact", value: "Growing", image: ecoAssets.growingHome, note: "A movement that keeps expanding" },
  ];

  const features = [
    {
      title: "Environmental Awareness",
      description: "Showing the scale of plastic waste through real-world, hands-on storytelling.",
      color: "#1F8A4D",
      image: ecoAssets.missionAwarenessHome,
    },
    {
      title: "Sustainable Practices",
      description: "Turning collected materials into a visible example of reuse and care.",
      color: "#0B5D3B",
      image: ecoAssets.featurePractice,
    },
    {
      title: "Community Engagement",
      description: "Built by students, strengthened by volunteers, and supported by partners.",
      color: "#B7E778",
      image: ecoAssets.featureCommunity,
    },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-[#0B5D3B] via-[#1F8A4D] to-[#0B5D3B]">
            <div className="absolute inset-0 opacity-20">
          <ImageWithFallback
            src={ecoAssets.heroHome}
            alt="Eco-Alchemy tunnel framed by greenery"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="inline-block mb-6"
            >
              <div className="bg-[#B7E778] text-[#0B5D3B] px-6 py-2 rounded-full font-semibold">
                Living Green Club × YSMA × PAU
              </div>
            </motion.div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
              Growing a living tunnel <br />
              <span className="text-[#B7E778]">from collected waste</span>
            </h1>

            <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8 text-white/90">
              Eco-Alchemy is a student-led sustainability project built from real community cleanup work,
              recycled materials, and a shared commitment to a cleaner campus.
            </p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap gap-4 justify-center"
            >
              <Button
                asChild
                size="lg"
                className="bg-[#1F8A4D] text-white"
              >
                <Link to="/about">
                  Explore the Story <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                className="bg-white text-[#0B5D3B]"
              >
                <Link to="/about">Meet the Team</Link>
              </Button>
              <Button
                asChild
                size="lg"
                className="bg-white text-[#0B5D3B]"
              >
                <Link to="/gallery">View Gallery</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white/50 rounded-full p-1">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-1.5 h-3 bg-white/50 rounded-full mx-auto"
            />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="p-6 text-center hover:shadow-lg transition-shadow border-[#1F8A4D]/20">
                    <div className="mb-4 h-32 overflow-hidden rounded-xl">
                      <ImageWithFallback src={stat.image} alt={stat.label} className="w-full h-full object-cover" />
                    </div>
                    <div className="text-3xl font-bold text-[#0B5D3B] mb-2">{stat.value}</div>
                    <div className="text-sm text-[#1F8A4D]">{stat.label}</div>
                    <p className="mt-2 text-xs text-[#0B5D3B]/70">{stat.note}</p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-[#F6F6F2]">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-[#0B5D3B] mb-6">
                What is Eco-Alchemy?
              </h2>
              <p className="text-lg text-[#0B5D3B]/80 mb-6">
                The Eco-Alchemy Tunnel is a sustainability installation built from recycled plastic bottles,
                plant life, and locally assembled structures. It turns waste into a walkable story about care,
                responsibility, and visible environmental action.
              </p>
              <p className="text-[#0B5D3B]/80 mb-8">
                Initiated by the Living Green Club in collaboration with the Yemisi Shyllon Museum of Art (YSMA)
                at Pan-Atlantic University, the project brings together students, volunteers, and mentors to show
                what circular design can look like in practice.
              </p>
              <Button asChild className="bg-[#1F8A4D] text-white">
                <Link to="/about">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src={ecoAssets.aboutPeople}
                  alt="Local installation detail from the Eco-Alchemy project"
                  className="w-full h-[400px] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-[#1F8A4D] text-white p-6 rounded-xl shadow-xl max-w-xs">
                <p className="font-semibold mb-1">Built in community</p>
                <p className="text-sm text-white/90">A hands-on project shaped by students, partners, and volunteers</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B5D3B] mb-4">
              Our Mission
            </h2>
            <p className="text-lg text-[#0B5D3B]/80 max-w-2xl mx-auto">
              Using art as a tool for advocacy and environmental responsibility
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-8 h-full hover:shadow-xl transition-all hover:-translate-y-1 border-0 relative overflow-hidden">
                  <div
                    className="absolute top-0 left-0 w-2 h-full"
                    style={{ backgroundColor: feature.color }}
                  />
                  <div className="h-40 -mx-8 -mt-8 mb-6 overflow-hidden">
                    <ImageWithFallback src={feature.image} alt={feature.title} className="w-full h-full object-cover" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0B5D3B] mb-4 ml-4">{feature.title}</h3>
                  <p className="text-[#0B5D3B]/80 ml-4">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* News & Updates / Newsletter */}
      <section className="py-20 bg-[#F6F6F2]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B5D3B] mb-4">
              News & Updates
            </h2>
            <p className="text-lg text-[#0B5D3B]/80 max-w-2xl mx-auto">
              Stay in the loop with the latest Eco-Alchemy announcements and stories.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 items-center max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {[
                  { date: "May 2026", title: "More tunnel sections planned", excerpt: "The next phase will expand the installation with new recycled-material details and more plant life." },
                  { date: "April 2026", title: "Recognition for student-led impact", excerpt: "The project continues to draw attention for its mix of environmental education and public art." },
              ].map((news, idx) => (
                <Card key={idx} className="p-6 border-0 shadow-sm bg-white hover:shadow-md transition-shadow">
                  <div className="text-sm font-semibold text-[#1F8A4D] mb-1">{news.date}</div>
                  <h3 className="text-xl font-bold text-[#0B5D3B] mb-2">{news.title}</h3>
                  <p className="text-[#0B5D3B]/80">{news.excerpt}</p>
                </Card>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
                <Card className="overflow-hidden bg-[#1F8A4D] text-white border-0 shadow-lg">
                  <div className="h-48 overflow-hidden">
                    <ImageWithFallback src={ecoAssets.newsBanner} alt="Eco-Alchemy project activity" className="w-full h-full object-cover" />
                  </div>
                  <div className="p-8">
                <h3 className="text-2xl font-bold mb-4">Subscribe to our Newsletter</h3>
                <p className="text-white/90 mb-6">
                    Get monthly updates on new installations, volunteer days, and the next steps in the Eco-Alchemy journey.
                </p>
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <input 
                      type="email" 
                      placeholder="Enter your email address" 
                      className="w-full px-4 py-3 rounded-md text-[#0B5D3B] focus:outline-none focus:ring-2 focus:ring-[#B7E778]"
                      required 
                    />
                  </div>
                  <Button type="submit" size="lg" className="w-full bg-white text-[#0B5D3B]">
                    Subscribe Now
                  </Button>
                </form>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#1F8A4D] to-[#0B5D3B] text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Join the Movement
            </h2>
            <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">
              Support sustainability through partnership, sponsorship, or collaboration.
              Together, we can transform environmental awareness into lasting action.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-[#1F8A4D] text-white"
              >
                <Link to="/sponsors">Get Involved</Link>
              </Button>
              <Button
                asChild
                size="lg"
                className="bg-white text-[#0B5D3B]"
              >
                <Link to="/sponsors">Become a Sponsor</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
