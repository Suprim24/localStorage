There are total 4 localstorage methods:

localStorage.setItem() ==> Set selected  items in the local storage
localStorage.getItem()==> Get selected items int the local storage
localStorage.removeItem()==>remove selected items from local storage
localStorage.clear()==>clear all the items from local storage
 
 Local storage ma array ya object halnu xa bhna string ma convert garara halnu prxa i.e. JSON.stringify as shown below

const age=[1,2,3,4,5];
localStorage.setItem('age',JSON.stringify(age))
const ages = JSON.parse((localStorage.getItem('age')))