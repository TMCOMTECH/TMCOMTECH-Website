'use strict';
/* TMCOMTECH sample catalog — no tracking, affiliate links, payments or external APIs. */
const SAMPLE_CATALOG=[{"id":"esp32","title":"ESP32 Development Board","category":"Microcontrollers","division":"Electronics","description":"Wi-Fi-enabled development board class for connected electronics prototypes.","symbol":"▦","tags":["IoT","Wi-Fi","Programming"]},{"id":"arduino","title":"Arduino-Compatible Starter Kit","category":"Microcontrollers","division":"Electronics","description":"Introductory coding and circuit-building kit category for hands-on projects.","symbol":"⌘","tags":["Learning","Coding","Kits"]},{"id":"sbc","title":"Single-Board Computer","category":"Microcontrollers","division":"Electronics","description":"Compact computer board category for programming, robotics and multimedia projects.","symbol":"▣","tags":["Computing","Maker","Robotics"]},{"id":"sensors","title":"Sensor Module Assortment","category":"Boards & Sensors","division":"Electronics","description":"Temperature, distance, motion and environmental sensor module categories.","symbol":"◉","tags":["Sensors","Prototyping"]},{"id":"pcb","title":"Custom PCB Fabrication","category":"Boards & Sensors","division":"Electronics","description":"Circuit-board manufacturing and prototype assembly services to compare.","symbol":"▤","tags":["PCB","Fabrication"]},{"id":"motherboard","title":"Desktop Motherboard","category":"Computer Parts","division":"Electronics","description":"PC motherboard categories, form factors and compatibility considerations.","symbol":"▦","tags":["PC Build","Motherboard"]},{"id":"gpu","title":"Graphics Card","category":"Computer Parts","division":"Electronics","description":"Graphics hardware category for workstation, creative and compute builds.","symbol":"▥","tags":["PC Build","Graphics"]},{"id":"storage","title":"Solid-State Storage","category":"Computer Parts","division":"Electronics","description":"SSD storage types and interfaces for desktops and laptops.","symbol":"▣","tags":["SSD","Storage"]},{"id":"multimeter","title":"Digital Multimeter","category":"Tools & Testing","division":"Electronics","description":"Electrical measurement tools for diagnostics and repairs.","symbol":"⌁","tags":["Testing","Repair"]},{"id":"solder","title":"Soldering Workstation","category":"Tools & Testing","division":"Electronics","description":"Equipment class for assembling and repairing electronic circuits.","symbol":"⚒","tags":["Soldering","Workshop"]},{"id":"motors","title":"Motors & Servo Drives","category":"Motors & Motion","division":"Electronics","description":"Motion hardware for robotics, projects and mechanisms.","symbol":"⚙","tags":["Motion","Robotics"]},{"id":"controllers","title":"Motor Control Modules","category":"Motors & Motion","division":"Electronics","description":"Electronic drivers and controllers for moving components safely.","symbol":"⟲","tags":["Control","Motion"]},{"id":"eduarm","title":"Programmable Robot Arm","category":"Educational Robotics","division":"Robotics","description":"Learning-oriented robotic arms for programming and experimentation.","symbol":"⌘","tags":["Education","Robot Arm"]},{"id":"robotkit","title":"Robotics Learning Kit","category":"Educational Robotics","division":"Robotics","description":"Modular robot kits for classes, clubs and makers.","symbol":"◇","tags":["Learning","Kits"]},{"id":"companion","title":"Interactive Companion Robot","category":"Home & Companion","division":"Robotics","description":"Companion and interactive robot categories for personal environments.","symbol":"♡","tags":["Companion","Home"]},{"id":"vacuum","title":"Autonomous Home Cleaning Robot","category":"Home & Companion","division":"Robotics","description":"Home-cleaning robot categories and navigation capabilities to compare.","symbol":"⌂","tags":["Home","Autonomy"]},{"id":"mower","title":"Robotic Lawn Mower","category":"Outdoor & Agriculture","division":"Robotics","description":"Outdoor autonomous lawn-care robot categories.","symbol":"☼","tags":["Outdoor","Lawn"]},{"id":"agrobot","title":"Agricultural Automation Robot","category":"Outdoor & Agriculture","division":"Robotics","description":"Robotics applications for crop monitoring and agricultural operations.","symbol":"❋","tags":["Agriculture","Field"]},{"id":"cobot","title":"Collaborative Robotic Arm","category":"Commercial & Industrial","division":"Robotics","description":"Collaborative robot categories used in commercial and factory workflows.","symbol":"⚙","tags":["Commercial","Cobot"]},{"id":"warehouse","title":"Warehouse Mobile Robot","category":"Commercial & Industrial","division":"Robotics","description":"Automated material handling and warehouse mobility systems.","symbol":"▦","tags":["Warehouse","Logistics"]},{"id":"humanoid","title":"Humanoid Robotics Platform","category":"Humanoids","division":"Robotics","description":"Research and educational humanoid systems and development platforms.","symbol":"♙","tags":["Humanoid","Research"]}];
(function(){
  const root=document.getElementById('tm-catalog');
  if(!root)return;
  const division=root.dataset.division || 'Electronics';
  const data=SAMPLE_CATALOG.filter(item=>item.division===division);
  const categories=['All categories',...new Set(data.map(item=>item.category))];
  const initial=new URLSearchParams(window.location.search).get('category');
  let category=categories.includes(initial)?initial:'All categories';
  root.innerHTML=`<section class="catalog-shell" aria-label="Explore ${division} categories"><div class="catalog-intro"><div><p class="section-kicker">EXPLORE THE CATALOG</p><h2>Find your next project.</h2><p>Browse sample product types while TMCOMTECH prepares its partner marketplace. No live pricing, stock, checkout or referral links yet.</p></div><span class="catalog-sample">SAMPLE CATALOG · DEVELOPMENT PREVIEW</span></div><div class="catalog-toolbar"><div class="catalog-search"><label for="catalog-query">Search by product name or category</label><input id="catalog-query" type="search" autocomplete="off" placeholder="Try ESP32, multimeter, warehouse…" /></div><div class="catalog-sort"><label for="catalog-sort">Sort results</label><select id="catalog-sort"><option value="category">Category</option><option value="az">Name A–Z</option><option value="za">Name Z–A</option></select></div></div><div class="catalog-categories" aria-label="Filter by category" role="group"></div><div class="catalog-results-head"><p id="catalog-result-count" aria-live="polite"></p><button type="button" class="catalog-reset">Clear filters</button></div><div class="catalog-grid" id="catalog-grid"></div><div class="catalog-empty" id="catalog-empty" hidden><h3>No matching examples</h3><p>Try another keyword or clear the selected category.</p></div><p class="catalog-disclosure">These are illustrative product categories, not actual offers or endorsements. Manufacturer listings, affiliate commissions, product images and supplier checkout links will be added only when permitted and verified.</p></section><dialog class="catalog-dialog" aria-labelledby="product-detail-title"><div class="catalog-dialog-head"><span class="catalog-sample">CATEGORY PREVIEW</span><button type="button" class="catalog-close" aria-label="Close product details">✕</button></div><div class="catalog-dialog-symbol" aria-hidden="true"></div><h2 id="product-detail-title"></h2><p class="catalog-dialog-category"></p><p class="catalog-dialog-desc"></p><h3>What to look for</h3><p class="catalog-dialog-help">When we add approved supplier listings, this area can include manufacturer specifications, compatibility notes, tutorials and a clearly identified link to the supplier.</p><p class="catalog-dialog-status">No seller or checkout is available in this preview.</p><button type="button" class="button primary catalog-done">Back to catalog</button></dialog>`;
  const query=root.querySelector('#catalog-query');
  const sort=root.querySelector('#catalog-sort');
  const filters=root.querySelector('.catalog-categories');
  const grid=root.querySelector('#catalog-grid');
  const count=root.querySelector('#catalog-result-count');
  const empty=root.querySelector('#catalog-empty');
  const modal=root.querySelector('.catalog-dialog');
  const clean=text=>String(text||'').toLowerCase().normalize('NFKD').trim();
  function makeElement(tag,className,text){const el=document.createElement(tag);if(className)el.className=className;if(text!==undefined)el.textContent=text;return el;}
  function showItem(item){
    modal.querySelector('.catalog-dialog-symbol').textContent=item.symbol;
    modal.querySelector('#product-detail-title').textContent=item.title;
    modal.querySelector('.catalog-dialog-category').textContent=item.category+' · '+item.tags.join(' · ');
    modal.querySelector('.catalog-dialog-desc').textContent=item.description;
    if(typeof modal.showModal==='function')modal.showModal();
  }
  function renderFilters(){
    filters.replaceChildren();
    categories.forEach(name=>{const b=makeElement('button','catalog-chip',name);b.type='button';b.setAttribute('aria-pressed',String(name===category));b.addEventListener('click',()=>{category=name;render();});filters.append(b);});
  }
  function render(){
    const q=clean(query.value);
    const found=data.filter(item=>(category==='All categories'||item.category===category)&&clean([item.title,item.category,...item.tags].join(' ')).includes(q));
    found.sort((a,b)=>sort.value==='za'?b.title.localeCompare(a.title):sort.value==='az'?a.title.localeCompare(b.title):a.category.localeCompare(b.category)||a.title.localeCompare(b.title));
    renderFilters();grid.replaceChildren();
    found.forEach(item=>{
      const article=makeElement('article','catalog-product');
      const artwork=makeElement('div','catalog-product-art');artwork.setAttribute('aria-hidden','true');artwork.textContent=item.symbol;
      const inner=makeElement('div','catalog-product-body');
      inner.append(makeElement('span','catalog-product-category',item.category));
      inner.append(makeElement('h3','',item.title));
      inner.append(makeElement('p','catalog-product-desc',item.description));
      const tags=makeElement('div','catalog-product-tags');item.tags.slice(0,2).forEach(tag=>tags.append(makeElement('span','catalog-tag',tag)));inner.append(tags);
      const foot=makeElement('div','catalog-product-footer');
      const status=makeElement('span','catalog-product-status','No live offer');
      const b=makeElement('button','catalog-detail-button','View details ↗');b.type='button';b.setAttribute('aria-label','View '+item.title+' details');b.addEventListener('click',()=>showItem(item));
      foot.append(status,b);inner.append(foot);article.append(artwork,inner);grid.append(article);
    });
    count.textContent=found.length+' of '+data.length+' sample listings shown';empty.hidden=found.length>0;
  }
  query.addEventListener('input',render);query.addEventListener('search',render);sort.addEventListener('change',render);
  root.querySelector('.catalog-reset').addEventListener('click',()=>{query.value='';category='All categories';sort.value='category';render();query.focus();});
  modal.querySelector('.catalog-close').addEventListener('click',()=>modal.close());
  modal.querySelector('.catalog-done').addEventListener('click',()=>modal.close());
  modal.addEventListener('click',e=>{if(e.target===modal)modal.close();});
  render();
})();
