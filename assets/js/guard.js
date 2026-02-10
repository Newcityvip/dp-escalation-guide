(function(){
  try{
    if(!window.DP_SOP_PASS){ return; }
    const KEY="dp_sop_access_ok";
    const ok = localStorage.getItem(KEY)==="1";
    if(ok) return;

    const entered = prompt("Internal SOP — enter access password:");
    if(entered && entered === window.DP_SOP_PASS){
      localStorage.setItem(KEY,"1");
      return;
    }
    document.documentElement.innerHTML = `
      <head><meta charset="utf-8"><title>Access required</title>
      <style>
        body{font-family:Arial;background:#0b1220;color:#eaf0ff;display:flex;align-items:center;justify-content:center;height:100vh;margin:0}
        .box{max-width:520px;background:#121c32;border:1px solid #2a3555;border-radius:14px;padding:22px}
        a{color:#5cc8ff}
        code{background:#0b1220;padding:2px 6px;border-radius:6px}
      </style></head>
      <body><div class="box">
        <h2>Access Required</h2>
        <p>This SOP is for internal use only.</p>
        <p>If you have access, refresh and enter the password.</p>
        <p class="small">Admin: edit <code>assets/js/config.js</code> to set the password.</p>
      </div></body>`;
  }catch(e){}
})();