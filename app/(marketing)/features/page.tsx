import {
  Phone,
  BarChart3,
  GitBranch,
  MessageSquare,
  Shield,
  Zap,
  Clock,
  Users,
  FileText,
  Settings,
  Globe,
  Target,
} from "lucide-react";

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const allFeatures: Feature[] = [
  {
    icon: <Phone className="h-6 w-6 text-primary" />,
    title: "Inbound Call Tracking",
    description: "Track every incoming call with detailed source attribution and analytics.",
  },
  {
    icon: <BarChart3 className="h-6 w-6 text-primary" />,
    title: "Call Recording",
    description: "Record all calls with dual-channel recording for quality assurance and training.",
  },
  {
    icon: <GitBranch className="h-6 w-6 text-primary" />,
    title: "Advanced Call Flow Builder",
    description: "Create sophisticated call routing with drag-and-drop builder and IVR capabilities.",
  },
  {
    icon: <MessageSquare className="h-6 w-6 text-primary" />,
    title: "Two-way SMS Texting",
    description: "Send and receive SMS messages to engage with customers seamlessly.",
  },
  {
    icon: <Shield className="h-6 w-6 text-primary" />,
    title: "Spam Blocking",
    description: "Automatically detect and block spam calls using advanced filtering.",
  },
  {
    icon: <Zap className="h-6 w-6 text-primary" />,
    title: "Dynamic Number Insertion (DNI)",
    description: "Show different phone numbers to different visitors for accurate attribution.",
  },
  {
    icon: <Clock className="h-6 w-6 text-primary" />,
    title: "Open / Close Hours",
    description: "Configure business hours and route calls appropriately outside of hours.",
  },
  {
    icon: <Users className="h-6 w-6 text-primary" />,
    title: "Round Robin Routing",
    description: "Distribute calls evenly among multiple agents or departments.",
  },
  {
    icon: <FileText className="h-6 w-6 text-primary" />,
    title: "Voicemail",
    description: "Capture voicemails with transcription and email delivery.",
  },
  {
    icon: <BarChart3 className="h-6 w-6 text-primary" />,
    title: "Advanced Reporting",
    description: "Comprehensive reports with call details, trends, and conversion tracking.",
  },
  {
    icon: <Target className="h-6 w-6 text-primary" />,
    title: "Keyword Tracking",
    description: "Track which keywords drive phone calls from your marketing campaigns.",
  },
  {
    icon: <Settings className="h-6 w-6 text-primary" />,
    title: "Integration Support",
    description: "Integrate with Google Ads, Microsoft Ads, Zapier, and more.",
  },
  {
    icon: <Globe className="h-6 w-6 text-primary" />,
    title: "Multi-country Support",
    description: "Local and toll-free numbers available in 80+ countries.",
  },
  {
    icon: <Users className="h-6 w-6 text-primary" />,
    title: "User Permissions",
    description: "Granular access control with role-based permissions.",
  },
  {
    icon: <Shield className="h-6 w-6 text-primary" />,
    title: "Blacklist Management",
    description: "Block unwanted callers and phone numbers automatically.",
  },
];

export default function FeaturesPage() {
  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Powerful Call Tracking Features
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to track, analyze, and optimize your inbound call campaigns.
            Discover which marketing channels are driving phone calls and maximize your ROI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {allFeatures.map((feature, index) => (
            <div
              key={index}
              className="bg-gray-50 p-6 rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-primary text-white rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to get started?</h2>
          <p className="text-lg mb-6 opacity-90">
            Start your 15-day free trial. No credit card required.
          </p>
          <a
            href="/register"
            className="inline-block bg-white text-primary px-8 py-3 rounded-md font-semibold hover:bg-gray-100 transition-colors"
          >
            Try for Free
          </a>
        </div>
      </div>
    </div>
  );
}

