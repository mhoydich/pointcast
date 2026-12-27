// The order and the groups of pointcast.xyz/say/, what each [name] stands for, and the words around the words, in two languages.
export const GROUPS = [
  ['new', { en: 'new year’s', es: 'año nuevo' }, ['new-years', 'bad-year', 'alone-tonight']],
  ['gone', { en: 'somebody has died', es: 'murió alguien' }, ['pet', 'parent', 'died', 'late-to-hear', 'a-year-on', 'miscarriage']],
  ['hard', { en: 'they’re having a hard time', es: 'lo están pasando mal' }, ['diagnosis', 'surgery', 'long-ill', 'early-baby', 'caring', 'low', 'get-well']],
  ['ended', { en: 'something’s ended', es: 'algo se terminó' }, ['broke-up', 'divorce', 'lost-job', 'didnt-get-it', 'last-day', 'moved-away', 'empty-nest']],
  ['good', { en: 'it’s good news', es: 'son buenas noticias' }, ['baby', 'wedding', 'new-job', 'graduated']],
  ['eve', { en: 'it’s tomorrow', es: 'es mañana' }, ['exam', 'interview']],
  ['birthday', { en: 'it’s their birthday', es: 'es su cumpleaños' }, ['birthday-old', 'birthday-work', 'birthday-late']],
  ['thanks', { en: 'thank you', es: 'gracias' }, ['thanks-present', 'thanks-having-us', 'thanks-teacher']],
  ['sorry', { en: 'sorry', es: 'perdón' }, ['sorry-wrong', 'sorry-forgot', 'froze']],
  ['awkward', { en: 'it’s a little awkward', es: 'da un poco de pena' }, ['its-been-a-year', 'no-thanks', 'cancel', 'money-back', 'dish-back', 'after-first-date', 'not-a-second']],
  ['you', { en: 'it’s about you', es: 'es sobre ti' }, ['not-okay']],
  ['none', { en: 'no reason at all', es: 'sin ningún motivo' }, ['thinking-of-you', 'new-neighbor']],
];
const who = (en, es) => ({ en, es });
export const NAME = {
  pet: who('the dog or cat’s name', 'el nombre del perro o del gato'), parent: who('their mom or dad’s name', 'el nombre de su mamá o su papá'),
  died: who('the name of who died', 'el nombre de quien murió'), 'late-to-hear': who('the name of who died', 'el nombre de quien murió'), 'a-year-on': who('the name of who died', 'el nombre de quien murió'),
  'early-baby': who('the baby’s name', 'el nombre del bebé'), baby: who('the baby’s name', 'el nombre del bebé'), 'thanks-teacher': who('the kid’s name', 'el nombre de la criatura'), 'empty-nest': who('the kid’s name', 'el nombre de la criatura'),
  'bad-year': who('their name', 'el nombre de quien murió'), any: who('their name', 'su nombre'),
};
export const WORDS = {
  en: { say: 'what to say', title: 'what do i even say', lead: 'something’s happened and you’re standing there with the phone. pick what it is. you’ll find ten or so things you can send tonight, just as they are.', find: 'what happened?', none: 'nothing under that yet. try one word: dog, sorry, exam.',
    tip: 'tap one to copy it. change whatever you like.', mine: 'the underlined parts are yours to change.', name: '[name]', copy: 'copy', copied: 'copied', send: 'send', unnamed: 'copied. put their name where it says [name].', byhand: 'press and hold to copy', not: 'maybe not', gifts: 'or send something with it', near: 'if it’s a different kind of day', all: 'all of them', foot: 'nothing you type here is sent or kept.', other: 'en español', desc: 'ten or so texts you can really send, for the day somebody tells you something and you don’t know what to say. a dog, a parent, a job, a birthday you forgot.' },
  es: { say: 'qué decir', title: 'y ahora qué le digo', lead: 'pasó algo y te quedaste con el teléfono en la mano. busca qué fue. hay unas diez cosas que puedes mandar esta noche, tal como están.', find: '¿qué pasó?', none: 'todavía no hay nada con eso. prueba con una palabra: perro, perdón, examen.',
    tip: 'toca una para copiarla. cámbiale lo que quieras.', mine: 'lo subrayado es para que pongas lo tuyo.', name: '[nombre]', copy: 'copiar', copied: 'copiado', send: 'enviar', unnamed: 'copiado. pon su nombre donde dice [nombre].', byhand: 'mantén presionado para copiar', not: 'mejor no', gifts: 'o mándale algo más', near: 'si el día es otro', all: 'todas', foot: 'nada de lo que escribas aquí se envía ni se guarda.', other: 'in english', desc: 'unos diez mensajes que de verdad puedes mandar cuando alguien te cuenta algo y no sabes qué decir. un perro, un papá, un trabajo, un cumpleaños que se te olvidó.' },
};
// By hand, then read by two others, and checked against the National Institute of Mental Health's five steps and the 988 Lifeline's own pages, December 2026.
// Danger comes first, the question is asked in plain words, and nobody has to decide whether it's bad enough.
const calls = { en: '<p class="calls"><a href="tel:988">call 988</a> <a href="sms:988">text 988</a> <a href="https://findahelpline.com" target="_blank" rel="noreferrer">outside the us</a></p>', es: '<p class="calls"><a href="tel:988">llama al 988 y marca 2</a> <a href="sms:988?&body=AYUDA">manda AYUDA al 988</a> <a href="https://findahelpline.com" target="_blank" rel="noreferrer">fuera de ee. uu.</a></p>' };
export const HELP = {
  low: {
    en: `<h2>if you’re scared for them</h2><p>if they’re in danger right now, or they’ve already hurt themselves, call the emergency number where they are. in the us that’s 911.</p><p>if you’re not sure, ask them straight: “are you thinking about suicide?” <a href="https://www.nimh.nih.gov/health/publications/5-action-steps-to-help-someone-having-thoughts-of-suicide" target="_blank" rel="noreferrer">asking doesn’t make it more likely.</a></p><p>if they say yes, or you still can’t tell, stay with them, in the room or on the phone, while you get help. in the us you can call 988 about somebody else, too. it’s free, day and night.</p>${calls.en}`,
    es: `<h2>si temes por su vida</h2><p>si está en peligro inmediato o ya se hizo daño, llama ahora al número de emergencias del lugar donde esté. en ee. uu. es el 911.</p><p>pregúntale directamente: «¿estás pensando en suicidarte?». <a href="https://www.nimh.nih.gov/health/publications/espanol/5-medidas" target="_blank" rel="noreferrer">hacer esa pregunta no aumenta el riesgo de que lo intente.</a></p><p>si te dice que sí o sigues con la duda, quédate a su lado, ahí mismo o por teléfono, mientras buscan ayuda. en ee. uu. puedes llamar al 988 también por otra persona. es gratis, de día y de noche.</p>${calls.es}`,
  },
  'not-okay': {
    en: `<h2>if you’re thinking about ending your life, or you don’t feel safe</h2><p>if you’re in danger right now, or you’ve already hurt yourself, call 911 in the us, or your own emergency number.</p><p>you can get help right now. in the us, call or text 988. it’s free, day and night.</p>${calls.en}<p>you can send this to somebody you trust:</p>@- i don’t feel safe tonight. can you come now, or stay on the phone with me while i get help?@`,
    es: `<h2>si estás pensando en quitarte la vida o no te sientes a salvo</h2><p>si corres peligro inmediato o ya te hiciste daño, llama ahora al 911 en ee. uu. o al número de emergencias de tu país.</p><p>puedes pedir ayuda ahora mismo. en ee. uu., llama al 988 y marca 2 o manda AYUDA al 988 por mensaje de texto. es gratis, de día y de noche.</p>${calls.es}<p>puedes mandarle esto a alguien de confianza:</p>@- esta noche no me siento a salvo. ¿puedes venir ahora o quedarte conmigo al teléfono mientras busco ayuda?@`,
  },
};
