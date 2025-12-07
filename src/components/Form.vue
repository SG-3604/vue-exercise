<template>
  <!-- 导航栏 -->
  <van-nav-bar title="登录表单" />

  <!-- Form表单组件 -->
  <van-form @submit="onSubmit">
    <!-- 表单分组 -->
    <van-cell-group>
      <!-- 用户名输入框 -->
      <van-field
          v-model="username"
          name="username"
          label="用户名"
          placeholder="请输入用户名"
          :rules="[{ required: true, message: '请填写用户名' }]"
      />

      <!-- 密码输入框（密码类型） -->
      <van-field
          v-model="password"
          type="password"
          name="password"
          label="密码"
          placeholder="请输入密码"
          :rules="[{ required: true, message: '请填写密码' }]"
      />
    </van-cell-group>

    <!-- 提交按钮 -->
    <div style="margin: 16px;">
      <van-button round block type="primary" native-type="submit">
        提交登录
      </van-button>
    </div>
  </van-form>
</template>

<script setup>
import { ref } from 'vue'
import { showToast } from 'vant'

// 定义表单数据
const username = ref('')
const password = ref('')

// 表单提交事件
const onSubmit = (values) => {
  console.log('表单提交数据：', values)
  // 提交成功提示
  showToast(`登录成功！用户名：${values.username}`)
}
</script>