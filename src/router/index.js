import { createRouter, createWebHistory } from 'vue-router'
//import HomeView from '../views/HomeView.vue'
import LandingPage from'@/components/LandingPage.vue'
import Login from'@/components/Login.vue'
import SignUp from'@/components/SignUp.vue'
import HomePage from'@/components/HomePage.vue'
import Profile from'@/components/Profile.vue'
import Bundles from'@/components/Bundles.vue'
import Admin from'@/components/Admin.vue'
import GymLocation from'@/components/GymLocations.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
    path:'/',
    name: 'landingpage',
    component: LandingPage,
    },
     {
    path:'/login',
    name: 'Loginpage',
    component: Login,
    },
     {
    path:'/signup',
    name: 'Signup',
    component: SignUp,
    }, {
    path:'/homepage',
    name: 'Homepage',
    component: HomePage,
    },
     {
    path:'/profile',
    name: 'Profile',
    component: Profile,
    },
     {
    path:'/bundles',
    name: 'Bundles',
    component: Bundles,
    },
    {
    path:'/admin',
    name: 'Admin',
    component: Admin,
    },
    {
    path:'/gymlocation',
    name: 'GymLocation',
    component: GymLocation,
    },

  ],
})

export default router
