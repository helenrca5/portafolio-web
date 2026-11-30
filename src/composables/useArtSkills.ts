import { Palette, Pencil } from '@lucide/vue'

export function useArtSkills() {
    const artSkills = [
     {
        name: 'Oil Painting',
        description: 'Pinturas de óleo sobre tabla lienzo de varios tamaños',
        icon: Palette,
    },
    {
        name: 'Charcoal Drawing',
        description: 'Dibujos de carboncillo en papel de más de 50cm',
        icon: Pencil,
    },
    {
        name: 'Watercolor',
        description: 'Pequeñas pinturas A4 en acuarelas',
        icon: Palette,
    },  
    ]

    return {
        artSkills,
    }
}