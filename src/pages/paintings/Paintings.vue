<script setup lang="ts">
import Button from '@/components/ui/button/Button.vue';
import Card from '@/components/ui/card/Card.vue';
import CardContent from '@/components/ui/card/CardContent.vue';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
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


 <section id="oleo">
    <Carousel class=" mt-10 mx-auto w-full max-w-md md:max-w-2xl lg:max-w-4xl"
        :opts="{
        dragFree: true,
        loop: true,
         }"
        :plugins="[plugin]">
        <CarouselContent>
          <CarouselItem v-for="photo in photos" :key="photo">
            <div class="p-1">
                <Card class="bg-black/50 border-none ">
                    <CardContent class="flex aspect-6/4 items-center justify-center p-6">
                      <img
                    :src="photo"
                    alt="Pintura de trabajos anteriores"
                    class="h-150 w-full object-cover"
                    />     
                    </CardContent>
                </Card>
            </div>
          </CarouselItem>
        </CarouselContent>
    </Carousel>
 </section>
  
 <section id="grafito">
    <Carousel class=" mt-10 mx-auto w-full max-w-md md:max-w-2xl lg:max-w-4xl"
        :opts="{
        dragFree: true,
        loop: true,
         }"
        :plugins="[plugin]">
        <CarouselContent>
          <CarouselItem v-for="photo in photos" :key="photo">
            <div class="p-1">
                <Card class="bg-black/50 border-none ">
                    <CardContent class="flex aspect-6/4 items-center justify-center p-6">
                      <img
                    :src="photo"
                    alt="Pintura de trabajos anteriores"
                    class="h-150 w-full object-cover"
                    />     
                    </CardContent>
                </Card>
            </div>
          </CarouselItem>
        </CarouselContent>
    </Carousel>
 </section>

  <section id="watercolors">
    <Carousel class=" mt-10 mx-auto w-full max-w-md md:max-w-2xl lg:max-w-4xl"
        :opts="{
        dragFree: true,
        loop: true,
         }"
        :plugins="[plugin]">
        <CarouselContent>
          <CarouselItem v-for="(photo, index) in photosWatercolors" :key="index">
            <div class="p-1">
                <Card class="bg-black/50 border-none ">
                    <CardContent class="flex aspect-6/4 items-center justify-center p-6">
                      <img
                    :src="photo"
                    alt="Acuarela"
                    class="h-150 w-full object-cover"
                    />     
                    </CardContent>
                </Card>
            </div>
          </CarouselItem>
        </CarouselContent>
    </Carousel>
 </section>

</template>


<style scoped>

</style>