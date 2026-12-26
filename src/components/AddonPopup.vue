<template>
  <transition name="addon-pop">
    <aside
      v-if="modelValue"
      class="addon-pop"
      role="dialog"
      aria-modal="false"
      aria-labelledby="addon-pop-title"
      aria-describedby="addon-pop-body"
      @keydown.esc="$emit('dismiss')"
    >
      <button type="button" class="addon-pop__close" :aria-label="$t('addon.dismiss')" @click="$emit('dismiss')">
        <q-icon :name="icons.close" size="20px" />
      </button>

      <sync-tiles class="addon-pop__art" />

      <p class="addon-pop__kicker mono">{{ $t('addon.kicker') }}</p>
      <h2 id="addon-pop-title" class="addon-pop__title">{{ $t('addon.title') }}</h2>
      <p id="addon-pop-body" class="addon-pop__body">{{ $t('addon.short') }}</p>

      <div class="addon-pop__actions">
        <q-btn
          class="app-btn app-btn--sofa"
          no-caps
          unelevated
          :href="addon.store"
          target="_blank"
          rel="noopener"
          :icon-right="icons.northEast"
          :label="$t('addon.install')"
          @click="$emit('install')"
        />
        <router-link class="addon-pop__more" :to="$lp(`/blog/${addon.article}`)" @click="$emit('dismiss')">
          {{ $t('addon.story') }}
        </router-link>
      </div>

      <p class="addon-pop__note">{{ $t('addon.note') }}</p>
    </aside>
  </transition>
</template>

<script>
import SyncTiles from '@/components/SyncTiles.vue'
import addon from '@/data/addon'
import icons from '@/data/icons'

export default {
  name: 'AddonPopup',
  components: { SyncTiles },
  props: {
    modelValue: { type: Boolean, required: true }
  },
  emits: ['dismiss', 'install'],
  data() {
    return { addon, icons }
  }
}
</script>

<style lang="sass">
.addon-pop
  position: fixed
  right: clamp(0.75rem, 2vw, 1.5rem)
  bottom: clamp(0.75rem, 2vw, 1.5rem)
  z-index: 2500
  width: min(23rem, calc(100vw - 1.5rem))
  max-height: calc(100svh - var(--header-height) - 1.5rem)
  overflow-y: auto
  padding: 1.25rem
  border: var(--hairline) solid var(--sofa-line)
  border-radius: var(--radius-lg)
  color: var(--sofa-paper)
  background: var(--sofa-ink)
  box-shadow: var(--shadow-lg)

  *:focus-visible
    outline-color: var(--sofa)

  // Sur téléphone, l'extension ne s'installe pas : l'annonce reste brève et
  // laisse la page lisible au-dessus d'elle.
  @media (max-width: 599px)
    left: 0.75rem
    right: 0.75rem
    width: auto
    padding: 1rem

    .addon-pop__art,
    .addon-pop__kicker
      display: none

    .addon-pop__title
      margin-right: 2.5rem

    .addon-pop__body
      font-size: var(--step--1)

.addon-pop__close
  position: absolute
  top: 0.35rem
  right: 0.35rem
  z-index: 1
  display: grid
  place-items: center
  width: 44px
  height: 44px
  border: 0
  border-radius: 50%
  color: var(--sofa-paper)
  background: var(--sofa-ink)
  cursor: pointer

  &:hover
    color: var(--sofa)

.addon-pop__art
  margin-right: 2.75rem

.addon-pop__kicker
  margin: 1.1rem 0 0.5rem
  color: var(--sofa)

.addon-pop__title
  margin: 0
  font-size: var(--step-2)
  color: var(--sofa-paper)

.addon-pop__body
  margin: 0.75rem 0 0
  font-size: var(--step-0)
  line-height: 1.5
  color: var(--sofa-paper-2)

.addon-pop__actions
  display: flex
  flex-wrap: wrap
  align-items: center
  gap: 0.75rem 1.1rem
  margin-top: 1.1rem

.addon-pop__more
  padding-block: 0.6rem
  font-size: var(--step--1)
  color: var(--sofa-paper)
  text-decoration-color: var(--sofa)

.addon-pop__note
  margin: 0.75rem 0 0
  font-size: var(--step--1)
  color: var(--sofa-paper-2)

.addon-pop-enter-active
  transition: opacity 0.4s, transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)

.addon-pop-leave-active
  transition: opacity 0.2s, transform 0.2s

.addon-pop-enter-from,
.addon-pop-leave-to
  opacity: 0
  transform: translate3d(0, 1.5rem, 0)
</style>
