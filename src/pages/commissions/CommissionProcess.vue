<script setup lang="ts">
import {
Accordion,
AccordionItem,
AccordionTrigger,
AccordionContent,
} from '@/components/ui/accordion'


    const steps = [
        {
            value: 'step-1',
            title: 'Paso 1: Envía tu solicitud ',
            description: 'Dime tu idea, estilo de preferencia y si tienes algunas referencias.',
        },
        {
            value: 'step-2',
            title: 'Paso 2: Confirmación',
            description: 'Revisaré tu solicitud y te confirmare los detalles y el precio.',
        },
        {
            value: 'step-3',
            title: 'Paso 3: Creación',
            description: 'Una vez todo confirmado empezaré a trabajar en la obra y te compartiré el proceso.',
        },
        {
            value: 'step-4',
            title: 'Paso 4: Entrega',
            description: 'El arte completado será entregado a ti en el formato acordado. También discutiremos cualquier toque final o ajuste si es necesario.',
        },
    ]
</script>

<template>
    <section class="mx-auto max-w-3xl space-y-8">
        <header class="text-center">
            <h2 class="mb-4 text-3xl font-bold">
                Proceso de Comisión
            </h2>
            <p class="text-white/70">
                Sigue estos pasos para comenzar tu comisión.
            </p>
        </header>
        <Accordion type="single" collapsible>
            <AccordionItem
            v-for="step in steps"
            :key="step.value"
            :value="step.value"
            >
             <AccordionTrigger>
            {{ step.title }}
            </AccordionTrigger>

            <AccordionContent>
            {{ step.description }}
            </AccordionContent>                     
        </AccordionItem>
        </Accordion>
    </section>

</template>



<style scoped>

</style>