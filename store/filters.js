import { defineStore } from "pinia";
const initialValue = {
  filters: {
    selectedCompanies: [],
    startDate: null,
    endDate: null,
    publishResume: false,
    resumeUpdates: false,
    selectedRegions: [],
  }
}

export const useFilterStore = defineStore('filters', {
  state: () => ({
    filters: {
      selectedCompanies: [],
      startDate: null,
      endDate: null,
      publishResume: false,
      resumeUpdates: false,
      selectedRegions: [],
    }
  }),
  actions: {
    clearFilter() {
      this.filters = {...initialValue.filters}
    },
    clearField(key) {
      this.filters[key] = initialValue.filters[key]
    },
    clearCategory(category) {
      switch(category) {
        case 'company':
          this.filters.selectedCompanies = [];
          break;
        case 'activity':
          ['startDate', 'endDate', 'publishResume', 'resumeUpdates'].forEach((key) => {
            this.filters[key] = null;
          })
          break;
        case 'region':
          this.filters.selectedRegions = [];
          break;
      } 
    }
  },
  getters: {
    filtersCount() {
      let count = 0;
        if (this.filters.selectedCompanies.length) count += 1;
        if (this.filters.startDate || this.filters.endDate) count += 1;
        if (this.filters.publishResume) count += 1;
        if (this.filters.resumeUpdates) count += 1;
        if (this.filters.selectedRegions.length) count += 1;
      return count;
    }
  }
});