// GENERATED FILE: data.js is built by tools/build.py from worlds/*.json + src/data.template.js. Do not edit it by hand.
// ─────────────────────────────────────────────────────────────
// CouplesAI Portrait Generator — DATA FILE
// Edit this file to add worlds, update tensions, tweak wardrobe.
//
// Structure:
//   WORLDS               — 35 world objects (id, name, sub, color,
//                          tensions[20], locs[50+], poses[50+],
//                          looks[50+], affinities{})
//   ERAS                 — Era filter pills
//   CONNECTORS           — World-specific connector words
//   TEMPLATES            — 5 rewrite variant functions
//   MOOD_WORLDS_LIGHTING_AI — Worlds that auto-set lighting to AI
//   LIGHTING_OPTIONS     — Lighting dropdown values
//   SHOT_OPTIONS         — Shot type dropdown values
//   RATIOS               — Aspect ratio options
//   SUBJECTS             — Solo / Couple / Group options
//   SOLO_POSES           — Pose list when Solo is selected
//   GROUP_POSES          — Pose list when Group is selected
//   TENSION_TRANSLATIONS — Maps tension keys to cinematic phrases
//
// To add a world: append a new object to WORLDS following the
// same schema, add its tensions to TENSION_TRANSLATIONS, and
// add a connector pool to CONNECTORS.
// ─────────────────────────────────────────────────────────────

const WORLDS = __WORLDS__;

const ERAS=[
  {label:'1940s',tone:'1940s',hint:'high-waist trousers, utility tops'},
  {label:'1960s',tone:'1960s',hint:'slim-cut separates, polo necks'},
  {label:'1970s',tone:'1970s',hint:'wide-leg silhouettes, earth tones'},
  {label:'1980s',tone:'1980s',hint:'oversized shoulders, acid-wash denim'},
  {label:'1990s',tone:'1990s',hint:'baggy jeans, cropped tees'},
  {label:'Early 2000s',tone:'early 2000s',hint:'low-rise cuts, jersey fabric'},
  {label:'2010s',tone:'2010s',hint:'normcore basics, minimal layers'},
  {label:'Now',tone:'contemporary',hint:'oversized technical wear'}
];

const CONNECTORS=__CONNECTORS__;;

