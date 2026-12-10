import codes from '@4mplelab/keebline-zmk/keycodes.json' with {type:'json'};
// Explicit, editable initial rules. Existing profiles never receive implicit rules.
const icon=name=>`$$mdi:${name}$$`;
const commonKeys=[
 ['DEL',icon('backspace-reverse-outline')],['BSPC',icon('backspace')],
 ['RET',icon('keyboard-return')],['ESCAPE',icon('keyboard-esc')],
 ['TAB',icon('keyboard-tab')],['SPACE',icon('keyboard-space')],['CAPS',icon('apple-keyboard-caps')],
 ['LEFT_ARROW',icon('arrow-left-bold')],['RIGHT_ARROW',icon('arrow-right-bold')],
 ['UP_ARROW',icon('arrow-up-bold')],['DOWN_ARROW',icon('arrow-down-bold')],
 ['PAGE_UP','PgUp'],['PAGE_DOWN','PgDn'],['INSERT','Ins'],['PSCRN','PrtSc'],['C_PLAY_PAUSE','▷||'],
 ['LEFT_CONTROL','LCtrl'],['RIGHT_CONTROL','RCtrl'],['LEFT_ALT','LAlt'],['RIGHT_ALT','RAlt'],
 ['LEFT_SHIFT','LShift'],['RIGHT_SHIFT','RShift'],['LEFT_GUI','LGUI'],['RIGHT_GUI','RGUI'],
];
const usKeys=[
 ['EXCL','!'],['AT_SIGN','@'],['HASH','#'],['DOLLAR','$'],['PERCENT','%'],['CARET','^'],
 ['AMPERSAND','&'],['ASTERISK','*'],['LEFT_PARENTHESIS','('],['RIGHT_PARENTHESIS',')'],
 ['SEMICOLON',';'],['COLON',':'],['COMMA',','],['DOT','.'],['SLASH','/'],['QUESTION','?'],
 ['SINGLE_QUOTE',"'"],['DOUBLE_QUOTES','"'],['GRAVE','`'],['TILDE','~'],
 ['MINUS','-'],['UNDER','_'],['EQUAL','='],['PLUS','+'],['BACKSLASH','\\'],['PIPE','|'],
 ['LEFT_BRACKET','['],['RIGHT_BRACKET',']'],['LEFT_BRACE','{'],['RIGHT_BRACE','}'],
 ['LESS_THAN','<'],['GREATER_THAN','>'],
];
const keyRules=items=>items.map(([input,tap])=>({input,key:`zmk:kp:${codes[input]>>>0}:0`,tap}));
export function commonDisplayRules(){
 const rules=keyRules(commonKeys);
 rules.push({input:'LS(TAB)',key:`zmk:kp:${(codes.TAB|2<<24)>>>0}:0`,tap:icon('keyboard-tab-reverse')});
 for(const [alias,prefix] of [['msc','SCRL'],['mmv','MOVE']])for(const direction of ['up','down','left','right']){
  rules.push({input:`&${alias} ${prefix}_${direction.toUpperCase()}`,key:`zmk:${alias}:${direction}`,tap:icon(`${alias==='msc'?'pan':'menu'}-${direction}`),hold:'',shifted:alias==='mmv'?icon('mouse'):''});
 }
 for(const [input,alias,param,tap] of [
  ['&mkp MB1','mkp',1,'mouse-left-click-outline'],['&mkp MB2','mkp',2,'mouse-right-click-outline'],['&mkp MB3','mkp',4,'mouse-scroll-wheel'],
  ['&caps_word','caps_word',0,'alpha-w-box'],['&sys_reset','sys_reset',0,'backup-restore'],
  ['&bootloader','bootloader',0,'progress-download'],['&studio_unlock','studio_unlock',0,'lock-open-variant-outline'],
 ])rules.push({input,key:`zmk:${alias}:${param}:0`,tap:icon(tap)});
 return rules;
}
export function usDisplayRules(){return [...commonDisplayRules(),...keyRules(usKeys)];}
