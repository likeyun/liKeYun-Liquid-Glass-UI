import LgGlass from './LgGlass.vue';
import LgSearchBar from './LgSearchBar.vue';
import LgOrbButton from './LgOrbButton.vue';
import LgGelButton from './LgGelButton.vue';
import LgModal from './LgModal.vue';
import LgDropdown from './LgDropdown.vue';
import LgTabs from './LgTabs.vue';
import LgInput from './LgInput.vue';
import LgSwitch from './LgSwitch.vue';
import LgTooltip from './LgTooltip.vue';
import LgProgress from './LgProgress.vue';
import LgBadge from './LgBadge.vue';
import LgDock from './LgDock.vue';
import LgToastContainer from './LgToastContainer.vue';
import LgTable from './LgTable.vue';
import LgPagination from './LgPagination.vue';
import LgDrawer from './LgDrawer.vue';
import LgAlert from './LgAlert.vue';
import LgPopconfirm from './LgPopconfirm.vue';
import LgSelect from './LgSelect.vue';
import LgCheckboxGroup from './LgCheckboxGroup.vue';
import LgRadioGroup from './LgRadioGroup.vue';
import LgInputNumber from './LgInputNumber.vue';
import LgTextarea from './LgTextarea.vue';
import LgDatePicker from './LgDatePicker.vue';
import LgBreadcrumb from './LgBreadcrumb.vue';
import LgSteps from './LgSteps.vue';
import LgMenu from './LgMenu.vue';
import LgStatistic from './LgStatistic.vue';
import LgTag from './LgTag.vue';
import LgAvatar from './LgAvatar.vue';
import LgDescriptions from './LgDescriptions.vue';
import LgTimeline from './LgTimeline.vue';
import LgEmpty from './LgEmpty.vue';
import LgSpin from './LgSpin.vue';
import { useToast } from '../composables/useToast';

const components = {
  LgGlass,
  LgSearchBar,
  LgOrbButton,
  LgGelButton,
  LgModal,
  LgDropdown,
  LgTabs,
  LgInput,
  LgSwitch,
  LgTooltip,
  LgProgress,
  LgBadge,
  LgDock,
  LgToastContainer,
  LgTable,
  LgPagination,
  LgDrawer,
  LgAlert,
  LgPopconfirm,
  LgSelect,
  LgCheckboxGroup,
  LgRadioGroup,
  LgInputNumber,
  LgTextarea,
  LgDatePicker,
  LgBreadcrumb,
  LgSteps,
  LgMenu,
  LgStatistic,
  LgTag,
  LgAvatar,
  LgDescriptions,
  LgTimeline,
  LgEmpty,
  LgSpin
};

export {
  LgGlass,
  LgSearchBar,
  LgOrbButton,
  LgGelButton,
  LgModal,
  LgDropdown,
  LgTabs,
  LgInput,
  LgSwitch,
  LgTooltip,
  LgProgress,
  LgBadge,
  LgDock,
  LgToastContainer,
  LgTable,
  LgPagination,
  LgDrawer,
  LgAlert,
  LgPopconfirm,
  LgSelect,
  LgCheckboxGroup,
  LgRadioGroup,
  LgInputNumber,
  LgTextarea,
  LgDatePicker,
  LgBreadcrumb,
  LgSteps,
  LgMenu,
  LgStatistic,
  LgTag,
  LgAvatar,
  LgDescriptions,
  LgTimeline,
  LgEmpty,
  LgSpin,
  useToast
};

export default {
  install(app) {
    Object.entries(components).forEach(([name, component]) => {
      app.component(name, component);
    });
  }
};
