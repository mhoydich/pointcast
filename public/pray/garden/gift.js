// Only gift codes cross into the player. Never forward names or tracking fields.
(() => {
  const direct = document.getElementById('direct')
  const target = new URL(direct.href)
  const query = new URLSearchParams(location.search)
  const one = key => query.getAll(key).length === 1 ? query.get(key) : ''
  const gift = one('gift')
  if (target.pathname === '/garden/flame' && gift === 'light') {
    target.search = 'gift=light'
  } else if (target.pathname === '/garden' && gift === 'flower') {
    const wish = one('wish'), color = one('color')
    if (/^[0-5]$/.test(wish) && /^[0-5]$/.test(color)) {
      target.search = new URLSearchParams({gift, wish, color}).toString()
    }
  }
  // Set the destination before mounting so a gift never boots the game twice.
  const slot = document.querySelector('template')
  const frame = slot.content.querySelector('iframe')
  direct.href = frame.src = target.href
  slot.replaceWith(frame)
})()
