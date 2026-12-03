/* 지식맵 칸을 만들어 붙인다 */
window.kmSection=function(anchor,where,title,tip){var s=document.createElement('section');s.className='km-sec';s.setAttribute('aria-label',title);var h=document.createElement('h2');h.textContent=title;var p=document.createElement('p');p.textContent=tip;var m=document.createElement('div');s.append(h,p,m);anchor[where](s);return m;};
