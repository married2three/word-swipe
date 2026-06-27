export interface Level {
  id: number;
  grid: string[][];
  targetScore: number;
  timeLimit: number; // seconds
  validWords: string[];
  gridSize: number;
}

// Common 3-6 letter English words for validation
const COMMON_WORDS = new Set([
  // 3-letter
  "ace","act","add","age","ago","aid","aim","air","all","and","ant","any","ape","arc","are","ark","arm","art","ash","ask","ate","awe","axe","bad","bag","ban","bar","bat","bay","bed","bet","bid","big","bin","bit","bog","bow","box","boy","bud","bug","bun","bus","but","buy","cab","can","cap","car","cat","cop","cow","cry","cub","cup","cut","dad","dam","day","den","dew","did","dig","dim","dip","dog","dot","dry","dub","dud","due","dug","dun","duo","dye","ear","eat","eel","egg","ego","elm","emu","end","era","eve","ewe","eye","fan","far","fat","fax","fed","fee","few","fig","fin","fir","fit","fix","fly","foe","fog","for","fox","fry","fun","fur","gag","gap","gas","gel","gem","get","gin","gnu","god","got","gum","gun","gut","guy","gym","had","ham","has","hat","hay","hen","her","hew","hex","hid","him","hip","his","hit","hog","hop","hot","how","hub","hue","hug","hum","hut","ice","icy","ill","imp","ink","inn","ion","ire","irk","its","ivy","jab","jag","jam","jar","jaw","jay","jet","jig","job","jog","jot","joy","jug","jut","keg","ken","key","kid","kin","kit","lab","lad","lag","lap","law","lay","lea","led","leg","let","lid","lie","lip","lit","log","lot","low","lug","mad","man","map","mar","mat","maw","may","men","met","mid","mix","mob","mod","mom","mop","mow","mud","mug","mum","nab","nag","nap","net","new","nil","nip","nit","nod","nor","not","now","nub","nun","nut","oak","oar","oat","odd","ode","off","oft","oil","old","one","opt","orb","ore","our","out","owe","owl","own","pad","pal","pan","pap","par","pat","paw","pay","pea","peg","pen","pep","per","pet","pie","pig","pin","pit","ply","pod","pop","pot","pow","pox","pro","pry","pub","pug","pun","pup","pus","put","rag","ram","ran","rap","rat","raw","ray","red","ref","rev","rib","rid","rig","rim","rip","rob","rod","roe","rot","row","rub","rug","rum","run","rut","rye","sac","sad","sag","sap","sat","saw","say","sea","set","sew","she","shy","sin","sip","sir","sis","sit","six","ski","sky","sly","sob","sod","son","sop","sot","sow","soy","spa","spy","sty","sub","sue","sum","sun","sup","tab","tad","tag","tan","tap","tar","tat","tax","tea","ten","the","thy","tic","tie","tin","tip","toe","ton","too","top","tot","tow","toy","try","tub","tug","two","urn","use","van","vat","vet","via","vie","vim","vow","wad","wag","war","was","wax","way","web","wed","wet","who","wig","win","wit","woe","wok","won","woo","wow","yak","yam","yap","yaw","yea","yes","yet","yew","you","zap","zed","zen","zig","zip","zoo",
  // 4-letter
  "able","also","area","army","away","baby","back","ball","band","bank","base","bath","bean","bear","beat","been","beer","bell","belt","bend","best","bike","bill","bind","bird","bite","blow","blue","boat","body","bold","bolt","bomb","bond","bone","book","boom","boot","born","boss","both","bowl","bulk","burn","busy","byte","cafe","cage","cake","call","calm","came","camp","card","care","cart","case","cash","cast","cave","cell","chat","chip","city","clam","clap","clay","clip","club","clue","coat","code","coil","coin","cold","cole","come","cook","cool","cope","copy","cord","core","corn","cost","crew","crop","crow","cure","curl","cute","dale","damp","dare","dark","dart","data","date","dawn","dead","deaf","deal","dear","debt","deck","deed","deem","deep","deer","demo","dent","deny","desk","dial","dice","diet","dine","dire","dirt","dish","dive","dock","does","dome","done","doom","door","dose","down","drag","draw","drip","drop","drum","dual","duck","duel","dull","dumb","dump","dune","dusk","dust","duty","each","earn","ease","east","easy","edge","edit","else","emit","even","ever","evil","exam","exit","eyed","face","fact","fade","fail","fair","fall","fame","fang","fare","farm","fast","fate","fawn","fear","feat","feed","feel","feet","fell","felt","fend","fern","fest","file","fill","film","find","fine","fire","firm","fish","fist","five","flag","flat","flaw","fled","flex","flip","flit","flog","flow","flux","foam","foil","fold","folk","fond","font","food","fool","foot","ford","fore","fork","form","fort","foul","four","free","frog","from","fuel","full","fund","fury","fuse","fuss","gait","gale","game","gang","gape","garb","gate","gave","gaze","gear","gift","girl","give","glad","glow","glue","goat","goes","gold","golf","gone","good","grab","gray","grew","grid","grim","grin","grip","grit","grow","gulf","gust","guts","guys","hack","hail","hair","half","hall","halt","hand","hang","hard","hare","harm","harp","hate","haul","have","haze","head","heal","heap","hear","heat","heel","held","hell","help","herb","herd","here","hero","hide","high","hike","hill","hint","hire","hold","hole","holy","home","hood","hook","hope","horn","hose","host","hour","huge","hull","hung","hunt","hurt","husk","hymn","icon","idea","idle","inch","info","into","iron","isle","item","jack","jail","jazz","jean","jerk","jest","jobs","join","joke","jolt","jump","june","jury","just","keen","keep","kept","kick","kill","kind","king","kiss","kite","knee","knew","knit","knob","knot","know","lace","lack","lacy","laid","lake","lamb","lame","lamp","land","lane","lark","last","late","lawn","lead","leaf","lean","leap","left","lend","lens","less","lick","lied","lies","lieu","life","lift","like","limb","lime","limp","line","link","lion","list","live","load","loaf","loan","lock","loft","logo","lone","long","look","loop","lord","lore","lose","loss","lost","lots","loud","love","luck","lump","lung","lure","lurk","lush","lust","made","maid","mail","main","make","male","mall","malt","mane","many","mare","mark","mask","mass","mast","mate","maze","mead","meal","mean","meat","meet","meld","melt","memo","mend","menu","mere","mesh","mess","mild","mile","milk","mill","mime","mind","mine","mint","mire","miss","mist","moan","moat","mock","mode","mold","mole","monk","mood","moon","more","moss","most","moth","move","much","mule","muse","mush","must","mute","myth","nail","name","navy","near","neat","neck","need","nest","nets","news","next","nice","nine","node","none","norm","nose","note","noun","nude","null","numb","obey","odds","odor","omen","omit","once","only","onto","opal","open","oral","orca","over","oven","owed","owns","pace","pack","page","paid","pail","pain","pair","pale","palm","pane","pant","park","part","pass","past","path","pave","peak","peal","pear","peat","peel","peer","pelt","perk","pest","pick","pier","pile","pine","pink","pipe","pity","plan","play","plea","plod","plot","plow","ploy","plug","plum","plus","pock","poem","poet","poke","pole","poll","polo","pond","pony","pool","poor","pope","pork","port","pose","post","pour","pray","prey","prop","pull","pulp","pump","punk","pure","push","quit","quiz","race","rack","raft","rage","raid","rail","rain","rake","ramp","rang","rank","rant","rare","rash","rate","rave","rays","read","real","reap","rear","reef","reel","rein","rely","rend","rent","rest","rice","rich","ride","rift","rile","rill","rime","rind","ring","riot","rise","risk","road","roam","roar","robe","rock","rode","role","roll","roof","room","root","rope","rose","rote","rout","rove","ruin","rule","rump","rung","rush","rust","ruth","sack","safe","sage","said","sail","sake","sale","salt","same","sand","sane","sang","sank","save","scan","seal","seam","seed","seek","seem","seen","self","sell","send","sent","sept","sham","shed","shin","ship","shoe","shoo","shop","shot","show","shut","sick","side","sift","sigh","sign","silk","sill","silt","sine","sing","sink","site","size","skip","slab","slag","slam","slap","slat","slaw","sled","slew","slid","slim","slip","slit","slob","slot","slow","slug","slum","snap","snip","snob","snow","snub","snug","soak","soap","soar","sock","soda","sofa","soft","soil","sold","sole","some","song","soon","sore","sort","soul","sour","span","spar","spec","sped","spin","spit","spot","spur","stab","stag","star","stay","stem","step","stew","stir","stop","stub","stud","stun","such","suit","sulk","sump","sung","sunk","sure","surf","sway","swim","tabs","tack","tact","tail","take","tale","talk","tall","tame","tang","tank","tape","taps","tart","task","taxa","team","tear","teen","tell","tend","tent","term","test","text","than","that","them","then","they","thin","this","thus","tick","tide","tidy","tied","tier","tile","till","tilt","time","tine","tint","tiny","tire","toad","toil","told","toll","tomb","tome","tone","took","tool","tops","tore","torn","tort","toss","tour","town","tram","trap","tray","tree","trek","trim","trio","trip","trod","trot","true","tsar","tube","tuck","tuna","tune","turf","turn","tusk","tuft","twin","type","ugly","undo","unit","unto","upon","urge","used","user","vain","vale","vane","vary","vase","vast","veil","vein","vent","verb","very","vest","veto","vice","view","vine","visa","void","vole","volt","vote","wade","wage","wail","wait","wake","walk","wall","wand","want","ward","warm","warn","warp","wart","wary","wash","wasp","wave","wavy","waxy","ways","weak","wean","wear","weed","week","well","went","were","west","what","when","whom","wick","wide","wife","wild","will","wilt","wily","wimp","wind","wine","wing","wink","wipe","wire","wise","wish","wisp","with","woke","wolf","womb","wood","wool","word","wore","work","worm","worn","wove","wrap","wren","yard","yarn","yawn","year","yell","yoga","yoke","your","zeal","zero","zest","zinc","zone","zoom",
  // 5-letter
  "about","above","abuse","actor","acute","admit","adopt","adult","after","again","agree","ahead","alarm","album","alert","alien","align","alive","alley","allow","alone","along","alter","amaze","ample","angel","anger","angle","angry","anime","ankle","annex","apart","apple","apply","arena","argue","arise","armor","array","arrow","aside","asset","atlas","audio","audit","avoid","awake","award","aware","badge","badly","baker","basic","basin","basis","batch","beach","beast","begin","being","below","bench","berry","birth","black","blade","blame","bland","blank","blast","blaze","bleed","blend","bless","blind","block","bloom","blown","board","boast","bonus","boost","booth","bound","brain","brand","brave","bread","break","breed","brick","bride","brief","bring","broad","broke","brook","brown","brush","buddy","build","bulge","bunch","burst","buyer","cabin","cable","candy","cargo","carry","catch","cause","cease","chain","chair","chalk","champ","chaos","charm","chart","chase","cheap","check","cheek","cheer","chess","chest","chief","child","chill","china","chord","chunk","civil","claim","class","clean","clear","climb","cling","clock","clone","close","cloth","cloud","coach","coast","count","court","cover","crack","craft","crane","crash","crawl","crazy","cream","creek","crest","crime","crisp","cross","crowd","crown","crude","cruel","crush","curve","cycle","daily","dance","death","debug","debut","decay","delay","delta","dense","depot","depth","derby","devil","diary","dirty","donor","doubt","dough","draft","drain","drama","drank","drape","drawn","dream","dress","dried","drift","drill","drink","drive","drone","drool","droop","drove","drown","dying","eager","eagle","early","earth","eight","elect","elite","embed","ember","empty","enemy","enjoy","enter","entry","equal","equip","erase","error","essay","event","every","exact","exile","exist","extra","fable","facet","faint","fairy","faith","false","fancy","farce","fatal","fault","feast","fence","ferry","fetch","fever","fewer","fiber","field","fifty","fight","final","first","fixed","flame","flash","flesh","float","flock","flood","floor","flora","flour","fluid","flush","focal","focus","force","forge","forth","forum","found","frame","frank","fraud","fresh","front","frost","froze","fruit","fully","funny","gauge","genre","ghost","giant","given","glare","glass","glaze","gleam","glide","globe","gloom","glory","gloss","glove","grace","grade","grain","grand","grant","grape","graph","grasp","grass","grave","great","greed","green","greet","grief","grind","groan","groom","gross","group","grove","grown","guard","guess","guest","guide","guild","guilt","grape","habit","harsh","haste","hatch","haunt","haven","heart","heavy","hedge","heist","hence","herbs","hitch","hobby","homer","honey","honor","horse","hotel","house","human","humor","hurry","hyper","ideal","image","imply","inbox","index","indie","infer","inner","input","irony","ivory","jewel","joint","joker","jolly","judge","juice","juicy","jumbo","knack","knead","kneel","knife","knock","known","label","labor","lance","large","laser","latch","later","laugh","layer","learn","lease","leave","legal","lemon","level","light","limit","linen","liner","lingo","liven","local","lodge","logic","loose","lover","lower","loyal","lucky","lunar","lunch","lyric","magic","major","maker","manor","maple","march","marsh","match","mayor","media","mercy","merge","merit","metal","meter","might","mimic","minor","minus","mirth","model","money","month","moral","mount","mourn","mouse","mouth","moved","movie","muddy","multi","music","naive","nerve","never","newly","night","noble","noise","north","noted","novel","nurse","ocean","offer","often","olive","onset","opera","orbit","order","other","ought","outer","owner","oxide","ozone","panel","panic","party","pasta","paste","patch","pause","peace","peach","pearl","pedal","penny","phase","phone","photo","piano","piece","pilot","pinch","pixel","pizza","place","plain","plane","plant","plate","plaza","plead","pleat","pluck","plumb","plume","plump","plunge","plush","point","polar","porch","poser","power","press","price","pride","prime","print","prior","prize","probe","prone","proof","prose","proud","prove","proxy","pulse","punch","purge","purse","queen","query","quest","queue","quick","quiet","quota","quote","radar","radio","raise","rally","ranch","range","rapid","ratio","reach","react","ready","realm","rebel","refer","reign","relax","relay","renew","repay","reply","reset","resin","retry","rider","ridge","rifle","rigid","ripen","risen","risky","rival","river","robin","robot","rocky","rogue","roman","roost","rouge","rough","round","route","royal","rugby","ruins","ruler","rural","safer","saint","salad","salon","salty","salve","sandy","satin","sauce","sauna","scale","scare","scarf","scene","scent","scope","score","scout","scrap","serve","setup","seven","shade","shake","shall","shame","shape","share","shark","sharp","shave","shear","sheet","shelf","shell","shift","shine","shirt","shock","shoot","shore","short","shout","shove","sight","since","sixth","sixty","sized","skate","skill","skull","slash","slate","slave","sleep","slice","slide","slope","small","smart","smell","smile","smoke","snake","snare","solar","solid","solve","sonic","sorry","south","space","spare","spark","spawn","speak","speed","spell","spend","spent","spice","spike","spine","spite","split","spoke","spoon","sport","spray","squad","stack","staff","stage","stain","stake","stale","stalk","stall","stamp","stand","stare","stark","start","state","stave","stays","steak","steal","steam","steel","steep","steer","stern","stick","stiff","still","sting","stock","stoke","stone","stood","store","storm","story","stout","stove","strap","straw","stray","strip","stuck","study","stuff","style","sugar","suite","sunny","super","surge","swamp","swarm","swear","sweat","sweep","sweet","swept","swift","swing","sword","swore","sworn","syrup","table","taste","teach","teeth","tempo","tense","thank","theme","there","thick","thief","thing","think","third","thorn","those","three","threw","throw","thumb","tidal","tiger","tight","timer","title","today","token","topic","torch","total","touch","tough","tower","trace","track","trade","trail","train","trait","trash","treat","trend","trial","tribe","trick","tried","troop","truck","truly","trump","trunk","trust","truth","tumor","twice","twist","tying","ultra","uncle","under","unify","union","unite","unity","until","upper","upset","urban","usage","usual","utter","valid","value","valve","vapor","vault","venue","verse","video","vigor","vinyl","viola","viral","virus","visit","vital","vivid","vocal","vodka","voice","voter","vowel","vulgar","wafer","wages","wagon","waste","watch","water","weary","weave","wedge","weigh","weird","wheat","wheel","where","which","while","whole","widen","width","witch","woman","women","world","worry","worse","worst","worth","would","wound","wreck","write","wrong","wrote","yacht","yield","young","youth","zebra",
  // 6-letter
  "absorb","accept","access","accuse","across","acting","action","active","actual","adjust","admire","advice","advise","affair","affect","afford","agency","agenda","almost","amount","animal","annual","answer","anyway","appear","around","arrive","artist","assume","attack","attend","august","author","battle","beauty","become","before","behind","belong","better","beyond","blanch","bridge","bright","broken","bronze","budget","bundle","burden","bureau","button","camera","cancel","carbon","career","castle","casual","caught","center","chance","change","charge","chosen","circle","client","closed","closer","coffee","column","combat","coming","common","comply","copper","corner","costly","cotton","county","couple","course","cousin","crisis","cruise","custom","damage","danger","dealer","debate","decade","decide","defeat","defend","define","degree","demand","denial","depend","deploy","desert","design","desire","detail","device","devote","dialog","dinner","direct","divide","domain","double","driver","during","easily","eating","editor","effect","effort","eighth","eleven","emerge","empire","employ","enable","ending","energy","engage","engine","enough","ensure","entire","entity","equity","escape","estate","ethnic","evolve","exceed","except","excuse","expand","expect","expert","export","expose","extend","extent","fabric","facial","factor","fairly","fallen","family","famous","father","faucet","female","figure","filter","finger","finish","firmly","fiscal","flavor","flight","flying","follow","forbid","forced","forest","forget","formal","format","former","foster","fourth","freely","freeze","french","friend","frozen","fulfil","future","gained","galaxy","gaming","garage","garden","gather","gently","global","golden","govern","growth","guided","guilty","guitar","handle","happen","hardly","having","hazard","headed","health","heaven","helped","hidden","hiking","holder","honest","horror","hunger","hunter","hybrid","ignore","immune","impact","import","impose","income","indeed","indoor","inform","injury","insect","inside","insist","intake","intend","intent","invest","island","itself","jersey","jungle","junior","kidney","knight","ladder","launch","lawyer","layout","leader","league","legacy","legend","lender","lesson","letter","likely","linear","liquid","listen","litter","little","lively","living","lonely","losing","lovely","luxury","mainly","making","manage","manner","margin","marine","marker","market","master","matter","mature","medium","member","memory","mental","mentor","middle","mighty","miller","mining","minute","mirror","mobile","modern","modest","moment","mostly","motion","moving","murder","museum","mutual","myself","namely","narrow","nation","native","nature","nearby","nearly","needle","neural","newest","nicely","normal","notice","notion","number","obtain","occupy","offend","office","offset","online","oppose","option","orange","origin","output","outset","owning","oxygen","palace","parent","partly","patron","pencil","people","period","permit","phrase","planet","player","please","plenty","plunge","pocket","poetry","poison","police","policy","polish","poorly","portal","poster","potato","potion","potter","powder","prayer","prefer","priest","prince","prison","profit","prompt","proven","public","punish","purple","pursue","puzzle","rabbit","racial","random","rarely","rather","rating","reader","really","reason","recall","recent","record","reduce","reform","regard","regime","region","regret","reject","relate","relief","remain","remote","remove","rental","repair","repeat","report","rescue","resign","resist","resort","result","retain","retire","return","reveal","review","revolt","reward","ribbon","riding","rising","ritual","robust","rocket","roster","ruling","runway","sacred","safety","salary","salmon","sample","saving","scheme","school","screen","script","search","season","second","secret","sector","secure","seeing","select","seller","senate","senior","serial","series","server","settle","severe","shadow","shared","shield","signal","silent","silver","simple","simply","singer","sister","sketch","slight","slowly","smooth","soccer","social","solely","solver","sought","source","sphere","spirit","spoken","spread","spring","square","stable","stance","stated","status","steady","stolen","strain","strand","stream","street","stress","strict","strike","string","stripe","stroke","strong","struck","studio","submit","subtle","sudden","suffer","summit","supply","surely","survey","switch","symbol","system","tackle","talent","target","temple","tenant","tender","terror","thanks","thesis","thirty","though","thread","threat","thrive","throne","thrown","ticket","timber","tissue","toggle","tongue","toward","treaty","triple","trophy","trying","tumble","tunnel","twelve","twenty","unfair","unique","unless","unlike","unlock","unrest","unveil","update","upload","upside","urging","useful","valley","valued","vastly","vendor","verbal","verify","viable","viewer","violet","virtue","vision","visual","volume","voyage","waiter","wander","warmth","wealth","weapon","weekly","wholly","wicked","widely","widget","window","winner","winter","wisdom","within","wonder","worker","worthy","writer","yellow",
]);

