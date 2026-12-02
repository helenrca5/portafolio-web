<script setup lang="ts">
import Button from '@/components/ui/button/Button.vue';
import Card from '@/components/ui/card/Card.vue';
import CardContent from '@/components/ui/card/CardContent.vue';
import {
Carousel,
CarouselContent,
CarouselItem,
CarouselPrevious,
CarouselNext,
} from '@/components/ui/carousel'
import { House } from '@lucide/vue'
import { useRouter } from 'vue-router'
import Autoplay from 'embla-carousel-autoplay'

const router = useRouter()

const plugin = Autoplay({
  delay: 2000,
  stopOnMouseEnter: true,
  stopOnInteraction: false,
})

const photos = [
  '/images/paint1.jpeg',
  '/images/paint2.jpeg',
  '/images/paint3.jpeg',
  '/images/paint4.jpeg',
  '/images/paint5.jpeg',
]

const photosWatercolors = [
  '/images/watercolors/bailarina.jpeg',
  '/images/watercolors/body2.jpeg',
  '/images/watercolors/water1.jpeg',
  '/images/watercolors/bodies.jpeg',
  '/images/watercolors/body3.jpeg',
  '/images/watercolors/body4.jpeg',
  '/images/watercolors/body5.jpeg',
]

const photosCharcoal = [
  '/images/charcoal/DIBUJO.jpeg',
  '/images/charcoal/dibujo 2.jpeg',
  '/images/charcoal/dibujo 3.jpeg',
  '/images/charcoal/dibujo 4.jpeg',
  '/images/charcoal/dibujo 5.jpeg',
  '/images/charcoal/dibujo 6.jpeg',
]


function scrollToOleo() {
  document.getElementById('oleo')?.scrollIntoView({ behavior: 'smooth' })
}

function scrollToGrafito() {
  document.getElementById('grafito')?.scrollIntoView({ behavior: 'smooth' })
}

function scrollToWatercolors() {
  document.getElementById('watercolors')?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>

 <div class="relative">
        <Button
          type="button"
          variant="ghost"
          size="icon-lg"
          aria-label="Volver al inicio"
          title="Volver al inicio"
          class="absolute left-4 top-4 text-white hover:bg-white/20"
          @click="router.push('/')"
        >
          <House class="size-7" />
        </Button>

        <h1 class="relative text-3xl font-Helvetica-bold mt-4 mb-4 text-center text-white">
            Previous Works
        </h1>

 </div>



 
<div>
    <h2 class="text-xl font-Helvetica-bold mb-4 text-center text-white mt-4">
        <a href="#oleo" @click.prevent="scrollToOleo"
        class="hover:text-black mr-4"
        >Oil Paintings</a>
        
        <a href="#grafito" @click.prevent="scrollToGrafito" class="hover:text-black mr-4"> Charcoal Drawings</a>
        <a href="#watercolors" @click.prevent="scrollToWatercolors" class="hover:text-black mr-4"> Watercolors</a>
    
        
        
    </h2>
</div>


 <section id="oleo" class="scroll-mt-10 py-12 md:py-16">
  <div class="mb-6 px-4 text-center">
    <p class="text-sm uppercase tracking-[0.3em] text-white/60">
     Traditional Art
    </p>

    <h2 class="mt-2 text-3xl md:text-4xl font-Helvetica-bold text-white">
    Oil Paintings
    </h2>

    <p class="mt-3 mx-auto max-w-xl text-white/70">
    Una colección de mis obras más recientes centradas en el retrato.
    </p>
    </div>
    <Carousel class="mt-10 mx-auto w-full max-w-[1400px] px-4"
        :opts="{
        dragFree: true,
        loop: true,
         }"
        :plugins="[plugin]">
        <CarouselContent>
          <CarouselItem v-for="photo in photos" :key="photo">
            <div class="p-1">
                <Card class="mx-auto w-full max-w-88 bg-black/50 border-none">
                    <CardContent class="flex w-full items-center justify-center p-2 bg-black/30 p-3 md:p-6">
                      <img
                    :src="photo"
                    alt="Pintura de trabajos anteriores"
                    class="mx-auto w-full max-w-[320px] sm:max-w-[420px] md:max-w-[560px] lg:max-w-[720px] xl:max-w-[850px] aspect-[4/3] object-contain rounded-lg"
                    />     
                    </CardContent>
                </Card>
            </div>
          </CarouselItem>
        </CarouselContent>
        <CarouselPrevious/>
        <CarouselNext/>
    </Carousel>
 </section>
  
 <section id="grafito" class="scroll-mt-10 py-12 md:py-16">
  <div class="mb-6 px-4 text-center">
    <h2 class="mt-2 text-3xl md:text-4xl font-Helvetica-bold text-white">
    Charcoal Drawings
    </h2>
    <p class="mt-3 mx-auto max-w-xl text-white/70">
    Estudios del cuerpo humano en tiza, carboncillo y más.
    </p>
  </div>
    <Carousel class="mt-10 mx-auto w-full max-w-[1400px] px-4"
        :opts="{
        dragFree: true,
        loop: true,
         }"
        :plugins="[plugin]">
        <CarouselContent>
          <CarouselItem v-for="photo in photosCharcoal" :key="photo">
            <div class="p-1">
                <Card class="mx-auto w-full max-w-88 bg-black/50 border-none">
                    <CardContent class="flex w-full items-center justify-center p-2 bg-black/30 p-3 md:p-6">
                      <img
                    :src="photo"
                    alt="Pintura de trabajos anteriores"
                    class="mx-auto w-full max-w-[320px] sm:max-w-[420px] md:max-w-[560px] lg:max-w-[720px] xl:max-w-[850px] aspect-[4/3] object-contain rounded-lg"
                    />     
                    </CardContent>
                </Card>
            </div>
          </CarouselItem>
        </CarouselContent>
       <CarouselPrevious/>
       <CarouselNext/>
    </Carousel>
 </section>

  <section id="watercolors" class="scroll-mt-10 py-12 md:py-16">
    <div class="mb-6 px-4 text-center">
      <h2 class="mt-2 text-3xl md:text-4xl font-Helvetica-bold text-white">
      Watercolors
      </h2>
      <p class="mt-3 mx-auto max-w-xl text-white/70">
      Estudios varios de acuarela.
      </p>
  </div>
    <Carousel class="mt-10 mx-auto w-full max-w-[1400px] px-4"
        :opts="{
        dragFree: true,
        loop: true,
         }"
        :plugins="[plugin]">
        <CarouselContent>
          <CarouselItem v-for="(photo, index) in photosWatercolors" :key="index">
            <div class="p-1">
                <Card class="mx-auto w-full max-w-88 bg-black/50 border-none">
                    <CardContent class="flex w-full items-center justify-center p-2 bg-black/30 p-3 md:p-6">
                      <img
                    :src="photo"
                    alt="Acuarela"
                    class="mx-auto w-full max-w-[320px] sm:max-w-[420px] md:max-w-[560px] lg:max-w-[720px] xl:max-w-[850px] aspect-[4/3] object-contain rounded-lg"
                    />     
                    </CardContent>
                </Card>
            </div>
          </CarouselItem>
        </CarouselContent>
        <CarouselPrevious/>
        <CarouselNext/>
    </Carousel>
 </section>

</template>


<style scoped>

</style>