'use client';

import Image from 'next/image';

function Component() {
  return (
    <div className="flex min-h-screen bg-white">
      <div className="flex flex-col lg:flex-row w-full mx-auto">
        <div className="w-full lg:w-1/2 flex items-center justify-center">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Image%20(1)-4GMbE63gIA8UNaD0bmc7N17zy4UOjD.png"
            alt="Team collaboration"
            width={600}
            height={800}
            className="w-full h-[400px] sm:h-full"
            priority
          />
        </div>
        <div className="w-full lg:w-1/2 p-8 lg:p-12 flex items-center">
          <div>
            <h1 className="text-2xl font-semibold text-[#091133] mb-4">AI Executor Builder GPT</h1>
            <p className="text-sm text-[#6F7CB2] mb-2">
              A trans-formative feature that significantly enhances strategy refinement and optimization with our
              dynamic AI feedback loop.
            </p>
            <p className="text-sm text-[#6F7CB2] mb-8">
              This cutting-edge capability allows our AI system to automatically receive and analyze the results of
              strategy back-tests, along with the executor&apos;s JSON file that details the parameters and settings
              used in the back-test. 
            </p>

            <div className="grid grid-cols-2 gap-x-12 gap-y-8">
              <div>
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Ev6sI4wGRektRoTqUJVuwp12FAG07i.png"
                  alt="Feature icon"
                  width={24}
                  height={24}
                  className="mb-2"
                />
                <h3 className="text-sm font-medium text-[#091133] mb-1">Automated Analysis</h3>
                <p className="text-xs text-[#5D6970]">
                  This integrated analysis helps the AI to fully understand the context and effectiveness of the
                  strategy. 
                </p>
              </div>

              <div>
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Ev6sI4wGRektRoTqUJVuwp12FAG07i.png"
                  alt="Feature icon"
                  width={24}
                  height={24}
                  className="mb-2"
                />
                <h3 className="text-sm font-medium text-[#091133] mb-1">Strategy Adjustment</h3>
                <p className="text-xs text-[#5D6970]">
                  This may involve tweaking risk management settings, modifying entry or exit points, or altering the
                  asset allocation. 
                </p>
              </div>

              <div>
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Ev6sI4wGRektRoTqUJVuwp12FAG07i.png"
                  alt="Feature icon"
                  width={24}
                  height={24}
                  className="mb-2"
                />
                <h3 className="text-sm font-medium text-[#091133] mb-1">Seamless Iteration</h3>
                <p className="text-xs text-[#5D6970]">
                  This updated file is then used to initiate another back-test, creating a seamless, iterative process
                  for strategy optimization. 
                </p>
              </div>

              <div>
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Ev6sI4wGRektRoTqUJVuwp12FAG07i.png"
                  alt="Feature icon"
                  width={24}
                  height={24}
                  className="mb-2"
                />
                <h3 className="text-sm font-medium text-[#091133] mb-1">Reduced Human Oversight</h3>
                <p className="text-xs text-[#5D6970]">
                   By automating the cycle of testing and optimization, our platform minimizes the need for manual
                  intervention, allowing users to focus on broader strategic decisions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Component;
