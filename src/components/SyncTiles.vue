<template>
  <div class="sync" aria-hidden="true">
    <span v-for="n in 3" :key="n" class="sync__tile">
      <svg viewBox="0 0 48 40" focusable="false">
        <circle cx="24" cy="15" r="8" />
        <path d="M8 40v-4a10 10 0 0 1 10-10h12a10 10 0 0 1 10 10v4z" />
      </svg>
      <span class="sync__bar"><span></span></span>
    </span>
  </div>
</template>

<script>
export default { name: 'SyncTiles' }
</script>

<style lang="sass">
.sync
  display: grid
  grid-template-columns: repeat(3, minmax(0, 1fr))
  gap: 0.6rem

.sync__tile
  position: relative
  display: grid
  place-items: end center
  aspect-ratio: 4 / 3
  overflow: hidden
  border-radius: var(--radius-lg)
  background: var(--sofa-tile)

  svg
    display: block
    width: 62%
    fill: var(--sofa)

  &:nth-child(2) svg
    fill: var(--sofa-paper)

.sync__bar
  position: absolute
  inset: auto 8% 8%
  height: 4px
  overflow: hidden
  border-radius: var(--radius-pill)
  background: var(--sofa-ink)

  span
    display: block
    height: 100%
    background: var(--acc)
    transform-origin: 0 50%
    transform: scaleX(0.68)
    animation: sync-play 4s linear

// Trois barres qui partent décalées et finissent ensemble. Une seule fois :
// une boucle demanderait un bouton pour l'arrêter.
.sync__tile:nth-child(1)
  --from: 0.08

.sync__tile:nth-child(2)
  --from: 0.3

.sync__tile:nth-child(3)
  --from: 0.18

@keyframes sync-play
  from
    transform: scaleX(var(--from))
  30%
    transform: scaleX(0.36)
  to
    transform: scaleX(0.68)
</style>
