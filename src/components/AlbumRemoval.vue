<template>
  <div class="text-center text-sm">
    <slot />
    <a
      v-if="prefills || !mounted"
      :href="mounted ? chatUrl(message) : contact.facebook"
      class="inline-flex min-h-11 items-center px-2 font-medium underline"
      rel="noopener"
      target="_blank"
      >{{ label }}</a
    >
    <template v-else>
      <button
        :aria-expanded="open"
        class="inline-flex min-h-11 items-center px-2 font-medium underline"
        type="button"
        @click="open = !open"
      >
        {{ label }}
      </button>
      <!-- a computer can't start the chat with this text, so the visitor pastes it -->
      <div v-if="open" class="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 pb-2">
        <code class="select-all">{{ message }}</code>
        <button class="min-h-11 font-semibold underline" type="button" @click="copy">
          {{ copied ? 'ก๊อปแล้ว' : 'ก๊อปข้อความ' }}
        </button>
        <a
          :href="chatUrl()"
          class="inline-flex min-h-11 items-center font-semibold underline"
          rel="noopener"
          target="_blank"
          >ส่งใน Messenger</a
        >
      </div>
    </template>
  </div>
</template>

<script>
import { chatPrefills, chatUrl, contact } from '@/data/site'

// "Remove this photo": opens Messenger with the request written, naming the photo or album.
export default {
  name: 'AlbumRemoval',
  props: {
    message: { type: String, required: true },
    label: { type: String, default: 'แจ้งขอให้ลบรูป' }
  },
  data() {
    // mounted: the build can't know the device, so the first render is the same everywhere
    return { contact, prefills: chatPrefills, mounted: false, open: false, copied: false }
  },
  watch: {
    message() {
      this.copied = false
    }
  },
  mounted() {
    this.mounted = true
  },
  methods: {
    chatUrl,
    async copy() {
      try {
        await navigator.clipboard.writeText(this.message)
        this.copied = true
      } catch {
        // blocked: the text is on screen to select by hand
      }
    }
  }
}
</script>
