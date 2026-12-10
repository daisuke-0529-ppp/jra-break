// 旧版の本編・保存データを残し、新編を標準の入口にする。
if(new URLSearchParams(location.search).get('mode')==='legacy') import('./main.js?v=0.0.33');
else import('./adventure/main.js?v=0.0.33');