const TEMPLATES=[
  // Variant 1 — Cinematic Scale
  function(t){
    var ten=t.tension?translateTension(t.tension):null; if(ten===t.tension&&(t.pose||t.loc)) ten=null;
    var conn=t.connector||'amid';
    var sentence='';
    if(ten&&t.pose&&t.loc)
      sentence=ten+' \u2014 '+t.pose+' '+conn+' '+t.loc;
    else if(ten&&t.pose)
      sentence=ten+', '+t.pose;
    else if(ten&&t.loc)
      sentence=ten+' '+conn+' '+t.loc;
    else if(t.pose&&t.loc)
      sentence=t.pose+' '+conn+' '+t.loc;
    else sentence=ten||t.pose||t.loc||'';
    if(t.look) sentence+=', wearing '+t.look;
    if(t.lighting) sentence+=', bathed in '+t.lighting;
    if(t.era&&!t.hasPrefix) sentence+=', '+t.era+' aesthetic';
    return sentence+'.';
  },
  // Variant 2 — Human Scale: 50mm reportage, full body, body language reads
  function(t){
    var ten=t.tension?translateTension(t.tension):null; if(ten===t.tension&&(t.pose||t.loc)) ten=null;
    var conn=t.connector||'amid';
    var sentence='';
    if(t.pose&&t.loc) sentence=t.pose+', '+conn+' '+t.loc;
    else if(t.pose) sentence=t.pose;
    else if(t.loc) sentence=t.loc;
    if(ten) sentence=(sentence?sentence+' — ':'')+ten;
    if(t.look) sentence+=', wearing '+t.look;
    if(t.lighting&&!t.hasPrefix) sentence+=', '+t.lighting;
    if(t.era&&!t.hasPrefix) sentence+=', '+t.era+' aesthetic';
    return sentence+'.';
  },
  // Variant 3 — Intimacy
  function(t){
    var ten=t.tension?translateTension(t.tension):null; if(ten===t.tension&&(t.pose||t.loc)) ten=null;
    var conn=t.connector||'inside';
    var sentence='';
    if(t.pose&&t.loc)
      sentence=t.pose+', '+conn+' '+t.loc;
    else if(t.pose)
      sentence=t.pose;
    else if(t.loc)
      sentence=conn+' '+t.loc;
    if(ten) sentence+=' \u2014 '+ten;
    if(t.look) sentence+=', dressed in '+t.look;
    if(t.lighting) sentence+=', under '+t.lighting;
    if(t.era&&!t.hasPrefix) sentence+=', '+t.era+' palette';
    return sentence+'.';
  },
  // Variant 4 — Essential
  function(t){
    var ten=t.tension?translateTension(t.tension):null; if(ten===t.tension&&(t.pose||t.loc)) ten=null;
    var conn=t.connector||'against';
    var sentence='';
    if(t.pose&&t.loc)
      sentence=t.pose+' '+conn+' '+t.loc;
    else if(t.pose)
      sentence=t.pose;
    else if(t.loc)
      sentence=t.loc;
    if(ten) sentence=ten+'. '+sentence;
    if(t.lighting&&!t.hasPrefix) sentence+=', '+t.lighting;
    if(t.look) sentence+=', wearing '+t.look;
    return sentence+'.';
  },
  // Variant 5 — Location-Led
  function(t){
    var ten=t.tension?translateTension(t.tension):null; if(ten===t.tension&&(t.pose||t.loc)) ten=null;
    var sentence='';
    if(t.loc&&t.pose)
      sentence=t.loc+' — '+t.pose;
    else if(t.loc)
      sentence=t.loc;
    else if(t.pose)
      sentence=t.pose;
    if(ten) sentence+=', '+ten;
    if(t.look) sentence+=', wearing '+t.look;
    if(t.lighting&&!t.hasPrefix) sentence+=', '+t.lighting;
    if(t.era&&!t.hasPrefix) sentence+=', '+t.era+' era';
    return sentence+'.';
  },
  // Variant 6 — Wardrobe-Led
  function(t){
    var ten=t.tension?translateTension(t.tension):null; if(ten===t.tension&&(t.pose||t.loc)) ten=null;
    var conn=t.connector||'amid';
    var sentence='';
    if(t.look)
      sentence='Dressed in '+t.look;
    if(t.pose&&t.loc)
      sentence+=(t.look?', ':'')+t.pose+' '+conn+' '+t.loc;
    else if(t.pose)
      sentence+=(t.look?', ':'')+t.pose;
    else if(t.loc)
      sentence+=(t.look?', '+conn+' ':'')+t.loc;
    if(ten) sentence+='. '+ten;
    if(t.lighting&&!t.hasPrefix) sentence+=', '+t.lighting;
    if(t.era&&!t.hasPrefix) sentence+=', '+t.era+' aesthetic';
    return sentence+'.';
  }
];



function buildFixed(){
  const subj = SUBJECTS.find(s=>s.value===S.subject) || SUBJECTS[1];
  return 'Create a '+S.ratio+' '+subj.prefix+' \u2014';
}

const S = { world:null, tension:null, loc:null, pose:null, look:null, era:null, lighting:null, shot:null, ratio:'4:5', subject:'couple' };
const LOCKS = { world:false, tension:false, loc:false, pose:false, look:false };
const history = [];

function pick(a){ return a[Math.floor(Math.random()*a.length)]; }
function getWorld(){ return WORLDS.find(w=>w.id===S.world); }


// ── INIT ──────────────────────────────────────────────────────


// ── WORLD ─────────────────────────────────────────────────────
const MOOD_WORLDS_LIGHTING_AI=['dusk','spring','romance','gold','night','rain','cold'];



// ── DIALS ─────────────────────────────────────────────────────

function locFitItems(w,loc,pool){
  if(!w||!loc||loc==='__ai__'||!w.affinities) return [];
  const out=[];
  Object.keys(w.affinities).forEach(t=>{ const a=w.affinities[t]; if(a&&a.locs&&a.locs.includes(loc)) (a[pool]||[]).forEach(v=>{ if(!out.includes(v)) out.push(v); }); });
  return out;
}


// ── LOCK ──────────────────────────────────────────────────────

// ── REROLL ────────────────────────────────────────────────────

// ── ERA ───────────────────────────────────────────────────────


