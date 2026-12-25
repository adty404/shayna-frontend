<template>
    <div>
        <div ref="carousel" class="owl-carousel owl-theme">
            <slot />
        </div>
    </div>
</template>

<script>
import $ from '@/jquery'
import 'owl.carousel'
import 'owl.carousel/dist/assets/owl.carousel.css'
import 'owl.carousel/dist/assets/owl.theme.default.css'

// Replaces vue-owl-carousel, which only supports Vue 2 and bundles jQuery 3.3.1
export default {
    name: 'OwlCarousel',
    props: {
        items: { type: Number, default: 3 },
        loop: { type: Boolean, default: false },
        nav: { type: Boolean, default: true },
        dots: { type: Boolean, default: true },
        autoplay: { type: Boolean, default: false }
    },
    mounted() {
        $(this.$refs.carousel).owlCarousel({ ...this.$props, rewind: true })
    },
    beforeUnmount() {
        $(this.$refs.carousel).trigger('destroy.owl.carousel')
    }
}
</script>
