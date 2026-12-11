<template>
  <img
    :class="small ? 'h-6' : 'h-8'"
    :sizes="sizes || (small ? '120px' : '160px')"
    :srcset="`${logo300} 300w, ${logo600} 600w`"
    :src="logo300"
    alt="Brighton Language Academy"
    class="block w-auto"
    height="60"
    width="300"
  />
</template>

<script>
// 300 and 600px wide copies of brighton-logo.png (1454 × 290), so a phone gets the small
// one and a sharp screen the large one:
//   cwebp -q 85 -metadata none -resize 300 0 brighton-logo.png -o brighton-logo-300.webp
//   cwebp -q 85 -metadata none -resize 600 0 brighton-logo.png -o brighton-logo-600.webp
import logo300 from '@/assets/images/brighton-logo-300.webp'
import logo600 from '@/assets/images/brighton-logo-600.webp'

export default {
  name: 'BrandLogo',
  props: {
    small: { type: Boolean, default: false },
    // the width it is shown at, when a page sizes it itself (h-6 is 120px wide, h-8 160px)
    sizes: { type: String, default: '' }
  },
  data() {
    return { logo300, logo600 }
  }
}
</script>
