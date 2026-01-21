export interface Testimonial {
    id: string;
    name: string;
    role: string;
    company: string;
    content: string;
    image?: string;
}

export const TESTIMONIALS: Testimonial[] = [
    {
        id: "t1",
        name: "Rahim Ahmed",
        role: "Plant Manager",
        company: "Apex Textiles",
        content: "ABM Global Engineering transformed our production line efficiency. Their hydraulic solutions are top-notch and the support team is always available when we need them.",
    },
    {
        id: "t2",
        name: "Sarah Jenkins",
        role: "Procurement Director",
        company: "Global Pharma Ltd.",
        content: "We rely on ABM for all our chemical processing equipment. The quality of their filtration units is unmatched in the local market. Highly recommended for industrial needs.",
    },
    {
        id: "t3",
        name: "Michael Chang",
        role: "Chief Engineer",
        company: "PowerGrid Solutions",
        content: "The electrical switchgear provided by ABM meets strict international safety standards. It's refreshing to work with a partner who prioritizes safety and compliance.",
    },
    {
        id: "t4",
        name: "Abdul Karim",
        role: "Operations Head",
        company: "Dhaka Steel Mills",
        content: "Their maintenance team is incredibly skilled. We had a critical boiler failure, and ABM got us back online within 6 hours. Outstanding service!",
    },
    {
        id: "t5",
        name: "Lisa Wong",
        role: "Safety Officer",
        company: "Chittagong Port Authority",
        content: "We sourced our entire range of safety gear from ABM. The quality is excellent and the pricing is very competitive for the level of certification they offer.",
    }
];
