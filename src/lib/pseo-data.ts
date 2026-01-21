export const SERVICES = [
    "Industrial Generators",
    "Boiler Maintenance",
    "Hydraulic Pump Repair",
    "Circuit Breaker Testing",
    "Substation Installation",
    "Deep Tube Well Drilling",
    "Fire Safety Systems",
    "HVAC Solutions",
    "Wastewater Treatment",
    "Steel Structure Fabrication",
    "Solar Panel Installation",
    "Diesel Engine Servicing",
    "Cooling Tower Maintenance",
    "Switchgear Manufacturing",
    "Transformer Repair",
    "CCTV Security Systems",
    "Industrial Automation",
    "Chemical Plant Maintenance",
    "Conveyor Belt Systems",
    "Lift and Elevator Safety",
];

export const LOCATIONS = [
    "Dhaka",
    "Chittagong",
    "Gazipur",
    "Narayanganj",
    "Savar",
    "Khulna",
    "Sylhet",
    "Rajshahi",
    "Comilla",
    "Barisal",
    "Bogra",
    "Mymensingh",
    "Jessore",
    "Rangpur",
];

export interface PSEOPageData {
    service: string;
    location: string;
    slug: string;
}

export function getAllPSEOPages(): PSEOPageData[] {
    const pages: PSEOPageData[] = [];

    // Format: {service}-in-{location}
    SERVICES.forEach((service) => {
        LOCATIONS.forEach((location) => {
            const slug = `${service.toLowerCase().replace(/ /g, "-")}-in-${location.toLowerCase().replace(/ /g, "-")}`;
            pages.push({ service, location, slug });
        });
    });

    return pages;
}

export function getPSEOData(slug: string): PSEOPageData | undefined {
    const pages = getAllPSEOPages();
    return pages.find((p) => p.slug === slug);
}
