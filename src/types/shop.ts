export interface Product {
    id: string;
    name: string;
    brand: string;
    price: number;
    currency: string;
    category: 'beans' | 'capsules' | 'equipment';
    image: string;
    rating: number;
    description: string;
}

export const COFFEE_PRODUCTS: Product[] = [
    {
        id: '1',
        name: 'Ethiopia Yirgacheffe G1',
        brand: 'BeanLens Reserve',
        price: 89,
        currency: '₪',
        category: 'beans',
        image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=400',
        rating: 4.9,
        description: 'פולים בקלייה בהירה עם תווים פירותיים של לימון ופרחי יסמין.'
    },
    {
        id: '2',
        name: 'Colombia Huila Supremo',
        brand: 'BeanLens Reserve',
        price: 75,
        currency: '₪',
        category: 'beans',
        image: 'https://images.unsplash.com/photo-1580915411954-282cb1b0d780?q=80&w=400',
        rating: 4.7,
        description: 'קפה מאוזן עם גוף מלא וטעמי שוקולד מריר וקרמל.'
    },
    {
        id: '3',
        name: 'Ceramic Pour-Over Set',
        brand: 'Hario Style',
        price: 129,
        currency: '₪',
        category: 'equipment',
        image: 'https://images.unsplash.com/photo-1544787210-22db34570535?q=80&w=400',
        rating: 4.8,
        description: 'ערכת פור-אובר קרמית בעיצוב מינימליסטי להכנה מושלמת.'
    },
    {
        id: '4',
        name: 'Golden Crema Capsules',
        brand: 'Nespresso Compatible',
        price: 22,
        currency: '₪',
        category: 'capsules',
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=400',
        rating: 4.5,
        description: 'קפסולות אלומיניום עם תערובת איטלקית עשירה.'
    }
];