const WORD_VARIANTS = new Set([
  "ghosts", "hunters", "trains", "blazes", "rounds", "crafts", "honeyed", "aligns", "minded", "stakes",
  "charts", "crashes", "trashes", "trends", "shares", "scares", "traces", "pinches", "reigns",
  "grants", "snares", "arises", "births", "throws", "trials", "tribes", "writes", "worths",
  "states", "skates", "shines", "satins", "robins", "boards", "blanks", "thinks",
  "hearts", "prices", "primes", "pieces", "searches", "shirts", "spices", "crimes", "crisps",
  "trades", "trains", "starts", "stares", "learns", "grains", "grades", "readers", "lodges",
  "planes", "pleads", "gardens", "margins", "dances", "slashes", "storms", "streams", "engines",
  "lasers", "liners", "aliens", "solars", "slates", "drafts", "rewards", "swears", "sweats",
  "alters", "blands", "bounds", "brides", "deserts", "letters", "onsets", "hunters"
]);

WORD_VARIANTS.forEach((word) => COMMON_WORDS.add(word));

// Find all valid words that can be traced through the grid via adjacent cells
export function findAllGridWords(grid: string[][]): { word: string; path: CellPos[] }[] {
  const size = grid.length;
  const results: { word: string; path: CellPos[] }[] = [];
  const foundSet = new Set<string>();

  function dfs(row: number, col: number, path: CellPos[], current: string) {
    const lower = current.toLowerCase();
    if (current.length >= 3 && COMMON_WORDS.has(lower) && !foundSet.has(lower)) {
      foundSet.add(lower);
      results.push({ word: current.toUpperCase(), path: [...path] });
    }
    if (current.length >= 7) return; // cap search depth

    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        const nr = row + dr;
        const nc = col + dc;
        if (nr < 0 || nr >= size || nc < 0 || nc >= size) continue;
        if (path.some(p => p.row === nr && p.col === nc)) continue;
        const next = current + grid[nr][nc];
        dfs(nr, nc, [...path, { row: nr, col: nc }], next);
      }
    }
  }

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      dfs(r, c, [{ row: r, col: c }], grid[r][c]);
    }
  }

  return results;
}

