import "./api/fetch-patch";
import { createApp } from 'vue'
import App from './App.vue'
import './style.css'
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
  faFileArrowUp,
  faBars,
  faXmark,
  faMagnifyingGlass,
  faChevronRight,
  faChevronDown,
  faCircleCheck,
  faTriangleExclamation,
  faClipboardCheck,
  faGaugeHigh,
  faArrowRight,
  faRotateLeft,
  faCalendarDays,
  faFilter,
  faPlus,
  faPen,
  faTrash,
  faDownload,
  faSpinner,
  faSort,
  faSortUp,
  faSortDown,
  faFilePdf,
  faInbox,
  faUserCheck,
  faUserSlash,
  faUserPlus,
  faLayerGroup,
  faEnvelope,
  faPhone,
  faCopy,
  faArrowLeft,
  faFloppyDisk,
  faCircleInfo,
  faAnglesDown,
  faAnglesUp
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
  faFileArrowUp,
  faBars,
  faXmark,
  faMagnifyingGlass,
  faChevronRight,
  faChevronDown,
  faCircleCheck,
  faTriangleExclamation,
  faClipboardCheck,
  faGaugeHigh,
  faArrowRight,
  faRotateLeft,
  faCalendarDays,
  faFilter,
  faPlus,
  faPen,
  faTrash,
  faDownload,
  faSpinner,
  faSort,
  faSortUp,
  faSortDown,
  faFilePdf,
  faInbox,
  faUserCheck,
  faUserSlash,
  faUserPlus,
  faLayerGroup,
  faEnvelope,
  faPhone,
  faCopy,
  faArrowLeft,
  faFloppyDisk,
  faCircleInfo,
  faAnglesDown,
  faAnglesUp
)

const app = createApp(App)
app.component('font-awesome-icon', FontAwesomeIcon)
app.use(router)
app.mount('#app')
