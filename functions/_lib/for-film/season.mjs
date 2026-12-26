/** the card a page starts on. The week around new year's that's the one everybody needs, and the rest of the time it's birthdays */
export const usual = (now = new Date()) => { const day = new Date(now - 8 * 36e5).toISOString().slice(5, 10); return day >= '12-26' || day <= '01-02' ? 'newyear' : 'birthday'; };
