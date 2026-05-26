<script setup lang="ts">
const title = ref('hello-world')
</script>

<template>
  <el-config-provider namespace="ep">
    <el-button type="primary">Primary</el-button>
    <h1>You did it!</h1> 
    <h1>{{ title }}</h1>
  </el-config-provider>
</template>

<style lang="scss">
h1{
  color: red;
}
</style>
