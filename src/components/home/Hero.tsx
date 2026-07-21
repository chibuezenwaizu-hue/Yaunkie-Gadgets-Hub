function Hero() {
    return (
        <section className="bg-gradient-to-r from-sky-50 to-white">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-12 px-6 py-20 md:flex-row">
                {/* Left Content */}
                <div className="max-w-xl">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-sky-600">
                        Welcome to Yaunkie Gadgets Hub
                    </p>

                    <h1 className="mb-6 text-5xl font-extrabold leading-tight text-gray-900">
                        Quality Gadgets, Smart Deals..
                    </h1>

                    <p className="mb-8 text-lg text-gray-600">
                        Shop genuine smartphones, laptops, smartwatches, Bluetooth speakers, accessories, and
                        other premium gadgets with secure payments and nationwide delivery.
                    </p>

                    <div className="flex gap-4">
                        <button className="rounded-lg bg-sky-600 px-6 py-3 font-semibold text-white hover:bg-sky-700">
                            Shop Now
                        </button>

                        <button className="rounded-lg border border-sky-600 px-6 py-3 font-semibold text-sky-600 hover:bg-sky-50">
                            Contact Us
                        </button>
                    </div>
                </div>

                {/* Right Content */}
                <div className="flex h-96 w-full max-w-lg items-center justify-center rounded-2xl bg-sky-100">
                    <p className="text-lg font-semibold text-sky-700">
                        Hero Image Coming Soon 
                    </p>
                </div>

            </div>
        </section>
    );
}

export default Hero;