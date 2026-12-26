import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { readingTime } from '@/utils/reading-time'
import registry from '@/data/posts'

/**
 * Le registre, résolu dans la langue courante. `tm()` et non `t()` :
 * `sections` est un message tableau, sur lequel `t()` rend une chaîne vide.
 */
export function usePosts() {
  const { t, tm, locale } = useI18n()

  /** Mois et année suffisent : un billet n'est pas une dépêche. */
  const formatDate = value =>
    new Date(value).toLocaleDateString(locale.value, { year: 'numeric', month: 'long' })

  return computed(() =>
    registry.map((post, index) => ({
      slug: post.slug,
      cover: post.cover,
      number: String(index + 1).padStart(2, '0'),
      date: formatDate(post.date),
      title: t(`${post.key}.title`),
      excerpt: t(`${post.key}.title2`),
      link: `/blog/${post.slug}`,
      minutes: readingTime(tm(`${post.key}.sections`))
    }))
  )
}
