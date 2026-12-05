import { createRouter, createWebHistory } from 'vue-router'
import Landing from '../components/Landing.vue'
import Projects from '../views/Projects.vue'
import Resume from '../views/Resume.vue'
import NotFound from '../views/NotFound.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: Landing,
    meta: { transition: 'slide-left', hideOverflow: true, title: 'Sam Key | Full Stack Developer' }
  },
  {
    path: "/projects",
    name: 'projects',
    component: Projects,
    meta: { hideOverflow: true, title: 'Projects | Sam Key' }
  },
  {
    path: "/resume",
    name: "resume",
    component: Resume,
    meta: { hideOverflow: false, title: 'Resume | Sam Key' }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: NotFound,
    meta: { hideOverflow: false, title: 'Page not found | Sam Key' }
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

router.afterEach((to) => { document.title = to.meta.title })

export default router
