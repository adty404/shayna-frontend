import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Product from '../views/Product.vue'
import ShoppingCart from '../views/ShoppingCart.vue'
import Success from '../views/Success.vue'

const routes = [{
        path: '/',
        name: 'Home',
        component: Home
    },
    {
        path: '/about',
        name: 'About',
        // lazy-loaded: gets its own chunk
        component: () =>
            import('../views/About.vue')
    },
    {
        path: '/product/:id',
        props: true,
        name: 'product',
        component: Product
    },
    {
        path: '/shoppingCart',
        name: 'shoppingcart',
        component: ShoppingCart
    },
    {
        path: '/success',
        name: 'success',
        component: Success
    }
]

const router = createRouter({
    history: createWebHashHistory(),
    routes
})

export default router