import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { RouterView, createMemoryHistory, createRouter } from 'vue-router'
import { Cookies } from 'quasar'
import routes from '@/router/routes'
import AddonPopup from '@/components/AddonPopup.vue'
import TheFooter from '@/components/TheFooter.vue'
import addon from '@/data/addon'
import posts from '@/data/posts'
import { isAddonDismissed } from '@/utils/preferences'

const DELAY = 4000
const CONSENT = 'accepted_tracking_cookies'

let wrapper

async function mountHome() {
  const router = createRouter({ history: createMemoryHistory(), routes })
  router.push('/en')
  await router.isReady()
  // La route porte déjà le gabarit : le monter en racine en ferait deux.
  wrapper = mount(RouterView, { attachTo: document.body, global: { plugins: [router] } })
  await flushPromises()
}

async function elapse(ms) {
  vi.advanceTimersByTime(ms)
  await flushPromises()
}

const popup = () => wrapper.find('.addon-pop')

beforeEach(async () => {
  localStorage.clear()
  Cookies.set(CONSENT, 'false', { path: '/' })
  // Les pages chargées à la demande passent avant les minuteries simulées.
  await mountHome()
  wrapper.unmount()
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
})

afterEach(() => {
  wrapper.unmount()
  vi.useRealTimers()
  Cookies.remove(CONSENT, { path: '/' })
  localStorage.clear()
})

describe('the Sofabuds popup', () => {
  it('waits before showing, then links to the store and the article', async () => {
    await mountHome()
    await elapse(DELAY - 1)
    expect(popup().exists()).toBe(false)

    await elapse(1)
    expect(popup().exists()).toBe(true)

    const store = popup().find('.app-btn--sofa')
    expect(store.attributes()).toMatchObject({ href: addon.store, target: '_blank', rel: 'noopener' })
    expect(popup().find('.addon-pop__more').attributes('href')).toBe(`/en/blog/${addon.article}`)
    expect(posts.some(post => post.slug === addon.article)).toBe(true)
  })

  it('stays away while the cookie banner is asking', async () => {
    Cookies.remove(CONSENT, { path: '/' })
    await mountHome()
    await elapse(DELAY * 3)
    expect(popup().exists()).toBe(false)
  })

  it('stays away while the legal notice is open', async () => {
    await mountHome()
    wrapper.findComponent(TheFooter).vm.$emit('open-legal')
    await flushPromises()
    await elapse(DELAY)
    expect(popup().exists()).toBe(false)
  })

  it('does not come back once closed', async () => {
    await mountHome()
    await elapse(DELAY)
    await popup().find('.addon-pop__close').trigger('click')
    expect(wrapper.findComponent(AddonPopup).props('modelValue')).toBe(false)
    expect(isAddonDismissed()).toBe(true)

    wrapper.unmount()
    await mountHome()
    await elapse(DELAY * 3)
    expect(popup().exists()).toBe(false)
  })

  it('closes on Escape from inside, and on following the store link', async () => {
    await mountHome()
    await elapse(DELAY)
    await popup().trigger('keydown', { key: 'Escape' })
    expect(isAddonDismissed()).toBe(true)

    localStorage.clear()
    wrapper.unmount()
    await mountHome()
    await elapse(DELAY)
    await popup().find('.app-btn--sofa').trigger('click')
    expect(isAddonDismissed()).toBe(true)
  })
})

describe('home', () => {
  it('lists the three latest articles', async () => {
    await mountHome()
    const links = wrapper.findAll('.note__title a').map(link => link.attributes('href'))
    expect(links).toEqual(posts.slice(0, 3).map(post => `/en/blog/${post.slug}`))
  })
})
