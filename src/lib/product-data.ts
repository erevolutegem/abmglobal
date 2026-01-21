import { Cog, Zap, FlaskConical, LucideIcon } from "lucide-react";

export interface ProductData {
    id: string;
    title: string;
    slug: string;
    category: "Mechanical" | "Electrical" | "Chemical";
    description: string;
    features: string[];
    icon: LucideIcon;
}

export const PRODUCTS: ProductData[] = [
    // Mechanical
    {
        id: "m1",
        title: "Industrial Gears",
        slug: "industrial-gears",
        category: "Mechanical",
        description: "High-precision industrial gears designed for heavy-duty applications. Manufactured with heat-treated alloys for maximum durability and load-bearing capacity.",
        features: ["Heat-treated alloy steel", "Custom tooth profiles", "High load capacity", "ISO certified manufacturing"],
        icon: Cog
    },
    {
        id: "m2",
        title: "Hydraulic Pumps",
        slug: "hydraulic-pumps",
        category: "Mechanical",
        description: "Efficient hydraulic pumps for diverse industrial machinery. delivering consistent pressure and flow rates for optimal system performance.",
        features: ["High pressure output", "Energy efficient design", "Low noise operation", "Durable seals and casings"],
        icon: Cog
    },
    {
        id: "m3",
        title: "Conveyor Systems",
        slug: "conveyor-systems",
        category: "Mechanical",
        description: "Custom conveyor solutions for material handling. From belt to roller conveyors, we optimize your production line logic.",
        features: ["Customizable lengths", "Variable speed control", "Heavy-duty frames", "Automated integration"],
        icon: Cog
    },
    {
        id: "m4",
        title: "Heavy Machinery Parts",
        slug: "heavy-machinery-parts",
        category: "Mechanical",
        description: "Replacement parts for excavators, cranes, and industrial loaders. OEM quality components to keep your fleet running.",
        features: ["OEM specifications", "Wide compatibility", "Wear-resistant materials", "Quick availability"],
        icon: Cog
    },

    // Electrical
    {
        id: "e1",
        title: "Circuit Breakers",
        slug: "circuit-breakers",
        category: "Electrical",
        description: "Reliable protection regarding electrical overloads and short circuits. Available for low, medium, and high voltage applications.",
        features: ["Fast response time", "High breaking capacity", "Remote monitoring capable", "Compact design"],
        icon: Zap
    },
    {
        id: "e2",
        title: "Transformers",
        slug: "transformers",
        category: "Electrical",
        description: "High-efficiency power transformers for distribution and step-up/down applications. Minimized energy loss and robust cooling systems.",
        features: ["High efficiency core", "Oil or Dry type", "Temperature protection", "Low noise emission"],
        icon: Zap
    },
    {
        id: "e3",
        title: "Control Panels",
        slug: "control-panels",
        category: "Electrical",
        description: "Custom PLC and VFD control panels for industrial automation. Designed for ease of use and safety compliance.",
        features: ["Custom logic programming", "HMI integration", "IP65 rated enclosures", "Safety interlocks"],
        icon: Zap
    },
    {
        id: "e4",
        title: "Wiring Harnesses",
        slug: "wiring-harnesses",
        category: "Electrical",
        description: "Organized and protected wiring assemblies for complex machinery. Reduces installation time and electrical faults.",
        features: ["Color-coded wires", "Abrasion resistant sleeving", "Secure connectors", "Tested for continuity"],
        icon: Zap
    },

    // Chemical
    {
        id: "c1",
        title: "Industrial Solvents",
        slug: "industrial-solvents",
        category: "Chemical",
        description: "High-purity solvents for cleaning, extraction, and chemical synthesis. Available in bulk quantities with safety data sheets.",
        features: ["99.9% Purity", "Various grades available", "Safe packaging", "Regulatory compliant"],
        icon: FlaskConical
    },
    {
        id: "c2",
        title: "Lab Equipment",
        slug: "lab-equipment",
        category: "Chemical",
        description: "Precision laboratory instruments including glassware, stirrers, and analyzers for quality control and R&D.",
        features: ["Borosilicate glass", "Digital precision", "Chemical resistant", "Calibration included"],
        icon: FlaskConical
    },
    {
        id: "c3",
        title: "Filtration Units",
        slug: "filtration-units",
        category: "Chemical",
        description: "Advanced filtration systems for liquid and gas purification. Removal of particulates and contaminants for process integrity.",
        features: ["High flow rates", "Micron-level precision", "Replaceable cartridges", "Stainless steel housing"],
        icon: FlaskConical
    },
    {
        id: "c4",
        title: "Safety Gear",
        slug: "safety-gear",
        category: "Chemical",
        description: "PPE specifically designed for chemical handling. Suits, gloves, and masks to protect your workforce from hazardous substances.",
        features: ["Chemical resistant materials", "Comfortable fit", "ANSI/ISO certified", "Full body protection"],
        icon: FlaskConical
    },
];

export function getProductBySlug(slug: string): ProductData | undefined {
    return PRODUCTS.find(p => p.slug === slug);
}

export function getAllProducts(): ProductData[] {
    return PRODUCTS;
}
