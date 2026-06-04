import { motion } from "motion/react";
import { Card } from "../components/ui/card";
import {
  Leaf,
  Recycle,
  Users,
  Lightbulb,
  Heart,
  FileText,
  Palette,
  Package,
  Hammer,
  Rocket,
  GraduationCap,
  Building2,
  TrendingUp,
  Award,
  Globe,
  Star,
  Target,
  Trophy,
  MessageSquare,
  BookOpen,
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ecoAssets } from "../data/ecoAssets";

export function About() {
  const missions = [
    {
      image: ecoAssets.featureAwareness,
      title: "Raise Environmental Awareness",
      description:
        "Creating consciousness about plastic pollution and its impacts",
    },
    {
      image: ecoAssets.featurePractice,
      title: "Promote Sustainable Practices",
      description: "Encouraging recycling culture and waste transformation",
    },
    {
      image: ecoAssets.featureCommunity,
      title: "Encourage Community Engagement",
      description: "Building a culture of environmental responsibility",
    },
    {
      image: ecoAssets.galleryBuild1,
      title: "Inspire Innovation",
      description: "Demonstrating climate-conscious creative solutions",
    },
    {
      image: ecoAssets.galleryTeam,
      title: "Use Art for Advocacy",
      description: "Leveraging artistic expression for environmental messaging",
    },
  ];

  const leadership = [
    {
      name: "Raluchukwu Chukwurah",
      role: "Project Lead",
      contribution: "Overall project coordination and vision",
    },
    {
      name: "Enuma Bosah",
      role: "Finance Lead",
      contribution: "Financial and monetary direction",
    },
    {
      name: "Mayowa Oluyoye",
      role: "Creative Lead",
      contribution: "Overall creative vision",
    },
    {
      name: "Ibukunoluwa Afolabi",
      role: "Logistics Lead",
      contribution: "Logistics facilitation and management",
    },
    {
      name: "Samuel Oyefusi",
      role: "External Relations Lead",
      contribution: "Handling of external and public relations",
    },
    {
      name: "Henry Nwachukwu",
      role: "Communications Lead",
      contribution: "Communication facilitation and management",
    },
    {
      name: "Christabel Ugwumadu",
      role: "Events Planning Lead",
      contribution: "Planning and coordination of events",
    },   
    {
      name: "Dr. Jess Castellote",
      role: "Project Supervisor",
      contribution: "Director, YSMA",
    },
    {
      name: "Dr. Anthony Okoeguale",
      role: "Project Supervisor",
      contribution: "Club advisor",
    }, 
  ];

  const mergedTeamSupport = [
    {
      title: "Students & Volunteers",
      image: ecoAssets.missionAwarenessHome,
      description:
        "Over 150 dedicated students dedicated their time to collecting, washing, sorting, and assembling thousands of plastic bottles. Their hands-on involvement transformed a vision into a tangible reality, proving the power of collective youth action.",
      color: "#1F8A4D",
    },
    {
      title: "Faculty & Staff Support",
      image: ecoAssets.sponsorPartner4,
      description:
        "University faculty provided crucial mentorship, logistical assistance, and institutional backing. Their guidance ensured the project met safety standards, educational objectives, and aligned perfectly with the university's broader sustainability goals.",
      color: "#0B5D3B",
    },
  ];

  const communityVoices = [
    {
      quote:
        "Seeing the tunnel for the first time completely shifted my perspective on what we throw away every day. It's beautiful and terrifying all at once.",
      author: "University Student",
    },
    {
      quote:
        "This installation isn't just art; it's an urgent conversation starter. It makes environmental responsibility tangible for our youth.",
      author: "University Staff Member",
    },
    {
      quote:
        "I helped wash over 200 bottles. Knowing they are now part of a permanent museum exhibit rather than in a landfill gives me immense pride.",
      author: "Project Volunteer",
    },
  ];

  const phases = [
    {
      phase: "Phase 1",
      title: "Problem Identification",
      description:
        "Plastic pollution and hidden environmental waste became a major concern.",
      image: ecoAssets.identifyProblem,
      color: "#1F8A4D",
    },
    {
      phase: "Phase 2",
      title: "Ideation & Brainstorming",
      description:
        "Students conceptualized using recycled plastic as an artistic medium.",
      image: ecoAssets.galleryTeam,
      color: "#0B5D3B",
    },
    {
      phase: "Phase 3",
      title: "Design Development",
      description:
        "Tunnel concepts, sustainability objectives, and aesthetic direction.",
      image: ecoAssets.aboutDetail,
      color: "#1F8A4D",
    },
    {
      phase: "Phase 4",
      title: "Material Collection",
      description:
        "Collection and sorting of plastic bottles and construction materials.",
      image: ecoAssets.sortPlastic,
      color: "#0B5D3B",
    },
    {
      phase: "Phase 5",
      title: "Construction",
      description:
        "Students worked on assembly, bottle washing, planting, and tunnel building.",
      image: ecoAssets.galleryBuild2,
      color: "#1F8A4D",
    },
    {
      phase: "Phase 6",
      title: "Launch",
      description:
        "The tunnel was officially unveiled as a symbol of sustainability.",
      image: ecoAssets.galleryLaunch,
      color: "#B7E778",
    },
  ];

  const achievements = [
    {
      image: ecoAssets.galleryAward,
      title: "Sustainability Award 2026",
      description:
        "Recognized by the Environmental Protection Board for outstanding contribution to campus sustainability.",
      color: "#1F8A4D",
    },
    {
      image: ecoAssets.visitorReached,
      title: "5000+ Visitors Reached",
      description:
        "The tunnel installation became a major attraction, educating thousands on plastic waste impact.",
      color: "#0B5D3B",
    },
    {
      image: ecoAssets.galleryLaunch2,
      title: "Published in Environmental Today",
      description:
        "Featured as a leading example of student-led eco-innovation in a national publication.",
      color: "#B7E778",
    },
    {
      image: ecoAssets.aboutTunnel,
      title: "University Green Campus Certification",
      description:
        "Played a key role in the university achieving its 2026 green campus certification goals.",
      color: "#1F8A4D",
    },
  ];

  const stats = [
    { value: "1000+", label: "Plastic Bottles Recycled", icon: Leaf },
    { value: "150+", label: "Active Contributors", icon: Users },
    { value: "5000+", label: "Visitors Reached", icon: TrendingUp },
    { value: "15+", label: "Partner Organizations", icon: Award },
  ];

  const impacts = [
    {
      category: "Environmental Impact",
      icon: Leaf,
      color: "#1F8A4D",
      items: [
        "Promotion of recycling culture",
        "Reduction and reuse of plastic waste",
      ],
    },
    {
      category: "Educational Impact",
      icon: GraduationCap,
      color: "#0B5D3B",
      items: [
        "Practical sustainability education",
        "Experiential learning opportunities",
      ],
    },
    {
      category: "Community Impact",
      icon: Users,
      color: "#1F8A4D",
      items: [
        "Student engagement and leadership",
        "Visitor awareness and inspiration",
      ],
    },
    {
      category: "Institutional Impact",
      icon: Building2,
      color: "#0B5D3B",
      items: [
        "Strengthened sustainability culture",
        "Recognition from organizations",
      ],
    },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-[#1F8A4D] to-[#0B5D3B] text-white">
        <div className="absolute inset-0 opacity-15">
          <ImageWithFallback
            src={ecoAssets.sponsorHero}
            alt="Eco-Alchemy project scene"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative z-10 max-w-4xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About Eco-Alchemy
            </h1>
            <p className="text-xl text-white/90">
              A student-led project built from cleanup days, shared labor, and
              visible environmental care
            </p>
          </motion.div>
        </div>
      </section>

      {/* What is Eco-Alchemy? */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-[#0B5D3B] mb-6">
                What is Eco-Alchemy?
              </h2>
              <div className="space-y-4 text-[#0B5D3B]/80">
                <p>
                  The Eco-Alchemy Tunnel is a sustainability art installation
                  created from recycled plastic bottles and eco-friendly
                  materials. Designed as a visual and educational experience,
                  the tunnel represents the hidden impact of plastic pollution
                  while demonstrating how waste can be transformed into beauty
                  and awareness.
                </p>
                <p>
                  The project was initiated by the Living Green Club in
                  collaboration with the Yemisi Shyllon Museum of Art (YSMA) at
                  Pan-Atlantic University, with the build powered by student
                  volunteers and steady community support.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl"
            >
              <ImageWithFallback
                src={ecoAssets.bottlesHome}
                alt="Eco-Alchemy installation detail"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* A Collaborative Initiative */}
      <section className="py-20 bg-[#F6F6F2]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B5D3B] mb-4">
              A Collaborative Initiative
            </h2>
            <p className="text-lg text-[#0B5D3B]/80 max-w-2xl mx-auto">
              Eco-Alchemy stands as a testament to what we can achieve when
              institutions and student bodies unite for a common cause. The
              synergy between the Living Green Club, YSMA, and Pan-Atlantic
              University provided the platform, resources, and passion needed to
              execute this monumental vision.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Vision & Mission */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="sticky top-24">
                <h2 className="text-3xl md:text-4xl font-bold text-[#0B5D3B] mb-6">
                  Our Vision
                </h2>
                <Card className="p-8 bg-gradient-to-br from-[#1F8A4D] to-[#0B5D3B] text-white border-0 shadow-xl">
                  <Globe className="h-12 w-12 text-[#B7E778] mb-6" />
                  <p className="text-xl md:text-2xl leading-relaxed font-light mb-6">
                    "To pioneer a future where waste is no longer an endpoint,
                    but a canvas for community-driven innovation and
                    environmental healing."
                  </p>
                  <p className="text-white/80">
                    We envision campuses and communities globally adopting
                    creative sustainability practices, transforming everyday
                    plastic waste into powerful symbols of ecological
                    consciousness and hope.
                  </p>
                </Card>
              </div>
            </motion.div>

            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-[#0B5D3B] mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-[#0B5D3B]/80 mb-8">
                To bridge the gap between environmental advocacy and actionable
                change through five core pillars:
              </p>
              <div className="space-y-6">
                {missions.map((mission, index) => (
                  <motion.div
                    key={mission.title}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex gap-4 items-start"
                  >
                    <div className="flex-shrink-0 w-16 h-16 rounded-2xl overflow-hidden shadow-sm">
                      <ImageWithFallback
                        src={mission.image}
                        alt={mission.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#0B5D3B] mb-2">
                        {mission.title}
                      </h3>
                      <p className="text-[#0B5D3B]/80">{mission.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* The People Behind Eco-Alchemy */}
      <section className="py-20 bg-[#F6F6F2]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B5D3B] mb-4">
              The People Behind Eco-Alchemy
            </h2>
            <p className="text-lg text-[#0B5D3B]/80">
              Meet the passionate individuals making sustainability a reality
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {leadership.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 h-full text-center border-0 shadow-md bg-white">
                  <div className="w-24 h-24 rounded-full mx-auto mb-4 overflow-hidden border-4 border-[#B7E778]/30 shadow-sm">
                    <ImageWithFallback
                      src={
                        [
                          ecoAssets.stats1,
                          ecoAssets.stats2,
                          ecoAssets.stats3,
                          ecoAssets.stats4,
                        ][index % 4]
                      }
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-lg font-bold text-[#0B5D3B] mb-2">
                    {member.name}
                  </h3>
                  <p className="text-sm text-[#1F8A4D] mb-3">{member.role}</p>
                  <p className="text-sm text-[#0B5D3B]/80">
                    {member.contribution}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Students & Volunteers and Faculty & Staff Support Merged */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {mergedTeamSupport.map((support, index) => {
              return (
                <motion.div
                  key={support.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="p-8 h-full bg-white border-0 shadow-md hover:shadow-lg transition-all">
                    <div className="h-40 rounded-2xl overflow-hidden mb-6">
                      <ImageWithFallback
                        src={support.image}
                        alt={support.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="text-2xl font-bold text-[#0B5D3B] mb-4">
                      {support.title}
                    </h3>
                    <p className="text-[#0B5D3B]/80 leading-relaxed">
                      {support.description}
                    </p>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* Community Voices */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 mt-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B5D3B] mb-4">
              Community Voices
            </h2>
            <p className="text-lg text-[#0B5D3B]/80">
              What our community is saying
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {communityVoices.map((voice, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-8 h-full bg-white border-0 shadow-md relative">
                  <MessageSquare className="absolute top-6 right-6 h-8 w-8 text-[#1F8A4D]/10" />
                  <p className="text-[#0B5D3B]/80 italic mb-6 relative z-10">
                    "{voice.quote}"
                  </p>
                  <div className="border-t border-[#0B5D3B]/10 pt-4">
                    <p className="font-semibold text-[#1F8A4D]">
                      {voice.author}
                    </p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Journey */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B5D3B] mb-4">
              The Journey
            </h2>
            <p className="text-lg text-[#0B5D3B]/80 max-w-2xl mx-auto">
              From concept to reality
            </p>
          </motion.div>
          <div className="max-w-4xl mx-auto">
            {phases.map((phase, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={phase.phase}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative mb-12 last:mb-0"
                >
                  {index < phases.length - 1 && (
                    <div className="absolute left-1/2 top-20 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-[#1F8A4D] to-[#B7E778] hidden md:block" />
                  )}
                  <div className="grid md:grid-cols-2 gap-8 items-center relative">
                    <div
                      className={`${isEven ? "md:text-right" : "md:order-2"}`}
                    >
                      <Card
                        className="p-6 bg-[#F6F6F2] hover:shadow-xl transition-all border-0 shadow-lg"
                        style={{ borderLeft: `4px solid ${phase.color}` }}
                      >
                        <div
                          className="mb-2 text-sm font-semibold"
                          style={{ color: phase.color }}
                        >
                          {phase.phase}
                        </div>
                        <h3 className="text-2xl font-bold text-[#0B5D3B] mb-3">
                          {phase.title}
                        </h3>
                        <p className="text-[#0B5D3B]/80">{phase.description}</p>
                      </Card>
                    </div>
                    <div className="hidden md:flex absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
                      <motion.div className="w-16 h-16 rounded-full overflow-hidden shadow-lg border-2 border-white">
                        <ImageWithFallback
                          src={phase.image}
                          alt={phase.title}
                          className="w-full h-full object-cover"
                        />
                      </motion.div>
                    </div>
                    <div className="md:hidden">
                      <div className="inline-flex w-12 h-12 rounded-full overflow-hidden shadow-sm">
                        <ImageWithFallback
                          src={phase.image}
                          alt={phase.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                    <div
                      className={`hidden md:block ${!isEven ? "md:order-1" : ""}`}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Key Achievements */}
      <section className="py-20 bg-[#F6F6F2]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B5D3B] mb-4">
              Key Achievements
            </h2>
            <p className="text-lg text-[#0B5D3B]/80 max-w-2xl mx-auto">
              Milestones along our continuous path to sustainability
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => {
              return (
                <motion.div
                  key={achievement.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="p-6 h-full bg-white border-0 shadow-md flex flex-col items-center text-center">
                    <div className="w-full h-32 rounded-2xl overflow-hidden mb-4">
                      <ImageWithFallback
                        src={achievement.image}
                        alt={achievement.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="text-xl font-bold text-[#0B5D3B] mb-3">
                      {achievement.title}
                    </h3>
                    <p className="text-[#0B5D3B]/80 text-sm">
                      {achievement.description}
                    </p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-20 bg-gradient-to-br from-[#1F8A4D] to-[#0B5D3B] text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Impact in Numbers
            </h2>
            <p className="text-lg text-white/90">
              Measurable change and growing influence
            </p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="flex justify-center mb-4">
                    <div className="inline-flex items-center justify-center w-14 h-14 bg-[#B7E778]/20 rounded-full">
                      <Icon className="h-7 w-7 text-[#B7E778]" />
                    </div>
                  </div>
                  <div className="text-4xl md:text-5xl font-bold text-[#B7E778] mb-2">
                    {stat.value}
                  </div>
                  <div className="text-white/90">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Impact (formerly Impact Categories) */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B5D3B]">
              Our Impact
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-8">
            {impacts.map((impact, index) => {
              const cover = [
                ecoAssets.environmentalImpact,
                ecoAssets.featurePractice,
                ecoAssets.featureCommunity,
                ecoAssets.institunionalImpact,
              ][index % 4];
              return (
                <motion.div
                  key={impact.category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="p-8 h-full bg-[#F6F6F2] border-0 shadow-sm transition-all">
                    <div className="h-36 rounded-2xl overflow-hidden mb-6">
                      <ImageWithFallback
                        src={cover}
                        alt={impact.category}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="text-2xl font-bold text-[#0B5D3B] mb-4">
                      {impact.category}
                    </h3>
                    <ul className="space-y-3">
                      {impact.items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <div
                            className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                            style={{ backgroundColor: impact.color }}
                          />
                          <span className="text-[#0B5D3B]/80">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
