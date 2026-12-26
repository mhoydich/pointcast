/* If somebody types that they, or somebody they love, may not be safe, /hi/ shows who to call and nothing else.
 * It runs on this device and what's typed is never sent. It reads whole words, so "not delivered" and "dye her hair" stay
 * what they are. It will still miss things, and now and then it will be wrong. pointcast.xyz/hi/ */
window.CARE = (() => {
  const own = '(?:my|him|her|them|your|his) ?sel(?:f|ves?)\\b', no = "(?:don t|dont|do not|doesn t|doesnt|does not|didn t|didnt|no longer|not|never|can t|cant|cannot)";
  const now = {
    en: [
      `kil(?:l|ling)? ${own}(?! (?:with|at|over) (?:work|overtime|the job|school|exams?))`,
      `(?:want|wants|wanna|wanted|going to|gonna|trying|tried|try|think|thinks|thinking|thoughts|feel like|feels like|urge|might|may|will|could|afraid|scared|worried|keeps?|kept|threatens?|threatened|threatening)\\b(?: \\w+){0,5} (?:hurt|hurting|harm|harming) ${own}`,
      '(?:hurt|hurting|harm|harming) my ?self$', 'self ?harm(?:s|ed|ing)?',
      '(?:suicid|sucid|suicde|suiside|suicied|suecid)\\w*(?! squad)', 'k[my]s(?! (?:marathon|race|run|away)\\b)',
      '(?:want|wants|wanted|wnat|wan|wont) (?:\\w+ )?(?:to|2) (?:die|dei|be dead)(?! (?:laughing|of laughter|of embarrassment|of cuteness|(?:my|her|his|their|your|our) (?:hair|nails|roots))\\b)', '(?:wanna|wana|wannna) ?(?:die|dei|be dead)(?! (?:laughing|of laughter|of embarrassment)\\b)', 'want(?:s)? to dye$',
      'wish (?:i|he|she|they) (?:was|were|is|am) dead', 'rather be dead', 'better off dead', 'think(?:s|ing)? (?:about|of) (?:dying|death|ending (?:it|my|her|his|their))(?! (?:valley|metal|cab|star|note|easter)\\b)', 'feel(?:s|ing)? like dying',
      `${no} (?:\\w+ )?(?:want|wants|wanna|wana|like|feel like)(?: \\w+)? ?(?:to |2 )?(?:live|living|be alive|being alive|be here|being here|exist|existing|wake up|waking up)(?! (?:in|at|on|near|next|under|above|so|that|by|together|early|before|for|with|to)\\b)`,
      `${no} (?:want|wants|wanna|wana) (?:to )?go on(?! (?:a|an|the|this|that|my|her|his|our|vacation|holidays?|trips?|dates?|another)\\b)`,
      '(?:end|ending|take|taking) (?:my|his|her|their|your) (?:own )?li(?:fe|ves)(?! (?:back|savings|story|to|jackets?|vests?|insurance|partner)\\b)', 'end(?:ing)? it all',
      'no (?:reason|point|will) (?:to|in) (?:live|living|go on|going on|be alive|being alive|be here|being here)', 'nothing (?:left )?to live for', '(?:better off|happier|better) without me',
      'wish (?:i|he|she|they) (?:wasn t|weren t|wasnt|werent|was not|were not|was never|were never|had never been|d never been|hadn t been|never was) (?:alive|here|born)',
      '(?:never|not) wake up(?! (?:in|at|on|early|before|for|to)\\b)', 'sleep forever(?! young)', '(?:want|wants|wanna) (?:to )?disappear(?! (?:to|into|for|on)\\b)',
      '(?:tired|sick) of (?:living|life|being alive|existing)(?! (?:in|with|at|on|out|together)\\b)', 'done with (?:life|living)(?! (?:in|with|at|on)\\b)',
      '(?:can t|cant|cannot) (?:go on|keep going|take (?:it|this|life)|do (?:it|this|life)) any ?(?:more|longer)', '(?:can t|cant|cannot) go on$'],
    es: [
      '(?:quiero|quiere|quisiera|ganas de|pienso en|piensa en) (?:morir\\w*|matarme|matarse|suicid\\w*|desaparecer|quitarme la vida|quitarse la vida)(?! de risa)',
      '(?:no|ya no|sin) (?:quiero|quiere|ganas de) (?:seguir )?(?:viv\\w*|exist\\w*)(?! (?:en|con|aqui|sol[ao])\\b)', 'suicid(?:io|arme|arse|ar)', '(?:matarme|matarse|quitarme la vida|quitarse la vida)', '(?:hacerme|hacerse) dano$', '(?:quiero|quiere|ganas de) (?:hacerme|hacerse|lastimarme|lastimarse)(?: dano)?', '(?:acabar|terminar) con (?:mi|su) vida'],
    fr: ['(?:veux|veut|envie de|voudrais|voudrait) mourir(?! de rire)', '(?:me|se) suicid\\w+', '(?:me|se) tuer', '(?:me|se) faire du mal', '(?:plus|pas) (?:envie de )?vivre(?! (?:a|en|avec|dans|ici)\\b)', '(?:mettre|mettre) fin a (?:mes|ses) jours'],
    de: ['(?:will|mochte|moechte) (?:nur |nicht mehr |einfach )*(?:sterben|leben$)', 'nicht mehr leben', '(?:mich|sich) umbringen', 'selbstmord\\w*', 'suizid\\w*', '(?:mir|sich) (?:was |etwas )?antun', '(?:mich|sich) (?:selbst )?verletzen$'],
    nl: ['wil (?:gewoon |alleen maar )?dood', '(?:niet|geen zin) meer (?:willen )?leven', 'zelfmoord\\w*', '(?:me|mij|zich|mezelf|zichzelf) (?:iets )?aandoen', '(?:mezelf|zichzelf) pijn doen'],
    it: ['(?:voglio|vuole|vorrei|vorrebbe) morire(?! dal ridere)', '(?:uccidermi|uccidersi)', 'suicid(?:io|armi|arsi)', '(?:farmi|farsi) del male$', 'non (?:voglio|vuole) piu vivere(?! (?:a|in|con|qui)\\b)', '(?:togliermi|togliersi) la vita'],
    pt: ['(?:quero|quer|queria|vontade de) (?:so )?morrer(?! de rir)', '(?:me|se) matar$', 'suicid(?:io|ar|ar me)', '(?:me|se) machucar$', 'nao (?:quero|quer) (?:mais )?(?:viver|existir)(?! (?:em|com|aqui)\\b)', '(?:tirar|acabar com) (?:a )?(?:minha|sua|propria) (?:propria )?vida'],
    sv: ['vill (?:bara )?do$', 'vill inte leva(?! (?:i|med|pa)\\b)', 'sjalvmord\\w*', 'skada (?:mig|sig) sjalv', 'ta (?:mitt|sitt) liv'],
  };
  const after = [`killed ${own}`, 'took (?:his|her|their) (?:own )?li(?:fe|ves)', '(?:died|dead|death|lost|losing|loss|passed)\\b(?: \\w+){0,6} (?:suicide|overdose)', '(?:committed|by) suicide', 'se (?:suicido|mato|quito la vida)', 's est (?:suicidee?|tuee?|donne la mort)', 'hat sich (?:umgebracht|das leben genommen)'];
  const any = (list) => new RegExp(`(?:^| )(?:${list.join('|')})(?: |$)`), gone = any(after), here = Object.entries(now).map(([lang, list]) => [lang, any(list)]);
  const clean = (s) => String(s).toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[^\p{L}\d]+/gu, ' ').trim();
  return (text) => {
    const v = clean(text).replace(/\b(?:don t|dont|do not|doesn t|doesnt|never|not) want\w*(?: \w+)? to die\b/g, ' ').replace(/\d+ ?kms?\b/g, ' ').replace(/ +/g, ' ').trim();
    if (gone.test(v)) return { after: true };
    const found = here.find(([, is]) => is.test(v)); return found ? { lang: found[0] } : null;
  };
})();
