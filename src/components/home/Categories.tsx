import {
    Smartphone,
    Laptop,
    Headphones,
    Watch,
    Repeat,
    Package,
} from "lucide-react";

const categories = [
    {
        name: "Smartphones",
        icon: Smartphone,
    },
    {
        name: "Laptops",
        icon: Laptop,
    },
    {
        name: "Accessories",
        icon: Headphones,
    },
    {
        name: "Smart Watches",
        icon: Watch,
    },
    {
        name: "Device Swap",
        icon: Repeat,
    },
    {
        name: "Other Gadgets",
        icon: Package,
    },
];

function Categories() {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-6">

                <h2 className="text-4xl font-bold text-center mb-12">
                    Shop By Category
                </h2>

                <div className="grid md:grid-cols-3 gap-8">

                    {categories.map((category) => {
                        const Icon = category.icon;
                        return (
                            <div
                                key={category.name}
                                className="rounded-2xl border p-10 text-center shadow hover:shadow-xl hover:-translate-y-2 transition cursor-pointer"
                            >

                                <Icon
                                    size={55}
                                    className="mx-auto text-sky-600 mb-5"
                                />

                                <h3 className="text-xl font-bold">
                                {category.name}
                                </h3>
                                
                            </div>
                       );
                    })}

                </div>
            </div>
        </section>
    );
}

export default Categories;