const LIGHTING_OPTIONS = [
  "golden hour backlight",
  "harsh overhead midday sun",
  "flat overcast diffused light",
  "blue hour last light before dark",
  "sunrise side rim light",
  "moonlight cold and directional",
  "fog-diffused ambient no source",
  "desert bleached high noon",
  "storm light bruised pre-rain",
  "dappled forest canopy light",
  "open shade soft directional",
  "tungsten window light warm interior",
  "candlelight close intimate warm",
  "fire glow flickering warm orange",
  "neon spill city night colour",
  "sodium street light orange night",
  "fluorescent flat institutional",
  "deep shadow minimal available light",
  "backlight silhouette blown out behind",
  "rain-diffused ambient wet reflections"
];

const LIGHTING_OUTDOOR = ["golden hour backlight", "harsh overhead midday sun", "flat overcast diffused light", "blue hour last light before dark", "sunrise side rim light", "moonlight cold and directional", "fog-diffused ambient no source", "desert bleached high noon", "storm light bruised pre-rain", "dappled forest canopy light", "open shade soft directional", "rain-diffused ambient wet reflections", "backlight silhouette blown out behind", "deep shadow minimal available light"];
const LIGHTING_INDOOR = ["tungsten window light warm interior", "candlelight close intimate warm", "fire glow flickering warm orange", "neon spill city night colour", "sodium street light orange night", "fluorescent flat institutional", "deep shadow minimal available light", "backlight silhouette blown out behind", "single window soft side light", "bare bulb overhead warm", "practical lamp warm pool", "strip light cool overhead"];
const LOC_TYPES = __LOC_TYPES__;

const SHOT_OPTIONS = [
  "extreme close-up faces","tight two-shot","medium two-shot",
  "cowboy shot waist up","full body shot","wide environmental",
  "over-shoulder","low angle heroic","high angle overhead",
  "Dutch angle tilt","silhouette backlit","foreground frame",
  "symmetrical centered","rule of thirds offset","deep focus wide"
];

// ── TENSION TRANSLATIONS ──────────────────────────────────────
// Maps each tension string to a natural-language cinematic phrase

const RATIOS = [
  {label:'9:16 \u2014 Portrait', value:'9:16'},
  {label:'16:9 \u2014 Landscape', value:'16:9'},
  {label:'1:1 \u2014 Square', value:'1:1'},
  {label:'4:5 \u2014 Instagram', value:'4:5'},
  {label:'3:4 \u2014 Classic', value:'3:4'},
  {label:'2:3 \u2014 Print', value:'2:3'},
  {label:'21:9 \u2014 Cinematic', value:'21:9'},
];

const SUBJECTS = [
  {label:'Solo \u2014 1 person', value:'solo', prefix:'solo portrait of the person in the provided image keeping their facial features exactly the same'},
  {label:'Couple \u2014 2 people', value:'couple', prefix:'portrait of the couple in the provided image keeping their facial features exactly the same'},
  {label:'Group \u2014 3 or more', value:'group', prefix:'group portrait of the people in the provided image keeping their facial features exactly the same'},
];

const SOLO_POSES = ["standing tall arms at sides", "looking off into distance", "leaning against wall one shoulder", "seated looking directly at camera", "crouched low looking up", "walking toward camera slow", "back to camera looking over shoulder", "sitting on ground arms wrapped knees", "one hand raised shielding eyes squint", "mid-stride walking candid", "arms crossed confident stance", "hand in hair windswept candid", "looking down contemplative", "standing in profile sharp", "reaching toward camera one hand", "seated side-on looking away", "running toward camera", "head down hands in pockets", "looking up arms wide open", "silhouette standing at edge", "leaning on railing both arms", "crouched examining something ground", "one foot up on surface casual lean", "spinning mid-turn arms out", "hands cupping face close", "seated on steps elbows on knees", "walking away slow half-turn", "jumping mid-air arms out", "standing still crowd moving around", "one hand on wall leaning in"];
const GROUP_POSES = ["group huddled close all looking camera", "laughing together one joke", "walking abreast toward camera", "back to back to back three-wide", "one in front arms wide others behind", "group arms around each other", "all looking in different directions", "one elevated others below", "group running toward camera", "seated circle all facing in", "layered depth one close one far", "group jump mid-air", "one speaking others listening", "hands in middle team stack", "group silhouette against light", "scattered through space candid", "all pointing same direction", "group celebration arms raised", "intimate cluster all close", "one leading others following", "group seated steps descending", "back row standing front row seated", "all mid-laugh candid", "group embrace wrap around", "fanning out from center", "group toast raised together", "walking away as group", "scattered park bench cluster", "group kneeling one standing center", "all looking up together"];

