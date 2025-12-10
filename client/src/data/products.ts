export interface Product {
    id: number;
    name: string;
    price: number;
    category: string;
    image: string;
    description: string;
    specs: {
        processor?: string;
        battery?: string;
        display?: string;
        [key: string]: any;
    };
    rating: number;
    new: boolean;
}

const categories = ['Phones', 'Wearables', 'Audio', 'Home', 'Drones'];

// Image variations for each category
const categoryImages: { [key: string]: string[] } = {
    'Phones': ['/assets/prod_phone.png', '/assets/hero.png'],
    'Drones': ['/assets/prod_drone.png'],
    'Wearables': ['/assets/prod_phone.png'], // Using phone as placeholder
    'Audio': ['/assets/prod_drone.png'], // Using drone as placeholder
    'Home': ['/assets/hero.png', '/assets/prod_phone.png']
};

const generateProducts = (): Product[] => {
    const products: Product[] = [];

    const techPrefixes = ['Quantum', 'Cyber', 'Neon', 'Void', 'Flux', 'Nano', 'Holo', 'Aether'];
    const techSuffixes = ['X1', 'Pro', 'Ultra', 'V2', 'Prime', 'Elite', 'Alpha', 'Omega'];

    for (let i = 1; i <= 50; i++) {
        const category = categories[Math.floor(Math.random() * categories.length)];
        const prefix = techPrefixes[Math.floor(Math.random() * techPrefixes.length)];
        const suffix = techSuffixes[Math.floor(Math.random() * techSuffixes.length)];

        // Get images for this category and pick one randomly
        const categoryImageList = categoryImages[category] || ['/assets/prod_phone.png'];
        const image = categoryImageList[Math.floor(Math.random() * categoryImageList.length)];

        products.push({
            id: i, // Changed from string to number
            name: `${prefix} ${category === 'Phones' ? 'Phone' : category.slice(0, -1)} ${suffix}`,
            price: Math.floor(Math.random() * 2000) + 99,
            category: category.toLowerCase(),
            image: image,
            description: "State of the art technology with neural-link capabilities and holographic display integration.",
            specs: {
                processor: "Snapdragon 22 Gen 8",
                battery: "Infinite Cell",
                display: "8K Holographic"
            },
            rating: Number((Math.random() * 2 + 3).toFixed(1)),
            new: Math.random() > 0.8
        });
    }

    return products;
};

export const products = generateProducts();

