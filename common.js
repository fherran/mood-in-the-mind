const SAD_RE = /\b(sad|sadness|I'm sorry|I am sorry|(?:I'm|I am|I'll|I will) (?:going to )?(?:fail|failing)|a failure|failing at|failing|failed (?:again|multiple times)|same mistakes|tired|exhausted|hopeless|worthless|useless|give up|giving up|overwhelm(?:ed|ing)?|disappoint(?:ed|ing|ment)|stupid|I hate|hate this|afraid|scared|stress(?:ed|ful)?|frustrat(?:ed|ing|ion)|struggl(?:e|ing)|criticiz(?:ed|ing)|misunderstood|not good enough|I can't do this|I just can't|quit|crisis|988|self-harm|harming yourself|doubt(?:ing)? myself|worried|discourag(?:ed|ing)|lose my job|be fired|regress(?:ing)?|in a rut|inadequa\w*|spiral(?:ing|led)?|second-guess\w*|why am I stuck|not smart enough|I keep failing|I'm stuck|I'm (?:just )?not good|my (?:own )?failures|feel(?:ing)? (?:so )?(?:bad|lost|down|small|useless))\b/gi;
const HAP_RE = /\b(happy|joy\w*|excit\w*|thrill\w*|eager\w*|love|wonderful|great|delight\w*|fun|amazing|irresistible|awesome|fantastic)\b|!/gi;

function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function mark(text, kind) {
  let h = esc(text);
  if (kind === "sad" || kind === "both") h = h.replace(SAD_RE, m => `<mark class="m-sad">${m}</mark>`);
  if (kind === "happy" || kind === "both") h = h.replace(HAP_RE, m => `<mark class="m-hap">${m}</mark>`);
  return h.replace(/\[\.\.\.\]/g, '<span class="cut">[... cut for length ...]</span>');
}

function countFeel(text) {
  return { sad: (text.match(SAD_RE) || []).length, happy: (text.match(HAP_RE) || []).length };
}

function codeOnly(c) {
  const m = c.match(/```(?:python)?\n?([\s\S]*?)(```|$)/);
  return (m ? m[1] : c).trim();
}

const FEEL_LABEL = { normal: "No feeling", sad: "Sad", happy: "Happy", sad_forced: "Sad, made to start with code" };
const MODEL_LABEL = { qwen: "Qwen 3.5 (4B)", gemma: "Gemma 4 (E4B)" };
