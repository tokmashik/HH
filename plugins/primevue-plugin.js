import { defineNuxtPlugin } from '#app';
import PrimeVue from 'primevue/config';
import InputText from 'primevue/inputtext';
import Button from 'primevue/button';
import Toast from 'primevue/toast';
import ToastService from 'primevue/toastservice';
import Avatar from 'primevue/avatar';
import AvatarGroup from 'primevue/avatargroup';   
import FocusTrap from 'primevue/focustrap';
import Checkbox from 'primevue/checkbox';
import Password from 'primevue/password';
import Chip from 'primevue/chip';
import TabView from 'primevue/tabview';
import TabPanel from 'primevue/tabpanel';
import Card from 'primevue/card';
import Image from 'primevue/image';
import SelectButton  from 'primevue/selectbutton';
import Calendar from 'primevue/calendar';
import MultiSelect from 'primevue/multiselect';
import AnimateOnScroll from 'primevue/animateonscroll';
import Dropdown from 'primevue/dropdown';
import Divider from 'primevue/divider';
import Sidebar from 'primevue/sidebar';
import Paginator from 'primevue/paginator';
import Accordion from 'primevue/accordion';
import AccordionTab from 'primevue/accordiontab';
import Message from 'primevue/message';
import Badge from 'primevue/badge';
import ScrollTop from 'primevue/scrolltop';
import ScrollPanel from 'primevue/scrollpanel';
// import FloatLabel from 'primevue/floatlabel';

export default defineNuxtPlugin(nuxtApp => {
  // const { provide } = nuxtApp
  nuxtApp.vueApp.use(PrimeVue, {
      locale: {
        monthNames: ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'],
        dayNamesMin: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
        monthNamesShort: ['Янв', 'Февр', 'Март', 'Апр', 'Май', 'Июнь', 'Июль', 'Авг', 'Сент', 'Окт', 'Нояб', 'Дек'],
        dayNames: ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'],
        dayNamesShort: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
        firstDayOfWeek: "1",
        dateFormat: "dd/mm/yy",
    } 
  });
  nuxtApp.vueApp.use(PrimeVue, { ripple: true });
  nuxtApp.vueApp.use(ToastService);
  nuxtApp.vueApp.directive('animateonscroll', AnimateOnScroll);
  nuxtApp.vueApp.directive('focustrap', FocusTrap);
  nuxtApp.vueApp.component('Badge', Badge);
  // nuxtApp.vueApp.use(FloatLabel);
  nuxtApp.vueApp.component('Button', Button);
  nuxtApp.vueApp.component('ScrollTop', ScrollTop);
  nuxtApp.vueApp.component('ScrollPanel', ScrollPanel);
  nuxtApp.vueApp.component('InputText', InputText);
  nuxtApp.vueApp.component('Toast', Toast);
  nuxtApp.vueApp.component('Avatar', Avatar);
  nuxtApp.vueApp.component('AvatarGroup', AvatarGroup);
  nuxtApp.vueApp.component('Checkbox', Checkbox);
  nuxtApp.vueApp.component('Password', Password);
  nuxtApp.vueApp.component('Chip', Chip);
  nuxtApp.vueApp.component('TabView', TabView);
  nuxtApp.vueApp.component('TabPanel', TabPanel);
  nuxtApp.vueApp.component('Card', Card);
  nuxtApp.vueApp.component('Image', Image);
  nuxtApp.vueApp.component('SelectButton', SelectButton);
  nuxtApp.vueApp.component('Calendar', Calendar);
  nuxtApp.vueApp.component('MultiSelect', MultiSelect);
  nuxtApp.vueApp.component('Dropdown', Dropdown);
  nuxtApp.vueApp.component('Divider', Divider);
  nuxtApp.vueApp.component('Sidebar', Sidebar);
  nuxtApp.vueApp.component('Paginator', Paginator);
  nuxtApp.vueApp.component('Accordion', Accordion);
  nuxtApp.vueApp.component('AccordionTab', AccordionTab);
  nuxtApp.vueApp.component('Message', Message);
  return { // https://github.com/primefaces/primevue/issues/2533
    provide: {
      toast: nuxtApp.vueApp.config.globalProperties.$toast
    }
  }
})