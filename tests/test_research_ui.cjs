const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const source=fs.readFileSync(require('node:path').join(__dirname,'../static/app.js'),'utf8');
const cases=source.slice(source.indexOf('/* CASE_CATALOG_START */'),source.indexOf('/* CASE_CATALOG_END */')+22);
const snapshot=source.split('\n').find(line=>line.startsWith('const librarySnapshot='));
const pages=source.slice(source.indexOf('function lawsPage()'),source.indexOf('const librarySnapshot='));
const elements=new Map();
const element=id=>{
 if(!elements.has(id))elements.set(id,{value:'',innerHTML:'',textContent:'',checked:false});
 return elements.get(id);
};
const context=vm.createContext({
 $:element,head:()=>'',esc:String,
 sessionStorage:{getItem:()=>null,setItem:()=>{}}
});
vm.runInContext(cases+'\n'+snapshot+'\n'+pages,context);
vm.runInContext('lawsPage()',context);
assert.match(element('lawResults').innerHTML,/Bharatiya Nyaya Sanhita/);
element('lawQuery').value='BNSS';
element('lawQuery').oninput();
assert.match(element('lawResults').innerHTML,/Bharatiya Nagarik Suraksha/);
assert.equal(element('lawCount').textContent,'1 laws found');
vm.runInContext('judgmentsPage()',context);
element('judgmentQuery').value='2025 INSC 691';
element('judgmentQuery').oninput();
assert.match(element('judgmentResults').innerHTML,/Vijaya Bank/);
assert.equal(element('judgmentCount').textContent,'1 judgments found');
