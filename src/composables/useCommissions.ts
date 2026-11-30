
export interface CommissionType {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
}

export function useCommissions() {
    const commissionsTypes: CommissionType[] = [
        {
            id: 'portrait',
            name: 'Portrait',
            description: 'Retrato tradicional con la paleta y técnica de tu elección.',
            price: 40,
            image: '/images/paint1.jpeg',
        },
        {
            id: 'landscape',
            name: 'Landscape',
            description: 'Paisaje tradicional inspirado en un lugar o fotografía.',
            price: 55,
            image: '/images/paisaje/paisajee.jpeg',
        },
        {
            id: 'custom',
            name: 'Custom Artwork',
            description: 'Obra de arte personalizada basada en tus ideas.',
            price: 70,
            image: '/images/paisaje/obra.jpeg',
        },
    ];

    return {
        commissionsTypes,
    };
}
