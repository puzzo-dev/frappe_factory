<script setup>
import { Alert, Button, FormControl } from 'frappe-ui'
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import LoginBox from '@/components/LoginBox.vue'
import { edge, session } from '@/data/edge'

// A local technician account on the box, so it opens without internet.
const route = useRoute()
const router = useRouter()
const name = ref('ibrahim.k')
const enter = () => {
  session.user = name.value.trim()
  router.push({ name: 'EdgeStatus' })
}
const password = ref('')
const locked = ref(route.query.state === 'locked')
</script>

<template>
  <LoginBox :title="`Log in to ${edge.place().name}`" :text="`The edge box of ${edge.place().plant}`" mark="E">
    <form class="space-y-4" @submit.prevent="enter">
      <Alert v-if="locked" theme="red" title="Locked for 15 minutes" description="5 wrong passwords for ibrahim.k. Try again at 09:02, or set a new password on the box." :dismissible="false" />
      <FormControl v-model="name" type="text" label="Username" autocomplete="username" required />
      <FormControl v-model="password" type="password" label="Password" autocomplete="current-password" required />
      <Button class="w-full" variant="solid" type="submit" label="Log in" :disabled="locked || !password" />
    </form>
    <template #after>Accounts of this box only. They work without internet.</template>
  </LoginBox>
</template>
