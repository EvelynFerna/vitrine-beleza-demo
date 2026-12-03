const CHAVE='vitrine-catalogo-v2';
function lerCatalogo(base){try{const s=localStorage.getItem(CHAVE);return s?JSON.parse(s):base}catch{return base}}
function salvarCatalogo(lista){localStorage.setItem(CHAVE,JSON.stringify(lista))}
