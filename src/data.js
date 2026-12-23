export const categories = [
  ['confirmed', 'Confirmed requirements'], ['unclear', 'Unclear statements'],
  ['missing', 'Missing decisions'], ['assumed', 'Unverified assumptions'],
]
export const sampleRequest = 'Hi! We need a booking website for our salon. Customers should pick a time and pay online. Make it look modern, and we want it live soon. Probably an admin panel too.'
export const projects = [
  { id: 'salon', name: 'Salon booking website', date: '18 Dec 2026', status: 'Brief ready', request: sampleRequest,
    confirmed: ['Customers can choose a time slot', 'Online payment'], unclear: ['“Look modern”', '“Live soon”'],
    missing: ['Payment provider', 'Cancellation policy'], assumed: ['An admin panel is in scope'] },
  { id: 'gym', name: 'Gym membership app', date: '15 Dec 2026', status: 'Needs clarification', request: 'We want an app where members can check in and renew. Should work on phones.',
    confirmed: ['Member check-in', 'Membership renewal'], unclear: ['“Work on phones”: native app or website?'],
    missing: ['Renewal pricing'], assumed: ['Each member has a login'] },
  { id: 'bakery', name: 'Bakery order tracker', date: '9 Dec 2026', status: 'Brief ready', request: 'Track cake orders and pickup dates so nothing gets missed.',
    confirmed: ['Record orders', 'Record pickup dates'], unclear: ['“Nothing gets missed”: reminders?'],
    missing: ['Who uses the tracker'], assumed: ['Staff only, no customer access'] },
]
