// Text and control colours that stay readable on a given background colour.
export function chromeColors(background){
 const rgb=[1,3,5].map(i=>parseInt(background.slice(i,i+2),16)/255).map(c=>c<=0.04045?c/12.92:((c+0.055)/1.055)**2.4);
 const light=rgb[0]*0.2126+rgb[1]*0.7152+rgb[2]*0.0722>0.179;
 return light?{text:'#202124',muted:'#50565f',border:'#20212444',button:'#fffffff0',hover:'#e2e6ec',accent:'#1766a6',active:'#d3e9fb'}:{text:'#ffffff',muted:'#d2d4d7',border:'#ffffff55',button:'#292b30ec',hover:'#454a53',accent:'#9fdbff',active:'#1969a8'};
}
