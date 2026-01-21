import { getAllPSEOPages, getPSEOData } from "./src/lib/pseo-data";

console.log("--- STARTING VERIFICATION ---");

const pages = getAllPSEOPages();
console.log(`Total Pages Generated: ${pages.length}`);

if (pages.length === 0) {
    console.error("CRITICAL: No pages generated!");
    process.exit(1);
}

// Test first page
const firstPage = pages[0];
console.log(`Testing Slug: '${firstPage.slug}'`);
const data = getPSEOData(firstPage.slug);

if (data) {
    console.log("SUCCESS: Data found for slug.");
    console.log(data);
} else {
    console.error("FAILURE: getPSEOData returned undefined for valid slug!");
    console.log(`Expected: ${firstPage.service} in ${firstPage.location}`);
}

// Test specific target
const targetSlug = "industrial-generators-in-dhaka";
console.log(`\nTesting Target Slug: '${targetSlug}'`);
const targetData = getPSEOData(targetSlug);

if (targetData) {
    console.log("SUCCESS: Target data found.");
    console.log(targetData);
} else {
    console.error("FAILURE: Target data NOT found!");
    // Debug why
    const match = pages.find(p => p.slug.includes("industrial"));
    console.log("Closest match:", match);
}

console.log("--- END VERIFICATION ---");
