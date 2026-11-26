<script setup lang="ts">
import Card from '@/components/ui/card/Card.vue';
import CardContent from '@/components/ui/card/CardContent.vue';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel'
import Autoplay from 'embla-carousel-autoplay'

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

</script>

<template>
 <div>
        <h1 class="relative text-3xl font-Helvetica-bold mb-4">
            Previous Works
        </h1>
 </div>
 <div>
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
 </div>
  



</template>


<style scoped>

</style>