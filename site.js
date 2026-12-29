const projects=[
  {
    category:'Python Development',art:4,title:'Payroll Management System',
    summary:'A payroll tool for tracking attendance, calculating take-home pay, and preparing monthly salary reports.',
    tools:['Python','MySQL','Pandas'],
    question:'How can an employee trace a payslip total back to individual entries?',
    features:['Store employee details and attendance by pay period in MySQL.','Calculate gross pay from base pay and bonuses, then subtract deductions.','Export a monthly payroll summary to CSV or Excel.'],
    example:'A base salary of ₹30,000 plus a ₹2,000 bonus and ₹1,500 in deductions gives ₹30,500 in take-home pay.'
  },
  {
    category:'Python Development',art:5,title:'Inventory Management System',
    summary:'An inventory API for managing products, recording purchases and sales, and flagging low stock.',
    tools:['Python','MySQL','FastAPI','OOP'],
    question:'How can a shop keep its stock count accurate after every sale?',
    features:['Model products, suppliers, and stock movements as Python classes.','Use FastAPI endpoints to add, update, search, and remove products.','Record purchases and sales in MySQL and reject sales that exceed the available quantity.'],
    example:'With ten units in stock, a sale of eight leaves two. A reorder threshold of three triggers an alert. A second request for three units must leave the balance unchanged.'
  },
  {
    category:'Data Analytics',art:1,title:'Payroll Analytics Pipeline',
    summary:'Salary validation, monthly payroll costs, and comparisons of pay across departments.',
    tools:['Python','Pandas','NumPy','Matplotlib'],
    question:'How much does each department spend on payroll, and what does the average salary hide?',
    features:['Check for duplicate records, missing values, and inconsistent salary fields.','Calculate gross and net pay and summarise costs by month and department.','Compare salary ranges and plot the distribution for each department.'],
    example:'Two departments can have the same average salary even when one has a much wider pay range. A distribution plot makes that difference visible.'
  },
  {
    category:'Data Analytics',art:3,title:'E-commerce Customer & Revenue Analytics',
    summary:'A breakdown of customer purchases, repeat orders, and revenue by product category and region.',
    tools:['SQL','Python','Excel','Power BI'],
    question:'Which products and regions drive revenue, and how often do customers return?',
    features:['Check for duplicate transactions and missing customer IDs.','Group purchases by customer, region, and product category in SQL.','Compare sales trends and repeat purchases in Power BI.'],
    example:'If 25 of 100 distinct customers place at least two orders during a quarter, the repeat customer rate for that quarter is 25%.'
  },
  {
    category:'Data Analytics',art:6,title:'Financial Sales & Profitability Analysis',
    summary:'A comparison of revenue, costs, discounts, and profit margins across products and customer segments.',
    tools:['Excel','SQL','Power BI'],
    question:'When sales increase, does profit grow at the same rate?',
    features:['Calculate net sales after discounts and deduct product costs.','Compare monthly profit and margin by product and segment.','Identify products with rising revenue and shrinking margins.'],
    example:'At ₹1,000 in net sales and ₹800 in costs, profit is ₹200 and the margin is 20%. A ₹100 discount reduces the margin to 11.1% if costs stay fixed.'
  },
  {
    category:'Machine Learning',art:2,title:'House Price Prediction',
    repo:'https://github.com/SatishReddyMedagum/House_Price_Prediction',demo:'https://housepriceprediction-amsssa7qeigeylkn5zqlfn.streamlit.app/',
    summary:'An estimate of property prices based on floor area, rooms, parking, age, and number of floors.',
    tools:['Python','Pandas','Linear regression'],
    question:'How accurately can property features explain sale prices?',
    features:['Clean property records and prepare six input features.','Fit a linear regression model and compare predicted prices with actual sales.','Inspect residuals and evaluate the model with MAE, RMSE, and R².'],
    example:'A predicted price of ₹48 lakh for a home sold at ₹50 lakh gives an absolute error of ₹2 lakh.'
  },
  {
    category:'Machine Learning',art:7,title:'Student Pass Prediction',
    repo:'https://github.com/SatishReddyMedagum/Student_Pass_Prediction',demo:'https://studentpassprediction-nqdqctcnnpw6vbmzhjgg67.streamlit.app/',
    summary:'A classification model that uses study hours, attendance, prior scores, and assignment completion.',
    tools:['Python','Logistic regression'],
    question:'How well do study habits and prior results predict exam outcomes?',
    features:['Prepare four inputs from student records.','Use logistic regression to estimate the probability of passing.','Compare accuracy, precision, recall, and F1 score to understand classification errors.'],
    example:'With a decision threshold of 0.5, a probability of 0.7 maps to the pass class. Changing the threshold changes which predictions count as a pass.'
  },
  {
    category:'Machine Learning',art:0,title:'E-commerce Customer Segmentation',
    repo:'https://github.com/SatishReddyMedagum/E-commerce-Customer-Segmentation',demo:'https://e-commerce-customer-segmentation-hnpxwoxmxzixopnl9tclwv.streamlit.app/',
    summary:'Customer grouping based on similarities across five features, with outlier handling and scaling.',
    tools:['Python','Pandas','scikit-learn','K-Means'],
    question:'Which customers share similar patterns across the five features?',
    features:['Remove duplicates and incomplete rows, then cap extreme values using the interquartile range.','Scale the five features with RobustScaler so large values do not dominate distances.','Use the elbow method to choose the number of groups and evaluate separation with the silhouette score.'],
    example:'A feature measured in thousands of rupees can outweigh a count measured in single digits. Scaling lets both features contribute to the grouping.'
  }
];
const cards=document.querySelector('#cards'),modal=document.querySelector('dialog');
function tags(p){return '<div class="tags">'+p.tools.map(t=>'<span>'+t+'</span>').join('')+'</div>'}
projects.forEach(p=>{
  const card=document.createElement('article');card.className='card';
  const line='<span class="category">'+p.category+'</span>';
  card.innerHTML='<div class="cover" aria-hidden="true"><canvas data-art="'+p.art+'"></canvas></div><div class="info">'+line+'<h3>'+p.title+'</h3><p>'+p.summary+'</p>'+tags(p)+'<button aria-label="View details for '+p.title+'">View details</button></div>';
  const resources=p.repo ? `<div class="resources"><a href="${p.repo}" target="_blank" rel="noopener">GitHub ↗</a><a href="${p.demo}" target="_blank" rel="noopener">Live Demo ↗</a></div>` : '';
  if(resources) card.querySelector('.info').insertAdjacentHTML('beforeend',resources);
  cards.appendChild(card);covers.observe(card.querySelector('canvas'));
  card.querySelector('button').onclick=()=>{
    document.querySelector('#study').innerHTML=line+'<h2 id="title">'+p.title+'</h2>'+tags(p)+'<h3>Question</h3><p>'+p.question+'</p><h3>Key features</h3><ul>'+p.features.map(f=>'<li>'+f+'</li>').join('')+'</ul><h3>Example</h3><p>'+p.example+'</p>'+resources;
    modal.showModal();modal.scrollTop=0
  }
});
const filters=document.querySelectorAll('.filter button');
filters.forEach((button,n)=>button.onclick=()=>{
  filters.forEach(b=>b.setAttribute('aria-pressed',b===button));
  [...cards.children].forEach((card,i)=>card.hidden=n!==0&&projects[i].category!==button.textContent);
  locate()
});
document.querySelector('#close').onclick=()=>modal.close();
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
const menu=document.getElementById('menu'),nav=document.getElementById('nav');
function toggle(show){nav.classList.toggle('show',show);menu.setAttribute('aria-expanded',show)}
menu.onclick=()=>toggle(!nav.classList.contains('show'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('show')){toggle(false);menu.focus()}});
const links=[...nav.querySelectorAll('a')],sections=links.map(l=>document.querySelector(l.hash));
function locate(){
  let active=sections.findLastIndex(s=>s.getBoundingClientRect().top<=innerHeight*.35);
  if(scrollY+innerHeight>=document.documentElement.scrollHeight-3)active=sections.length-1;
  links.forEach((a,i)=>i===active?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
}
locate();addEventListener('scroll',locate,{passive:true});
const themeButton=document.getElementById('theme');
function setTheme(light){
  document.documentElement.dataset.theme=light?'light':'dark';
  themeButton.setAttribute('aria-label',light?'Switch to dark mode':'Switch to light mode');
  themeButton.querySelector('use').setAttribute('href',light?'#moon':'#sun');
  document.querySelector('meta[name="theme-color"]').content=light?'#ffffff':'#080b12';
}
setTheme(document.documentElement.dataset.theme==='light');
themeButton.onclick=()=>{
  setTheme(document.documentElement.dataset.theme!=='light');
  try{localStorage.setItem('msr-theme',document.documentElement.dataset.theme)}catch{}
};
const form=document.querySelector('#contactForm');
const notice=document.querySelector('#notice');
const submit=form.querySelector('button[type="submit"]');
const gmail=document.querySelector('#openGmail');
gmail.addEventListener('click',()=>{
  if(submit.disabled)return;
  const value=key=>form.elements.namedItem(key).value.trim();
  const signature=[value('name'),value('email')].filter(Boolean).join('\n');
  const body=[value('message'),signature].filter(Boolean).join('\n\n');
  const to=decodeURIComponent(new URL(form.action).pathname.slice(1));
  const url=new URL('https://mail.google.com/mail/');
  url.search=new URLSearchParams({view:'cm',fs:'1',to,su:value('subject'),body}).toString();
  window.open(url.href,'_blank','noopener,noreferrer');
});
form.addEventListener('input',event=>{
  event.target.setCustomValidity('');
  if(!submit.disabled) notice.textContent='';
});
form.addEventListener('submit',async event=>{
  event.preventDefault();
  if(submit.disabled || form.elements._honey.value)return;
  const fields=['name','email','subject','message'].map(key=>form.elements.namedItem(key));
  for(const field of fields){
    if(!field.value.trim()){
      field.setCustomValidity('Please fill out this field.');
      field.reportValidity();
      return;
    }
  }
  const data=new FormData(form);
  for(const field of fields)data.set(field.name,field.value.trim());
  data.set('_subject','Portfolio enquiry · '+data.get('subject'));
  const endpoint=new URL(form.action);
  endpoint.pathname='/ajax'+endpoint.pathname;
  submit.disabled=gmail.disabled=true;
  form.setAttribute('aria-busy','true');
  notice.textContent='Sending…';
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),18000);
  try{
    const response=await fetch(endpoint,{
      method:'POST',body:data,signal:controller.signal,
      headers:{Accept:'application/json'},credentials:'omit'
    });
    if(!response.ok)throw Error('Submission failed');
    const result=await response.json();
    if(/activat|confirm your email|verify your email/i.test(result.message||'')){
      notice.textContent='The contact form is awaiting email verification. Use Open Gmail to send your message.';
    }else if(result.success===true || result.success==='true'){
      if(fields.every(field=>field.value.trim()===data.get(field.name)))form.reset();
      notice.textContent='Message submitted. Thank you for getting in touch!';
    }else throw Error('Unconfirmed response');
  }catch{
    notice.textContent='Delivery could not be confirmed. Choose Open Gmail to use the same message.';
  }finally{
    clearTimeout(timeout);
    form.removeAttribute('aria-busy');
    submit.disabled=gmail.disabled=false;
  }
});