interface CellPos {
  row: number;
  col: number;
}

// Curated grids designed for lots of valid words (horizontal, vertical, diagonal)
export const LEVELS: Level[] = [
  {
    id: 1,
    grid: [
      ["T", "R", "E", "P"],
      ["A", "C", "N", "I"],
      ["S", "H", "D", "G"],
      ["E", "O", "A", "R"],
    ],
    targetScore: 100,
    timeLimit: 240,
    validWords: [],
    gridSize: 4,
  },
  {
    id: 2,
    grid: [
      ["E", "P", "G", "A"],
      ["L", "S", "I", "D"],
      ["O", "N", "R", "E"],
      ["T", "A", "S", "G"],
    ],
    targetScore: 200,
    timeLimit: 210,
    validWords: [],
    gridSize: 4,
  },
  {
    id: 3,
    grid: [
      ["L", "K", "B", "S"],
      ["A", "I", "T", "E"],
      ["W", "R", "H", "N"],
      ["E", "O", "D", "R"],
    ],
    targetScore: 350,
    timeLimit: 180,
    validWords: [],
    gridSize: 4,
  },
  {
    id: 4,
    grid: [
      ["E", "K", "S", "C", "Y"],
      ["V", "N", "I", "H", "E"],
      ["A", "L", "B", "T", "D"],
      ["R", "O", "D", "A", "S"],
      ["E", "A", "R", "K", "T"],
    ],
    targetScore: 550,
    timeLimit: 180,
    validWords: [],
    gridSize: 5,
  },
  {
    id: 5,
    grid: [
      ["A", "S", "E", "M", "T"],
      ["N", "P", "I", "C", "R"],
      ["L", "T", "R", "H", "E"],
      ["A", "O", "D", "A", "S"],
      ["L", "E", "A", "R", "E"],
    ],
    targetScore: 800,
    timeLimit: 180,
    validWords: [],
    gridSize: 5,
  },
  {
    id: 6,
    grid: [
      ["P", "E", "S", "T", "I"],
      ["A", "R", "L", "O", "D"],
      ["H", "N", "E", "G", "S"],
      ["W", "I", "D", "R", "T"],
      ["S", "T", "A", "E", "N"],
    ],
    targetScore: 1100,
    timeLimit: 170,
    validWords: [],
    gridSize: 5,
  },
  {
    id: 7,
    grid: [
      ["C", "E", "R", "S", "P"],
      ["I", "N", "A", "L", "H"],
      ["G", "A", "D", "E", "S"],
      ["M", "R", "U", "N", "T"],
      ["O", "T", "S", "O", "E"],
    ],
    targetScore: 1500,
    timeLimit: 160,
    validWords: [],
    gridSize: 5,
  },
  {
    id: 8,
    grid: [
      ["N", "S", "A", "T", "E"],
      ["W", "E", "R", "L", "O"],
      ["A", "N", "I", "B", "S"],
      ["R", "F", "C", "O", "H"],
      ["D", "G", "T", "S", "E"],
    ],
    targetScore: 1900,
    timeLimit: 150,
    validWords: [],
    gridSize: 5,
  },
  {
    id: 9,
    grid: [
      ["C", "R", "A", "F", "T", "S"],
      ["H", "O", "N", "E", "Y", "B"],
      ["A", "L", "I", "G", "N", "E"],
      ["R", "E", "S", "T", "O", "R"],
      ["M", "I", "N", "D", "E", "D"],
      ["S", "T", "A", "K", "E", "S"],
    ],
    targetScore: 2400,
    timeLimit: 180,
    validWords: [],
    gridSize: 6,
  },
  {
    id: 10,
    grid: [
      ["B", "L", "A", "Z", "E", "S"],
      ["R", "O", "U", "N", "D", "H"],
      ["I", "D", "E", "A", "L", "S"],
      ["G", "H", "O", "S", "T", "A"],
      ["H", "U", "N", "T", "E", "R"],
      ["T", "R", "A", "I", "N", "S"],
    ],
    targetScore: 3000,
    timeLimit: 180,
    validWords: [],
    gridSize: 6,
  },
  {
    id: 11,
    grid: [
      ["S", "P", "A", "R", "K", "E"],
      ["T", "I", "L", "E", "N", "D"],
      ["O", "R", "B", "I", "T", "S"],
      ["N", "A", "M", "E", "S", "H"],
      ["E", "C", "H", "O", "E", "R"],
      ["S", "T", "O", "R", "M", "S"],
    ],
    targetScore: 3500,
    timeLimit: 180,
    validWords: [],
    gridSize: 6,
  },
  {
    id: 12,
    grid: [
      ["P", "L", "A", "N", "E", "T"],
      ["R", "I", "V", "E", "R", "S"],
      ["O", "C", "E", "A", "N", "H"],
      ["B", "L", "O", "O", "M", "S"],
      ["L", "E", "A", "R", "N", "S"],
      ["S", "H", "I", "N", "E", "R"],
    ],
    targetScore: 4000,
    timeLimit: 180,
    validWords: [],
    gridSize: 6,
  },
  {
    id: 13,
    grid: [
      ["D", "R", "A", "G", "O", "N"],
      ["F", "L", "A", "M", "E", "S"],
      ["S", "P", "I", "R", "I", "T"],
      ["C", "L", "O", "U", "D", "S"],
      ["T", "H", "R", "O", "N", "E"],
      ["K", "N", "I", "G", "H", "T"],
    ],
    targetScore: 4500,
    timeLimit: 175,
    validWords: [],
    gridSize: 6,
  },
  {
    id: 14,
    grid: [
      ["C", "R", "O", "W", "N", "S"],
      ["B", "R", "A", "V", "E", "R"],
      ["S", "H", "A", "R", "E", "D"],
      ["G", "L", "O", "B", "E", "S"],
      ["S", "T", "R", "E", "A", "M"],
      ["F", "O", "R", "E", "S", "T"],
    ],
    targetScore: 5000,
    timeLimit: 175,
    validWords: [],
    gridSize: 6,
  },
  {
    id: 15,
    grid: [
      ["C", "H", "A", "R", "M", "S"],
      ["P", "L", "A", "Y", "E", "R"],
      ["S", "I", "L", "V", "E", "R"],
      ["G", "O", "L", "D", "E", "N"],
      ["E", "M", "P", "I", "R", "E"],
      ["S", "T", "O", "R", "I", "E"],
    ],
    targetScore: 5500,
    timeLimit: 170,
    validWords: [],
    gridSize: 6,
  },
  {
    id: 16,
    grid: [
      ["W", "I", "Z", "A", "R", "D"],
      ["C", "A", "S", "T", "L", "E"],
      ["S", "H", "A", "D", "O", "W"],
      ["B", "R", "I", "G", "H", "T"],
      ["F", "R", "O", "Z", "E", "N"],
      ["L", "E", "G", "E", "N", "D"],
    ],
    targetScore: 6000,
    timeLimit: 170,
    validWords: [],
    gridSize: 6,
  },
  {
    id: 17,
    grid: [
      ["M", "Y", "S", "T", "I", "C"],
      ["P", "O", "W", "E", "R", "S"],
      ["W", "E", "A", "V", "E", "R"],
      ["T", "R", "I", "B", "E", "S"],
      ["S", "P", "L", "A", "S", "H"],
      ["G", "U", "I", "D", "E", "S"],
    ],
    targetScore: 6500,
    timeLimit: 165,
    validWords: [],
    gridSize: 6,
  },
  {
    id: 18,
    grid: [
      ["P", "H", "A", "N", "T", "O"],
      ["M", "A", "R", "B", "L", "E"],
      ["T", "H", "U", "N", "D", "R"],
      ["S", "P", "I", "R", "A", "L"],
      ["F", "R", "I", "E", "N", "D"],
      ["C", "R", "Y", "S", "T", "L"],
    ],
    targetScore: 7000,
    timeLimit: 165,
    validWords: [],
    gridSize: 6,
  },
  {
    id: 19,
    grid: [
      ["S", "H", "E", "L", "T", "R"],
      ["B", "R", "I", "D", "G", "E"],
      ["C", "H", "A", "M", "P", "S"],
      ["S", "T", "R", "A", "N", "G"],
      ["W", "O", "N", "D", "E", "R"],
      ["P", "L", "U", "N", "G", "E"],
    ],
    targetScore: 7500,
    timeLimit: 160,
    validWords: [],
    gridSize: 6,
  },
  {
    id: 20,
    grid: [
      ["C", "H", "A", "L", "L", "E"],
      ["M", "A", "S", "T", "E", "R"],
      ["G", "L", "O", "R", "I", "S"],
      ["S", "T", "R", "I", "K", "E"],
      ["F", "L", "I", "G", "H", "T"],
      ["C", "R", "O", "W", "N", "S"],
    ],
    targetScore: 8500,
    timeLimit: 160,
    validWords: [],
    gridSize: 6,
  },
];

export function isValidWord(word: string): boolean {
  const normalized = word.toLowerCase();
  if (normalized.length < 3) return false;
  if (COMMON_WORDS.has(normalized)) return true;
  if (normalized.endsWith("s") && normalized.length >= 4 && COMMON_WORDS.has(normalized.slice(0, -1))) return true;
  if (normalized.endsWith("es") && normalized.length >= 5 && COMMON_WORDS.has(normalized.slice(0, -2))) return true;
  return false;
}

export function getWordScore(word: string): number {
  const len = word.length;
  if (len === 3) return 100;
  if (len === 4) return 250;
  if (len === 5) return 500;
  if (len === 6) return 1000;
  return 1500 + (len - 6) * 400;
}

export function getCoinsForScore(score: number): number {
  return Math.floor(score / 50);
}