const TENSION_TRANSLATIONS = __TRANSLATIONS__;

// ── Subject adaptation: poses, wardrobe and wording for solo / couple / group ─────────────────
// World data is written for a couple ("both ...", "one ..., the other ...", "... each"). These rules
// reshape it at prompt time. Poses that need a partner are filtered out for Solo; romantic ones for Group.
var REL_SOLO_HARD=/each other|\bother\b|one another|kiss|embrac|\bhug(?:s|ged|ging)?\b|tangled|\bshar(?:e|es|ed|ing)\b|between (?:them|the two)|clink|two (?:straws|spoons|cups)|duet|in sync|synchron|in unison|mirrored (?:poses?|stance)|mirror image|symmetr|identical|\bpair\b|couple|partner|each looking|facing each|trading|taking turns|passing (?:dishes|food|plates|each)|handing|feeding|swapping|\bone on each\b|\bboth\b|opposite|back to back|face to face|forehead|, one\b|\band one\b|\bwith each\b/i;
var REL_GROUP=/kiss|forehead|tango|exchanging rings|\brings?\b|veil|signing the register|\bvows?\b|tangled|feeding|serenad|swoon|propos|honeymoon|\btwo\b|for two|cheek to cheek|nose to nose|spoons|straws|slow danc|face to face|romantic|lovers|bride|groom|\belop|lipsync|\bdip(?:ping|s)?\b/i;
var SINGULARS=[[/\bfaces\b/g,'face'],[/\bheads\b/g,'head'],[/\bcoats\b/g,'coat'],[/\bhats\b/g,'hat'],[/\bscarves\b/g,'scarf'],[/\bcapes\b/g,'cape'],[/\bskirts\b/g,'skirt'],[/\brobes\b/g,'robe'],[/\bmasks\b/g,'mask'],[/\bhelmets\b/g,'helmet'],[/\blaps\b/g,'lap'],[/\bbags\b/g,'bag'],[/\bveils\b/g,'veil'],[/\bfigures\b/g,'figure']];
var LOOK_SINGULARS=[[/\bjackets\b/g,'jacket'],[/\bcoats\b/g,'coat'],[/\bhats\b/g,'hat'],[/\bsuits\b/g,'suit'],[/\bwindbreakers\b/g,'windbreaker'],[/\bgowns\b/g,'gown'],[/\bdresses\b/g,'dress'],[/\bscarves\b/g,'scarf'],[/\bcapes\b/g,'cape'],[/\brobes\b/g,'robe'],[/\bskirts\b/g,'skirt'],[/\bshirts\b/g,'shirt'],[/\bsweaters\b/g,'sweater'],[/\bjumpers\b/g,'jumper'],[/\bvests\b/g,'vest'],[/\btunics\b/g,'tunic'],[/\bcloaks\b/g,'cloak'],[/\buniforms\b/g,'uniform'],[/\boutfits\b/g,'outfit'],[/\bcostumes\b/g,'costume'],[/\bblouses\b/g,'blouse'],[/\bcardigans\b/g,'cardigan'],[/\bparkas\b/g,'parka'],[/\bponchos\b/g,'poncho'],[/\bhelmets\b/g,'helmet'],[/\bhoodies\b/g,'hoodie'],[/\bkimonos\b/g,'kimono'],[/\btees\b/g,'tee'],[/\btops\b/g,'top'],[/\bheaddresses\b/g,'headdress'],[/\bbodysuits\b/g,'bodysuit'],[/\bjumpsuits\b/g,'jumpsuit'],[/\bleotards\b/g,'leotard'],[/\bgowns\b/g,'gown'],[/\bwigs\b/g,'wig'],[/\bblazers\b/g,'blazer'],[/\bwaistcoats\b/g,'waistcoat'],[/\bsashes\b/g,'sash'],[/\btracksuits\b/g,'tracksuit'],[/\bchokers\b/g,'choker'],[/\braincoats\b/g,'raincoat'],[/\bovercoats\b/g,'overcoat'],[/\bmasks\b/g,'mask'],[/\bdisguises\b/g,'disguise']];
var GENDER_SPLIT=/(?:suit|tuxedo|tailcoat|doublet|sherwani|dinner jacket|morning coat)\b.*\band\b.*(?:gown|dress|skirt|bodice|corset|lehenga|saree)|(?:gown|dress|skirt|bodice|corset|lehenga|saree)\b.*\band\b.*(?:suit|tuxedo|tailcoat|doublet|sherwani|dinner jacket|morning coat)/i;
var PARTNER_CLAUSE=/,\s*(?:hand in hand|arm in arm|side by side|shoulder to shoulder|\b(?:heads?|shoulders?) (?:together|touching)|holding hands|hands (?:joined|clasped|linked)|arms around each other|close together|together)(?=\s*(?:,|$))/gi;
var PARTNER_WORD=/\b(?:hand in hand|arm in arm|side by side|shoulder to shoulder|together)\b/gi;

