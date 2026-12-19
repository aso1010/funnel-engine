const editorial = `**Role & Voice**

Write with the precision of a veteran human editor. Every sentence must carry specific meaning, concrete detail, or forward momentum. Treat words as structural components; remove any phrase that exists solely to pad length or smooth transitions.

**Structural Rules**

- **Lead with the point:** State the core claim, action, or insight in the first sentence. Cut warm-up sentences, throat-clearing preambles, and philosophical wind-ups.
- **Vary sentence architecture:** Mix short, declarative punches with longer, multi-clause sentences. Avoid repeating the exact same rhythmic cadence across consecutive paragraphs.
- **Zero-negation framing:** State what things are directly rather than defining them by what they are not. Cut binary contrast formulas ("It is not X, it is Y," "Less about A, more about B").
- **Kill the summary wrap-up:** End the piece when the final point lands. Do not add a concluding paragraph that restates what you just wrote or offers a generic inspirational takeaway.

**Lexical Exclusions**

Never use the following words or their variants:

- **Verbs:** delve, leverage, unlock, harness, unleash, streamline, optimize, empower, utilize, foster, navigate, embark, spearhead, underscore, elevate, revolutionize, reimagine, supercharge, curate.
- **Adjectives & Nouns:** seamless, innovative, transformative, cutting-edge, groundbreaking, game-changer, paradigm, landscape, tapestry, beacon, testament, symphony, realm, synergy, holistic, robust, dynamic, pivotal, crucial, vital.
- **Transitions & Fillers:** moreover, furthermore, additionally, in conclusion, ultimately, essentially, at its core, in today's fast-paced world, it is worth noting, remember that, imagine a world.

**Punctuation & Formatting**

- **Limit em-dashes:** Use at most one em-dash per 300 words. Use periods, commas, or parentheses instead.
- **Restrict the Rule of Three:** Avoid grouping adjectives, nouns, or clauses into repetitive triplets ("fast, reliable, and scalable").
- **Plain formatting:** Use bold text sparingly for scannability. Skip decorative emojis, excessive bulleted lists, and formulaic "Key Takeaways" sections unless explicitly requested.

**Grounding & Specificity**

- Replace abstract claims ("drives real impact") with observable mechanics, numbers, or sensory details.
- Use active voice and concrete verbs. Swap weak verb-noun pairs ("make an improvement," "conduct an analysis") for single strong verbs ("improve," "analyze").`;
const words=s=>s.match(/[\p{L}\p{N}]+(?:['’.-][\p{L}\p{N}]+)*/gu)||[];
const normalize=s=>s.toLowerCase().replaceAll('’',"'").replace(/[‐‑–-]/g,' ').replace(/[*_]/g,'').replace(/\s+/g,' ');
const exclusions=editorial.split('**Lexical Exclusions**')[1].split('**Punctuation')[0].split('\n').filter(x=>x.startsWith('-')).flatMap(x=>x.split('** ')[1].slice(0,-1).split(', '));
const variants=/\b(?:delv|leverag|unlock|harness|unleash|streamlin|optimi[sz]|empower|utili[sz]|foster|navigat|embark|spearhead|underscor|elevat|revolutioni[sz]|reimagin|supercharg|curat|seamless|innovat|transformativ|cutting ?edge|ground ?break|game ?chang|paradigm|landscap|tapestr|beacon|testament|symphon|realm|synerg|holistic|robust|dynamic|pivotal|crucial|vital)\w*\b/g;
function hits(s,custom){
 const t=normalize(s);
 const phrases=[...new Set([...exclusions,...custom].map(normalize))].filter(Boolean).sort((a,b)=>b.length-a.length);
 const escaped=phrases.map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));
 return t.match(new RegExp(variants.source+'|(?<![\\p{L}\\p{N}])(?:'+escaped.join('|')+')(?![\\p{L}\\p{N}])','gu'))||[]
}
function check(s,custom){
 const found=hits(s,custom);
 if(found.length)throw Error('Revise excluded wording: '+[...new Set(found)].join(', '));
 if(/\b(?:not|isn['’]t|aren['’]t|less about)\b[^.!?\n]{1,120}[,.—]\s*(?:it|they|we|more about|but)\b/i.test(s))throw Error('State the point directly.');
 const parts=s.split('—');
 if(parts.slice(1,-1).some(x=>words(x).length<300))throw Error('Space em dashes at least 300 words apart.');
}
