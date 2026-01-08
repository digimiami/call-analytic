import { Phone, BarChart3, GitBranch, MessageSquare, Shield, Zap } from "lucide-react";

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: <Phone className="h-8 w-8 text-primary" />,
    title: "Inbound Call Tracking",
    description: "Track every call from source to conversion with detailed attribution and analytics.",
  },
  {
    icon: <BarChart3 className="h-8 w-8 text-primary" />,
    title: "Advanced Reporting",
    description: "Get comprehensive insights with customizable reports and real-time analytics.",
  },
  {
    icon: <GitBranch className="h-8 w-8 text-primary" />,
    title: "Call Flow Builder",
    description: "Create sophisticated call routing with our drag-and-drop flow builder and IVR.",
  },
  {
    icon: <MessageSquare className="h-8 w-8 text-primary" />,
    title: "Two-way SMS",
    description: "Send and receive SMS messages to engage with customers seamlessly.",
  },
  {
    icon: <Shield className="h-8 w-8 text-primary" />,
    title: "Spam Blocking",
    description: "Automatically detect and block spam calls to save time and improve efficiency.",
  },
  {
    icon: <Zap className="h-8 w-8 text-primary" />,
    title: "Dynamic Number Insertion",
    description: "Show different phone numbers to different visitors for accurate attribution.",
  },
];

export default function FeatureGrid() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Powerful Features for Call Tracking
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to track, analyze, and optimize your call campaigns.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

