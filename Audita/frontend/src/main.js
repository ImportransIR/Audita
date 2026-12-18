import "./api/fetch-patch";
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// Font Awesome
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faUser,
  faRightFromBracket,
  faSquarePollVertical,
  faSheetPlastic,
  faGavel,
  faFileExport,
  faBuilding,
  faUsers,
  faShieldHalved,
  faFileArrowUp
} from '@fortawesome/free-solid-svg-icons'

library.add(
  faUser,
  faRightFromBracket,
  faSquarePollVertical,
  faSheetPlastic,
  faGavel,
  faFileExport,
  faBuilding,
  faUsers,
  faShieldHalved,
  faFileArrowUp
)

const app = createApp(App)
app.component('font-awesome-icon', FontAwesomeIcon)
app.use(router)
app.mount('#app')
