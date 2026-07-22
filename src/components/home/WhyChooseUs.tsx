import {
    ShieldCheck,
    Truck,
    BadgeCheck,
    Headset,
} from "lucide-react";

 const features = [
    {
        title: "100% Genuine Products",
        description: "We sell only authentic gadgets from trusted brands.",
        icon: ShieldCheck,
    },
    {
        title: "Nationwide Delivery",
        description: "Fast and secure delivery to every state in Nigeria.",
        icon: Truck,
    },
    {
        title: "Warranty Support",
        description: "Selected products come with warranty for your peace of mind.",
        icon: BadgeCheck,
    },
    {
        title: "Customer Support",
        description: "We're always available to assist before and after your purchase.",
        icon: Headset,
    },
];

function WhyChooseUs() {
    return (
        <section className="bg-slate-50 py-20">
            <div className="mx-auto max-w-7xl px-6">
                <h2 className="mb-4 text-center text-4xl font-bold">
                    Why Choose Yaunkie Gadgets Hub?
                </h2>

                <p className="mx-auto mb-12 max-w-2xl text-center text-gray-600">
                    We are committed to providing quality gadgets, secure payments, and 
                    excellent customer service.
                </p>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={feature.title}
                                className="rounded-2xl bg-white p-8 text-center shadow-md transition hover:-translate-y-2 hover:shadow-xl"
                            >
                                <Icon className="mx-auto mb-5 text-sky-600" size={48} />

                                <h3 className="mb-3 text-xl font-bold">
                                    {feature.title}
                                </h3>

                                <p className="text-gray-600">
                                    {feature.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default WhyChooseUs;