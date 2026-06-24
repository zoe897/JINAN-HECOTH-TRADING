/* eslint-disable */
// Product data (front-end only). Edit / extend freely.
// Each product:
// - id: unique string (used by product.html?id=xxx)
// - category: used for filtering on categories.html
// - name, short, points: text
// - images: array of relative paths or URLs
// - specs: key-value pairs (fixed table layout is handled in site.js)

(function () {
  window.PRODUCTS = [
    {
      id: "tts450",
      category: "Tractors",
      name: "TTS450 Agricultural Tractor",
      short: "Mid-range tractor for farming, transport and implements work.",
      points: ["Strong chassis for rough terrain", "Low fuel consumption", "Easy maintenance & spare parts supply"],
      images: ["assets/img/extracted/tractor-2.svg"],
      specs: {
        Model: "TTS450",
        Horsepower: "45 HP",
        Drive: "4WD / 2WD optional",
        Engine: "Diesel, water-cooled",
        PTO: "540/720 rpm optional",
        Transmission: "8F+2R (customizable)"
      }
    },
    {
      id: "tts604",
      category: "Tractors",
      name: "TTS604 Agricultural Tractor",
      short: "60HP multi-purpose tractor for plowing, seeding and hauling.",
      points: ["Optional cabin & AC", "Matched implements package", "Good export packing support"],
      images: ["assets/img/extracted/tractor-2.svg"],
      specs: {
        Model: "TTS604",
        Horsepower: "60 HP",
        Drive: "4WD",
        Engine: "Diesel, turbo optional",
        PTO: "540/1000 rpm optional",
        Transmission: "12F+12R (shuttle optional)"
      }
    },
    {
      id: "drip-basic",
      category: "Irrigation",
      name: "Drip Irrigation Kit (Basic)",
      short: "Starter kit for greenhouse and field irrigation projects.",
      points: ["Complete accessories list", "Fast project delivery", "Support for design & BOM"],
      images: ["assets/img/extracted/factory-1.svg"],
      specs: {
        Application: "Greenhouse / Field",
        Pipe: "PE",
        Filtration: "Screen / Disc optional",
        Valve: "Manual / Electric optional",
        Controller: "Optional",
        Warranty: "12 months"
      }
    },
    {
      id: "seeder-std",
      category: "Farm Implements",
      name: "Seeder (Standard)",
      short: "Seeder suitable for common crops and soil conditions.",
      points: ["Stable depth control", "Easy calibration", "Spare parts available"],
      images: ["assets/img/extracted/seeder-1.svg"],
      specs: {
        Rows: "Customizable",
        WorkingWidth: "Customizable",
        Hitch: "3-point hitch",
        Material: "Steel",
        Color: "Optional",
        Packing: "Pallet / Wooden case"
      }
    },
    {
      id: "loader-mini",
      category: "Construction",
      name: "Mini Wheel Loader",
      short: "Compact loader for construction sites and farms.",
      points: ["Small turning radius", "Flexible attachments", "Export-ready documents"],
      images: ["assets/img/extracted/factory-1.svg"],
      specs: {
        BucketCapacity: "0.3–0.6 m³",
        Engine: "Diesel",
        Steering: "Hydraulic",
        Tire: "Optional",
        Attachments: "Fork / Auger / Grapple",
        Warranty: "12 months"
      }
    },
    {
      id: "spareparts-pack",
      category: "Spare Parts",
      name: "Machinery Spare Parts Package",
      short: "Wear parts & maintenance kits for distributors and after-sales service.",
      points: ["Clear part list & photos", "Fast restock", "OEM label supported"],
      images: ["assets/img/extracted/factory-1.svg"],
      specs: {
        Type: "Wear parts / Service kits",
        MOQ: "Flexible",
        Label: "OEM available",
        Packing: "Carton / Pallet",
        LeadTime: "7–20 days",
        Shipping: "Air / Sea"
      }
    }
  ];
})();
