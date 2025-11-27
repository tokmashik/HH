<template>
  <div>
    <TabView>
      <TabPanel header="Резюме наших сотрудников">
        <ResumesTable />
      </TabPanel>
      <TabPanel 
        :disabled="true"
        header="БД заработных плат"
      />
    </TabView>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'HR.HH',
})
definePageMeta({
  // middleware: 'auth',
})
</script>