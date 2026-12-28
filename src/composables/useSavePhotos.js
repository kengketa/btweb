import { ref } from 'vue'
import { fetchPhotos, saveFiles } from '@/utils/savePhotos'

// A save button's state: `status` is '', 'loading', 'tap-again', 'saved' or 'failed'.
export function useSavePhotos() {
  const status = ref('')
  let ready = null // files fetched and waiting for the second tap
  let run = 0 // bumped by reset, so a save for a photo already swiped away is dropped

  function reset() {
    run++
    ready = null
    status.value = ''
  }

  async function save(photos) {
    if (status.value === 'loading') return
    const current = ++run
    const files = ready
    ready = null
    if (!files) status.value = 'loading'
    try {
      const got = files || (await fetchPhotos(photos))
      if (current !== run) return
      const result = await saveFiles(got)
      if (current !== run) return
      if (result === 'tap-again') ready = got
      status.value = result === 'cancelled' ? '' : result
    } catch {
      if (current === run) status.value = 'failed'
    }
  }

  return { status, save, reset }
}
