<template>
  <div class="app">
    <!-- 引入Form表单组件 -->
    <Form />
  </div>
</template>

<script setup>
// 导入Form组件
import Form from './components/Form.vue'
</script>

<style>
/* 页面基础样式 */
.app {
  max-width: 500px;
  margin: 0 auto;
}
</style>