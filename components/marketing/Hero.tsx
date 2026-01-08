import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-blue-50 to-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
          Is marketing actually making the phone ring?
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Discover exactly which ads and marketing are making your phone ring and which ones aren&apos;t.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/register"
            className="bg-primary text-white px-8 py-3 rounded-md text-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            Find Out Now
          </Link>
          <Link
            href="/pricing"
            className="border-2 border-primary text-primary px-8 py-3 rounded-md text-lg font-semibold hover:bg-primary hover:text-white transition-colors"
          >
            View Pricing
          </Link>
        </div>
        <p className="mt-6 text-sm text-gray-500">
          No credit card required - Cancel anytime.
        </p>
      </div>
    </section>
  );
}

