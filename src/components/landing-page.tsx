import { Button } from '@/components/ui/button';
import { Facebook, Instagram, Linkedin, X, Youtube } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

function LandingPage() {
  return (
    <div className="min-h-screen bg-[#f8faff] text-[#1a2b4e] overflow-x-hidden">
      <div className="max-w-6xl mx-auto px-4 relative">
        <h1 className="text-lg font-bold z-50 pt-4 text-center mx-auto block sm:hidden">PrimeAG</h1>
        <header className="flex justify-between items-center py-4">
          <nav>
            <ul className="flex space-x-6 text-sm">
              <li>
                <Link href="/" className="hover:text-blue-600">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-blue-600">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-blue-600">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
          <h1 className="text-lg font-bold z-50 hidden sm:block">PrimeAG</h1>
          <Button variant="default" size="sm" className="bg-[#111B47] z-50 hover:bg-[#2a3b5e] text-white text-sm">
            Subscribe
          </Button>
        </header>

        <main className="flex flex-col-reverse sm:flex-row mt-0 sm:mt-8 relative">
          <div className="w-full sm:w-7/12 pr-8 pt-10 z-10">
            <h2 className="text-4xl font-bold mb-4">PrimeAG Platform</h2>
            <p className="text-sm mb-4 max-w-md">A cutting-edge platform designed to transform business operations.</p>
            <p className="text-sm mb-4 max-w-md">
              Our platform allows you to design, build and manage business processes using comprehensive data, providing
              a robust environment for analysis and strategic enhancement.
            </p>
            <p className="text-sm mb-6 max-w-md">
              An approach accessible to organizations, including those without extensive technical backgrounds.
            </p>
            <div className="flex space-x-4">
              <Button variant="default" size="sm" className="bg-[#1a2b4e] hover:bg-[#2a3b5e] text-white px-6">
                Subscribe
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="text-[#1a2b4e] bg-white border-[#1a2b4e] hover:bg-[#e8eeff] px-6"
              >
                Learn More
              </Button>
            </div>
          </div>

          <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-[#e8eeff] rounded-full -z-10 translate-x-1/3 translate-y-[-15%]"></div>
          <div className="relative sm:absolute top-0 sm:top-1/2 right-0 w-full sm:w-8/12 h-[400px] sm:h-[600px] -translate-y-0 sm:-translate-y-1/2 translate-x-0 sm:translate-x-16">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/designer_1-GdsyHRLKKuZ9M4nS5yUERJPf5FzAyZ.png"
              alt="PrimeAG Illustration showing a person interacting with a business interface"
              layout="fill"
              objectFit="contain"
              objectPosition="center right"
              priority
            />
          </div>
        </main>

        <section className="mt-10 sm:mt-32 md:min-[1024px]:mt-96 relative">
          <div className="flex items-center flex-col-reverse sm:flex-row">
            <div className="w-full sm:w-1/2 pr-0 sm:pr-8 mt-10 sm:mt-0">
              <div className="space-y-12">
                <div>
                  <h2 className="text-2xl font-bold mb-4">Data Recording and Tracking</h2>
                  <p className="text-sm text-muted-foreground">
                    Manual process tracking relies heavily on accurate recording and tracking of business activities and
                    decision points. Human error can easily occur, leading to inaccuracies in data entry, timing, and
                    process documentation. These errors can significantly impact analysis results, leading to misguided
                    confidence in process effectiveness.
                  </p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-4">Process Simulation Complexities</h2>
                  <p className="text-sm text-muted-foreground">
                    Simulating real business conditions, including operational costs, resource constraints, and
                    environmental factors, is challenging in manual process analysis. Organizations might not fully
                    account for these factors, or they might apply them inconsistently. This difficulty can lead to a
                    discrepancy between analyzed performance and actual operational outcomes, as real-world conditions
                    can dramatically affect process effectiveness.
                  </p>
                </div>
              </div>
            </div>
            <div className="w-full sm:w-1/2 relative h-[400px] sm:h-[500px]">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-6KpTEOx7eUoBTwVUtai9sjE0HZLAIn.png"
                alt="Illustration of business process complexities and error tracking"
                layout="fill"
                objectFit="contain"
                priority
              />
            </div>
          </div>
        </section>

        <section className="mt-10 sm:mt-32 relative">
          <div className="space-y-20">
            <div className="flex items-center gap-12 flex-col sm:flex-row">
              <div className="w-[300px] h-[200px] relative flex-shrink-0">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/undraw_happy_news_hxmt-10lof3V5kgwgwg85yrWLmEmD5kqPB0.png"
                  alt="Time consumption illustration"
                  layout="fill"
                  objectFit="contain"
                />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-4">Time Consumption & Efficiency</h2>
                <p className="text-sm text-muted-foreground">
                  Manual process analysis is extremely time-consuming. Organizations have to go through historical data
                  point by point, making decisions as if they were operating in real-time. This process can take hours
                  or days to cover just a few months of data, making it inefficient for processes that require extensive
                  historical analysis to validate.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-12 flex-col-reverse sm:flex-row">
              <div className="w-[300px] h-[200px] relative flex-shrink-0">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/undraw_social_influencer_sgsv-j1b0Iz6HwrtqenBde0fE5YSMss9GKL.png"
                  alt="Subjectivity illustration"
                  layout="fill"
                  objectFit="contain"
                />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-4">Subjectivity & Bias</h2>
                <p className="text-sm text-muted-foreground">
                  One of the significant issues with manual process analysis is the introduction of subjectivity.
                  Organizations might unconsciously make decisions based on hindsight bias, knowing the outcome of
                  specific business events. This bias can lead to overestimating the potential success of a process.
                  Every decision in manual analysis is subject to the analyst&apos;s current perspective, which can vary
                  day by day, affecting consistency and objectivity.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-12 flex-col-reverse sm:flex-row">
              <div className="w-[300px] h-[200px] relative flex-shrink-0">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/undraw_mention_6k5d-EiPUmmoPe7WrzoaTbU1xF7erqXhub6.png"
                  alt="Limited scope illustration"
                  layout="fill"
                  objectFit="contain"
                />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-4">Limited Scope & Scalability</h2>
                <p className="text-sm text-muted-foreground">
                  Due to the time-consuming nature of manual analysis, organizations often limit their testing to a
                  small selection of data sources or a short time period. This limited scope can result in processes
                  that are not thoroughly tested across different business conditions or scenarios, reducing their
                  overall effectiveness and scalability.
                </p>
                <Button
                  variant="default"
                  size="sm"
                  className="bg-[#111B47] z-50 hover:bg-[#2a3b5e] text-white text-sm mt-10"
                >
                  Purchase Now
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>

      <section className="mt-10 sm:mt-32 py-24 bg-[#f5f7ff]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">A Price To Suit Everyone</h2>
          <p className="text-muted-foreground text-lg mb-12 max-w-2xl mx-auto">
            &quot;PrimeAG enables you to accelerate your business process optimization, boost pattern recognition and
            helps you build intelligent business systems with AI, in your spare time, at your own pace, and
            risk-free&quot;
          </p>

          <div className="mb-6">
            <div className="text-5xl font-bold mb-2">$19</div>
            <div className="text-muted-foreground">Monthly</div>
          </div>

          <div className="text-sm mb-8">See, One price. Simple.</div>

          <Button variant="default" size="lg" className="bg-[#1a2b4e] hover:bg-[#2a3b5e] text-white px-8">
            Subscribe Now
          </Button>
        </div>
      </section>

      <footer className="bg-[#E7ECFF] py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div className="text-sm text-muted-foreground">©2024 Template App</div>

            <div className="text-lg font-bold">Template App</div>

            <Button variant="default" size="sm" className="bg-[#1a2b4e] hover:bg-[#2a3b5e] text-white">
              Purchase now
            </Button>
          </div>

          <div className="flex items-center justify-between pt-10 border-gray-400 border-t">
            <nav>
              <ul className="flex space-x-6">
                <li>
                  <Link href="/" className="text-sm text-muted-foreground hover:text-primary">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-sm text-muted-foreground hover:text-primary">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-sm text-muted-foreground hover:text-primary">
                    Contact
                  </Link>
                </li>
              </ul>
            </nav>

            <div className="flex items-center space-x-6">
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Facebook className="h-4 w-4" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Linkedin className="h-4 w-4" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <X className="h-4 w-4" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Youtube className="h-4 w-4" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Instagram className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