function subjectKind(){var s=String(S.subject||'couple').toLowerCase();if(s==='solo'||s==='single'||s==='individual') return 'solo';if(s==='group'||s==='friends') return 'group';return 'couple';}
function _isGeneric(text){return (typeof SOLO_POSES!=='undefined'&&SOLO_POSES.indexOf(text)>-1)||(typeof GROUP_POSES!=='undefined'&&GROUP_POSES.indexOf(text)>-1);}
function _stripPartner(t){
  t=t.replace(PARTNER_CLAUSE,'').replace(PARTNER_WORD,'');
  return t.replace(/\s+,/g,',').replace(/,\s*,/g,',').replace(/\s{2,}/g,' ').replace(/[,\s]+$/,'').replace(/^[,\s]+/,'').trim();
}
function _soloPose(text){
  var t=String(text).trim().replace(/the other (side|end|shore|bank|way|direction|room)\b/gi,'the far $1').replace(/\bmatching\s+/gi,''), m;
  if(/^one\b/i.test(t)&&(m=t.match(/^one\s+(.+?),\s+(?:and\s+)?(?:the\s+)?other\b/i))) t=m[1];
  else if(/^both\b/i.test(t)) t=t.replace(/^both\s+/i,'');
  else if(/^one\b/i.test(t)&&(m=t.match(/^one\s+(.+?)\s+other\s+\w/i))&&!/\bthe other\b/i.test(m[1])) t=m[1];
  else if(/^one\b/i.test(t)) t=t.replace(/^one\s+/i,'');
  t=t.replace(/\bsharing\s+(?=(?:(?:a|an|one|the)\s+)?(?:slice|thermos|joke|drink|bottle|stick|flask|sweets?|bread|picnic|funnel|horn|mango|taco|dessert|beer|bag|bowl|grapes|plate|meal|trail|milkshake|toast|cake|pie|mead|candy))/gi,'enjoying ');
  t=t.replace(/\bwith clinking (?:(?:small|their|tall)\s+)?(glasses|mugs|cups|flutes|goblets)\b/gi,function(x,n){return 'with a '+n.replace(/s$/,'');});
  t=t.replace(/\bclinking (?:(?:small|their|tall)\s+)?(glasses|mugs|cups|flutes|goblets)\b/gi,function(x,n){return 'raising a '+n.replace(/s$/,'');});
  t=t.replace(/\b(a|one) shared\b/gi,'$1');
  t=_stripPartner(t);
  if(!t||t.split(/\s+/).length<2||REL_SOLO_HARD.test(t)) return null;
  for(var i=0;i<SINGULARS.length;i++) t=t.replace(SINGULARS[i][0],SINGULARS[i][1]);
  return t;
}
function _groupPose(text){
  var t=String(text).trim().replace(/the other (side|end|shore|bank|way|direction|room)\b/gi,'the far $1');
  if(REL_GROUP.test(t)) return null;
  t=t.replace(/^both\b/i,'everyone').replace(/\bboth\b/gi,'everyone');
  t=t.replace(/,\s+the other(?=\s)/g,', the others');
  t=t.replace(/\bthe other's\b/g,"a friend's").replace(/\bthe other\b(?!s)/g,'a friend');
  return t;
}
// the pose reworded for the subject, or null when it does not fit (needs a partner / is romantic)
function adaptPose(text,kind){
  if(!text||text==='__ai__'||!kind||kind==='couple') return text;
  if(_isGeneric(text)) return text;
  return kind==='solo'?_soloPose(text):_groupPose(text);
}
function poseFits(text,kind){return !kind||kind==='couple'||adaptPose(text,kind)!==null;}
function fallbackPose(kind,seed){
  var L=kind==='solo'?SOLO_POSES:GROUP_POSES, h=0, s=String(seed||'x');
  for(var i=0;i<s.length;i++) h=(h*31+s.charCodeAt(i))>>>0;
  return L[h%L.length];
}
function adaptPoseSafe(text,kind){var r=adaptPose(text,kind);return r===null?fallbackPose(kind,text):r;}
function adaptLook(text,kind){
  if(!text||text==='__ai__'||!kind||kind==='couple') return text;
  var t=String(text).replace(/\bmatching\s+/gi,'').replace(/\bcouples?[\s-]+(?=\w)/gi,'');
  if(kind==='solo'){
    if(GENDER_SPLIT.test(t)) t=t.replace(/\s+and\s+/,' or ');
    t=t.replace(/\s+each\b/,'');
    for(var i=0;i<LOOK_SINGULARS.length;i++) t=t.replace(LOOK_SINGULARS[i][0],LOOK_SINGULARS[i][1]);
  }
  return t;
}
function adaptLoc(text,kind){
  if(!text||text==='__ai__'||!kind||kind==='couple') return text;
  var t=String(text);
  if(kind==='solo') return t.replace(/table for two/gi,'table for one').replace(/\bone couple\b/gi,'one person').replace(/\bcouples\b/gi,'people').replace(/\bduet\b/gi,'solo');
  return t.replace(/table for two/gi,'long table for friends').replace(/\bone couple\b/gi,'one group').replace(/\bcouples\b/gi,'groups').replace(/\bduet\b/gi,'singalong');
}
// directives, prefixes and suffixes: "the figures" -> "the figure", "double portrait" -> "portrait", etc.
function adaptWords(text,kind){
  if(!text||!kind||kind==='couple') return text;
  var t=String(text);
  if(kind==='group') return t.replace(/double portrait/gi,'group portrait');
  return t.replace(/double portrait/gi,'portrait')
    .replace(/subjects are the witnesses/gi,'subject is the witness').replace(/subjects are the heroes/gi,'subject is the hero')
    
    .replace(/\bsubjects are\b/gi,'subject is').replace(/\bsubjects do not\b/gi,'subject does not').replace(/\bsubjects exist\b/gi,'subject exists').replace(/\bsubjects\b/gi,'subject')
    .replace(/\bthe figures\b/gi,'the figure').replace(/\bthe sitters\b/gi,'the sitter')
    .replace(/\bfaces fill\b/gi,'face fills').replace(/\bfaces\b/gi,'face').replace(/\bfull bodies\b/gi,'full body').replace(/\bbodies as canvas\b/gi,'body as canvas');
}
function adaptWorldText(w,kind){
  if(!w||!kind||kind==='couple') return w;
  var c=Object.assign({},w);
  if(w.promptPrefix) c.promptPrefix=adaptWords(w.promptPrefix,kind);
  if(w.promptSuffix) c.promptSuffix=adaptWords(w.promptSuffix,kind);
  if(w.variantDirectives) c.variantDirectives=w.variantDirectives.map(function(d){return adaptWords(d,kind);});
  return c;
}
// a pose from `src` (original strings) that fits the current subject: matched set, then the world, then the generic lists
function pickPose(src,world){
  var kind=subjectKind();
  if(kind==='couple') return pick(src);
  var ok=src.filter(function(p){return poseFits(p,kind);});
  if(ok.length) return pick(ok);
  if(world){var wp=world.poses.filter(function(p){return poseFits(p,kind);}); if(wp.length) return pick(wp);}
  return pick(kind==='solo'?SOLO_POSES:GROUP_POSES);
}
// run a prompt builder with pose, wardrobe, location and world wording adapted to the subject (nested calls pass straight through)
var _inSubj=false;
function withSubject(fn,args,self){
  var kind=subjectKind();
  if(kind==='couple'||_inSubj) return fn.apply(self,args);
  var sp=S.pose,sl=S.look,sc=S.loc,w=(typeof getWorld==='function')?getWorld():null,wi=w?WORLDS.indexOf(w):-1,vd=null,tk=null,tv=null;
  _inSubj=true; S.pose=adaptPoseSafe(S.pose,kind); S.look=adaptLook(S.look,kind); S.loc=adaptLoc(S.loc,kind);
  if(wi>-1) WORLDS[wi]=adaptWorldText(w,kind);
  if(typeof VARIANT_DIRECTIVES!=='undefined'){vd=VARIANT_DIRECTIVES.slice(); for(var i=0;i<VARIANT_DIRECTIVES.length;i++) VARIANT_DIRECTIVES[i]=adaptWords(vd[i],kind);}
  if(typeof TENSION_TRANSLATIONS!=='undefined'&&S.tension&&TENSION_TRANSLATIONS[S.tension]&&/two people|couple|you and|she held you/i.test(TENSION_TRANSLATIONS[S.tension])){tk=S.tension;tv=TENSION_TRANSLATIONS[tk];delete TENSION_TRANSLATIONS[tk];}
  try{return fn.apply(self,args);}
  finally{_inSubj=false; S.pose=sp; S.look=sl; S.loc=sc; if(wi>-1) WORLDS[wi]=w; if(vd) for(var j=0;j<vd.length;j++) VARIANT_DIRECTIVES[j]=vd[j]; if(tk) TENSION_TRANSLATIONS[tk]=tv;}
}

// a populateDial that is subject-aware: poses are listed by populatePoseForSubject; wardrobe and location labels are reworded
var WORLD_GROUPS=__WORLD_GROUPS__;

// ── Prompt composition, shared by both pages ─────────────────────────────────────────
var VARIANT_LABELS=[
  'Variant 1 — Cinematic Scale',
  'Variant 2 — Human Scale',
  'Variant 3 — Intimacy',
  'Variant 4 — Essential',
  'Variant 5 — Location-Led',
  'Variant 6 — Wardrobe-Led'
];
const VARIANT_DIRECTIVES=[
  'Wide angle, environmental scale — subjects small within the frame, scene tells the story: ',
  '50mm equivalent, full body or three-quarter frame — body language and gesture carry the emotional weight: ',
  '85mm equivalent, wide open aperture, shallow depth of field, faces fill the frame: ',
  'Single light source, graphic simplicity, compressed — one powerful image: ',
  'Architecture and environment lead — subjects secondary to the space around them: ',
  'Fashion editorial treatment — garments are the protagonist, bodies as canvas: '
];
function pickConn(w){
  if(!w) return 'amid';
  const pool = CONNECTORS[w.id] || ['amid','against','beside'];
  // Deterministic per tension+world combo so it doesn't change on re-render
  if(S.tension){
    const seed = S.tension.length + w.id.length;
    return pool[seed % pool.length];
  }
  return pool[0];
}
function translateTension(t){
  return TENSION_TRANSLATIONS[t] || t;
}
function getLightingForLoc(locVal){
  if(!locVal||locVal==='__ai__') return LIGHTING_OPTIONS;
  var t=(typeof LOC_TYPES!=='undefined')&&LOC_TYPES[locVal]||'both';
  var OUT=typeof LIGHTING_OUTDOOR!=='undefined'?LIGHTING_OUTDOOR:LIGHTING_OPTIONS;
  var IND=typeof LIGHTING_INDOOR!=='undefined'?LIGHTING_INDOOR:LIGHTING_OPTIONS;
  if(t==='indoor') return IND;
  if(t==='outdoor') return OUT;
  var merged=[],seen={};
  OUT.concat(IND).forEach(function(v){if(!seen[v]){seen[v]=1;merged.push(v);}});
  return merged;
}
function buildPromptString(){ return withSubject(_composePrompt,arguments,this); }
function _composePrompt(){
  if(!S.world) return null;
  var w=getWorld();
  var conn=pickConn(w);
  var ten=S.tension?translateTension(S.tension):null; if(ten===S.tension&&(S.pose||S.loc)) ten=null;

  var sentence='';

  // Core: tension — pose [connector] location
  if(ten&&S.pose&&S.pose!=='__ai__'&&S.loc&&S.loc!=='__ai__')
    sentence=ten+' — '+S.pose+' '+conn+' '+S.loc;
  else if(ten&&S.pose&&S.pose!=='__ai__')
    sentence=ten+', '+S.pose;
  else if(ten&&S.loc&&S.loc!=='__ai__')
    sentence=ten+' '+conn+' '+S.loc;
  else if(S.pose&&S.pose!=='__ai__'&&S.loc&&S.loc!=='__ai__')
    sentence=S.pose+' '+conn+' '+S.loc;
  else if(ten) sentence=ten;
  else if(S.pose&&S.pose!=='__ai__') sentence=S.pose;
  else if(S.loc&&S.loc!=='__ai__') sentence=S.loc;

  // AI placeholders
  if(S.pose==='__ai__') sentence+=(sentence?', ':'')+'[AI: pose]';
  if(S.loc==='__ai__') sentence+=(sentence?' amid ':'')+'[AI: location]';

  // Look as wearing clause
  if(S.look&&S.look!=='__ai__') sentence+=', wearing '+S.look;
  else if(S.look==='__ai__') sentence+=', [AI: wardrobe]';

  // Lighting suppressed for prefix worlds
  if(!(w&&w.promptPrefix)){
    if(S.lighting&&S.lighting!=='__ai__') sentence+=', bathed in '+S.lighting;
    else if(S.lighting==='__ai__') sentence+=', [AI: lighting]';
  }

  // Era suppressed for prefix worlds (they define their own era)
  if(S.era&&!(w&&w.promptPrefix)){var e=ERAS.find(function(x){return x.label===S.era;});if(e)sentence+=', '+e.tone+' aesthetic';}

  // Shot type appended at END as composition directive (not before the scene)
  if(S.shot&&S.shot!=='__ai__') sentence+='. Shot as: '+S.shot;

  if(!sentence) return null;

  // World-specific prompt prefix (always starts with ratio+subject, then world style)
  var opening=(w&&w.promptPrefix)?buildFixed()+' '+w.promptPrefix:buildFixed()+' ';

  // World-specific mood suffix (overrides standard mood note)
  var moodNote='';
  if(w&&w.promptSuffix){
    var tensionNote=(S.tension&&!w.tensionIsStyle)?' The emotional tension — '+S.tension+' — is atmosphere only. Do not illustrate it literally. ':' ';
    moodNote=tensionNote+w.promptSuffix;
  } else if(ten){
    moodNote=' The emotional tension — '+S.tension+' — is atmosphere only. Do not illustrate it literally.';
  }

  return opening+sentence+'.'+moodNote;
}
function composeVariants(opts){ return withSubject(_composeVariants,[opts||{}],this); }
// opts.rotate: cycle through the world's connectors (Full page); otherwise one connector for all six (quick page)
// opts.era: honour the selected era (Full page)
function _composeVariants(opts){
  var w=getWorld(), clean=function(v){return v&&v!=='__ai__'?v:null;};
  var eraD=(opts.era&&S.era)?ERAS.find(function(e){return e.label===S.era;}):null;
  var baseT={tension:S.tension||null,loc:clean(S.loc),pose:clean(S.pose),look:clean(S.look),lighting:clean(S.lighting),shot:clean(S.shot),era:eraD?eraD.tone:null,worldSub:w?w.sub.toLowerCase():'',hasPrefix:!!(w&&w.promptPrefix)};
  if(eraD&&!baseT.look&&eraD.hint) baseT.look=eraD.hint;
  var pool=opts.rotate?(CONNECTORS[S.world]||['defined by']):null, conns=pool?(pool.length>=5?pool:pool.concat(pool,pool)):null, single=conns?null:pickConn(w);
  var out=[];
  for(var i=0;i<TEMPLATES.length;i++){
    var t=Object.assign({},baseT,{connector:conns?conns[i%conns.length]:single});
    var inner=TEMPLATES[i](t).replace(/^,\s*/,'').replace(/,\s*,/g,',').replace(/,\s*\./g,'.').replace(/\.$/,'');
    var vDir=(w&&w.variantDirectives&&w.variantDirectives[i])?w.variantDirectives[i]:((w&&w.promptPrefix)?'':VARIANT_DIRECTIVES[i]);
    var vOpening=(w&&w.promptPrefix)?buildFixed()+' '+w.promptPrefix:buildFixed()+' ';
    var vMood='';
    if(w&&w.promptSuffix){ vMood=((S.tension&&!w.tensionIsStyle)?' The emotional tension — '+S.tension+' — is atmosphere only. Do not illustrate it literally. ':' ')+w.promptSuffix; }
    else if(S.tension){ vMood=' The emotional tension — '+S.tension+' — is atmosphere only. Do not illustrate it literally.'; }
    out.push({full:vOpening+(vDir?vDir+inner:inner)+'.'+vMood,wc:inner.split(/\s+/).filter(Boolean).length,label:VARIANT_LABELS[i]});
  }
  return out;
}
