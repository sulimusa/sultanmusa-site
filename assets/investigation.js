// Short, fixed summaries of the three fictional cases in docs/history-demo.md.
(() => {
  const root = document.querySelector('[data-investigation]');
  if (!root) return;
  const cases = [
    {
      name: 'Pod restart', question: 'Why did cache-api restart?',
      steps: [
        ['Change history', 'Image v1 → v2', 'The rollout changed the image from v1 to v2. The container’s memory limit stayed at 512 MiB.'],
        ['Pod status', 'OOMKilled', 'The Pod restarted three times. Kubernetes recorded an out-of-memory termination for the last restart. The earlier causes are unknown.'],
        ['Runbook', '4 × 192 MiB', 'The v2 runbook describes four workers, each with up to 192 MiB of cache. Runtime settings can override those defaults.'],
        ['Copilot', 'Compare limits', 'Four caches could total 768 MiB, above the 512 MiB limit. That calculation gives the engineer a hypothesis to test.'],
        ['Finding', 'Check memory', 'The configured caches could exceed the memory limit. Check the actual worker count and memory use before changing the limit.']
      ]
    },
    {
      name: 'No endpoints', question: 'Why did demo-web lose its endpoints?',
      steps: [
        ['Change history', 'Selector edited', 'The Service selector changed from app=demo-web to app=no-matching-pods.'],
        ['Cluster state', '0 endpoints', 'The observed Pod still has the label app=demo-web. The EndpointSlice is empty.'],
        ['Runbook', 'Optional here', 'A runbook can suggest checks. In this case, the selector and Pod labels already explain the missing endpoints.'],
        ['Copilot', 'Compare labels', 'The new selector excludes the observed Pod. Comparing the two labels is enough to identify the mismatch.'],
        ['Finding', 'Selector mismatch', 'The Service selector no longer matches the Pod. Verify the intended selector, then test an actual request to assess recovery.']
      ]
    },
    {
      name: 'History gap', question: 'What caused the November 5 outage?',
      steps: [
        ['Change history', 'Starts Nov 18', 'Collection began thirteen days after the outage. No changes from the incident window are available.'],
        ['Cluster state', 'First snapshot', 'The first observation of payments-api shows its state on November 18. It cannot tell us when that version was deployed.'],
        ['Runbook', 'No incident data', 'General recovery guidance cannot establish what ran on November 5 or which deployment preceded the outage.'],
        ['Copilot', 'Check coverage', 'The requested incident falls outside the recorded window. There is no evidence linking a particular deployment to the outage.'],
        ['Finding', 'Cause unknown', 'The history starts too late to justify a rollback. Look for deployment records or audit logs from November 5.']
      ]
    }
  ];
  const colors = ['#78baff','#51e2d0','#bc9cff','#68f6ce','#ffbf74'];
  // Each illustration has a distinct silhouette, so the topology also works without color.
  const art = [
    `<g stroke-linejoin="round" stroke-width="1.6">
      <path d="M10 55 50 36 90 55V67L50 87 10 67Z" fill="#153660" stroke="#488bda"/>
      <path d="M10 55 50 75 90 55M50 75v12" fill="none" stroke="#85caff"/>
      <path d="M10 38 50 18 90 38V50L50 70 10 50Z" fill="#295993" stroke="#539ff1"/>
      <path d="M10 38 50 58 90 38M50 58v12" fill="none" stroke="#80caff"/>
      <path d="M10 32 50 12 90 32 50 52Z" fill="url(#inv-blue)" stroke="#bee2ff"/>
      <path d="m35 33 12 6 19-10m-28-3 9 4 10-5" stroke="#114376" stroke-width="3" fill="none"/>
      <path d="m17 46 8 4m-8 13 8 4" stroke="#dceeff" stroke-width="2.5"/></g>`,
    `<g stroke-width="1.6" stroke-linejoin="round">
      <path d="M9 62 50 41 91 62 50 84Z" fill="#124d51" stroke="#318786"/>
      <path d="M9 62v6l41 22 41-22v-6L50 84Z" fill="#0d343f" stroke="#2b9392"/>
      <path d="M18 30 50 13 82 30 50 47Z" fill="url(#inv-teal)" stroke="#b3fff4"/>
      <path d="M18 30 50 47V76L18 59Z" fill="#177777" stroke="#6ceee2"/>
      <path d="M50 47 82 30V59L50 76Z" fill="#12545d" stroke="#5ee5d0"/>
      <path d="m29 48 11 6m20 2 11-6" stroke="#b1fff5" stroke-width="3"/></g>`,
    `<g stroke-width="1.6" stroke-linejoin="round">
      <path d="M10 34 58 12 89 28V62L42 87 10 71Z" fill="#392f64" stroke="#b49afe"/>
      <path d="M14 53 42 67 85 45V59L42 80 14 67Z" fill="#c9c2f4" stroke="#ebe6ff"/>
      <path d="M11 36 56 14 89 31 42 55Z" fill="url(#inv-purple)" stroke="#d6cbff"/>
      <path d="M11 36 42 55V68L11 52Z" fill="#6951ae" stroke="#bca8ff"/>
      <path d="m42 32 14-7 13 7-14 7z" fill="#453477"/>
      <path d="M42 68 89 44V31L42 55Z" fill="#574889" stroke="#a888fb"/>
      <path d="m58 61 10-5v19l-5-2-5 7Z" fill="#9670fa"/></g>`,
    `<g fill="none" stroke="#68f6ce">
      <circle cx="50" cy="50" r="47" stroke-width=".35" opacity=".3" stroke-dasharray="1 3"/>
      <circle cx="50" cy="50" r="42" stroke-width=".25" opacity=".4"/>
      <path d="m17 63 33-17 33 17-33 18Z" fill="#103539" stroke-width=".65"/>
      <path d="m17 57 33-17 33 17-33 18Z" fill="#15524c" stroke-width=".8"/>
      <path d="M17 44 50 26 83 44V53L50 71 17 53Z" fill="url(#inv-chip)" stroke-width=".8"/>
      <path d="M17 44 50 62 83 44 50 26Z" fill="#194945" stroke="#b4fff0" stroke-width=".85"/>
      <path d="m23 44 27-14 27 14-27 14Z" stroke-width=".45" opacity=".7"/>
      <path d="M50 62v9M22 50l23 13m10 1 23-13" stroke-width=".9" stroke-dasharray="1 1.8"/>
      <g transform="translate(50 44) scale(1 .68)" stroke="#b4ffec" stroke-width="1.1">
        <circle r="10.8"/><circle r="3" fill="#aaffef"/>
        ${Array.from({length:7},(_,i)=>`<path d="M0 -3V-14" transform="rotate(${i*360/7})" stroke-linecap="round" stroke-width="2"/>`).join('')}
      </g>
      <g class="inv-orbit"><circle cx="50" cy="8" r="1.7" fill="#bdffec" stroke="none"/><circle cx="50" cy="92" r="1.2" fill="#58d9c3" stroke="none"/></g>
    </g>`,
    `<g stroke-width="1.4" stroke-linejoin="round">
      <path d="M14 39 65 15 78 24V69L27 92 14 83Z" fill="#523828" stroke="#d48c4e"/>
      <path d="M22 29 73 8 86 18V65L35 88 22 78Z" fill="#8a5731" stroke="#eea354"/>
      <path d="M34 38 86 16V65L34 88Z" fill="url(#inv-gold)" stroke="#ffda9b"/>
      <path d="m44 48 30-13m-30 23 18-8m-18 18 11-5" stroke="#633c1e" stroke-width="3.5"/>
      <circle cx="76" cy="72" r="16" fill="#142127" stroke="#ffd19c" stroke-width="2"/>
      <path d="m69 72 5 5 9-10" fill="none" stroke="#ffcc8c" stroke-width="3"/></g>`
  ];
  const icon = (i) => `<svg class="inv-icon" aria-hidden="true" viewBox="0 0 100 100">${art[i]}</svg>`;
  const defs = [['blue','#a4dbff','#5091ee'],['teal','#94fae2','#28b9ad'],['purple','#e3ceff','#9269e0'],['chip','#317f70','#09282b'],['gold','#ffe8be','#ee9855']]
    .map(([id,a,b])=>`<linearGradient id="inv-${id}" x2="1" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`).join('');
  root.innerHTML = `
    <div class="inv-top"><span>Runbook Copilot <span class="inv-divider">/</span> Lab replay</span>
    <button class="inv-motion" type="button"></button></div>
    <div class="inv-cases" role="group" aria-label="Choose a lab scenario">${cases.map(c=>`<button type="button">${c.name}</button>`).join('')}</div>
    <h2 class="inv-question" aria-live="polite"></h2>
    <div class="inv-map" role="group" aria-label="Select a source, the copilot or its finding to inspect the evidence">
      <svg class="inv-lines" aria-hidden="true" width="100%" height="100%"><defs>${defs}</defs><g></g></svg>
      ${art.map((_,i)=>`<button class="inv-node inv-n${i}" type="button" style="--tone:${colors[i]}" aria-controls="investigation-note">${icon(i)}<span><b></b><small></small></span></button>`).join('')}
    </div>
    <div class="inv-note" id="investigation-note" aria-live="polite" aria-atomic="true">
      <div class="inv-notehead"><strong></strong><span></span></div><p></p>
    </div>
    <div class="inv-footer"><span>Select a node to inspect the evidence</span><a href="https://github.com/sulimusa/k8s-runbook-copilot/blob/main/docs/history-demo.md">View case notes</a></div>`;
  const get = selector => root.querySelector(selector);
  const nodes = Array.from(root.querySelectorAll('.inv-node'));
  const tabs = Array.from(root.querySelectorAll('.inv-cases button'));
  const map = get('.inv-map'), svg = get('.inv-lines'), motion = get('.inv-motion');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0, selected = 4, paused = reduced.matches, inView = false;
  function animate() {
    const stop = paused || !inView || document.hidden;
    root.classList.toggle('inv-stopped',stop);
    if (stop) svg.pauseAnimations(); else svg.unpauseAnimations();
    motion.innerHTML = `<svg width="14" height="14" aria-hidden="true" viewBox="0 0 14 14"><path fill="currentColor" d="${paused?'M3 1L13 7 3 13Z':'M3 2H6V12H3ZM8 2H11V12H8Z'}"/></svg>${paused?'Play':'Pause'}`;
    motion.setAttribute('aria-label',paused?'Play diagram animation':'Pause diagram animation');
  }
  function routes() {
    const bounds = map.getBoundingClientRect();
    if (!bounds.width) return;
    const small = getComputedStyle(map).getPropertyValue('--compact').trim()==='1';
    const pts = nodes.map(el => {
      const b=el.getBoundingClientRect(), icon=el.querySelector('svg').getBoundingClientRect();
      return {x:icon.left+icon.width/2-bounds.left,y:icon.top+icon.height/2-bounds.top,
        right:b.right-bounds.left,bottom:b.bottom-bounds.top,r:icon.width/2};
    });
    const hub = pts[3], out=pts[4];
    const paths = pts.slice(0,3).map((p,i)=>{
      if(small){
        const a=p.bottom+3,b=hub.y-hub.r*.84,x=hub.x+(i-1)*hub.r*.53;
        return `M${p.x} ${a} C${p.x} ${a+34} ${x} ${b-29} ${x} ${b}`;
      }
      const a=p.right+4,b=hub.x-hub.r*.9+Math.abs(i-1)*hub.r*.12,y=hub.y+(i-1)*hub.r*.54;
      return `M${a} ${p.y} C${a+(b-a)*.48} ${p.y} ${b-(b-a)*.45} ${y} ${b} ${y}`;
    });
    paths.push(small ? `M${hub.x+hub.r*.96} ${hub.y} H${out.x-out.r*.94}` : `M${hub.x+hub.r*.98} ${hub.y} H${out.x-out.r*.92}`);
    svg.querySelector('g').innerHTML=paths.map((d,i)=>{
      const c=colors[i], timing=i===3?'2.5s':'3.2s';
      return `<g class="inv-route" data-route="${i}" style="color:${c}">
      <path d="${d}" fill="none" stroke="currentColor" opacity=".13" stroke-width="6"/>
      <path d="${d}" fill="none" stroke="currentColor" opacity=".68" stroke-width="1.4"/>
      <path d="M-17 0H0M-6 -4L0 0 -6 4" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><animateMotion path="${d}" rotate="auto" dur="${timing}" begin="-${[1.4,2.4,.65,1.1][i]}s" repeatCount="indefinite"/></path>
      </g>`;
    }).join('');
    svg.setCurrentTime(0);
    emphasize();
    animate();
  }
  function emphasize(){
    root.querySelectorAll('.inv-route').forEach((route,i)=>{
      route.classList.toggle('inv-dim',selected<3 && i<3 && selected!==i);
    });
  }
  function inspect(i) {
    selected=i;
    nodes.forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
    const [title,value,body]=cases[current].steps[i];
    get('.inv-note').style.setProperty('--tone',colors[i]);
    get('.inv-note strong').textContent=i===4?'Engineer review':title;
    get('.inv-notehead span').textContent=value;
    get('.inv-note p').textContent=body;
    emphasize();
  }
  function showCase(i) {
    current=i;
    tabs.forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
    get('.inv-question').textContent=cases[i].question;
    nodes.forEach((el,j)=>{
      const [title,value]=cases[i].steps[j];
      el.querySelector('b').textContent=title;
      el.querySelector('small').textContent=value;
    });
    inspect(selected);
    routes();
  }
  nodes.forEach((el,i)=>el.addEventListener('click',()=>inspect(i)));
  tabs.forEach((el,i)=>el.addEventListener('click',()=>showCase(i)));
  motion.addEventListener('click',()=>{paused=!paused;animate();});
  reduced.addEventListener('change',()=>{paused=reduced.matches;animate();});
  document.addEventListener('visibilitychange',animate);
  new ResizeObserver(routes).observe(map);
  new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;animate();}).observe(root);
  showCase(0);
})();
