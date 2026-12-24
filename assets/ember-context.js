/* Upper Harbour — contextual next steps after a HarbourScan, and the shared
   Ember Legal service configuration. Everything here runs in the browser.
   Answers are held in memory only: nothing is stored, put in a URL, or sent
   anywhere. Analytics receives two aggregate events with no answer content. */
(function(){
  var E='https://www.emberlegal.ca';
  /* One place for Ember's service names, addresses, published starting fees and turnaround. */
  var SVC={
    saas:{n:'SaaS and technology agreement review',u:'/services/saas-agreement-review',fee:'$1,500',turn:'Typically 2 business days'},
    review:{n:'Commercial contract review',u:'/services/contract-review',fee:'$1,250',turn:'Typically 2 business days'},
    dpa:{n:'Data processing agreement review',u:'/services/data-processing-and-sharing-agreements',fee:'$1,250',turn:'Typically 2 business days'},
    drafting:{n:'Commercial agreement drafting',u:'/services/contract-drafting',fee:'$1,750',turn:'Typically 3 business days'},
    negotiation:{n:'Commercial contract negotiation',u:'/services/contract-negotiation',fee:'$2,500',turn:'Turnaround set in the quote'},
    privacy:{n:'Privacy and data protection',u:'/services/privacy-and-data-protection'},
    pia:{n:'Privacy impact assessments',u:'/services/privacy-impact-assessments'},
    sovereignty:{n:'Data sovereignty and cross-border transfers',u:'/services/data-sovereignty-and-cross-border-transfers'},
    aivendor:{n:'AI vendor agreements',u:'/services/ai-vendor-agreements'},
    procurement:{n:'Technology procurement',u:'/services/technology-procurement'},
    practice:{n:'Privacy and technology services',u:'/practice/privacy-and-technology'},
    tech:{n:'Technology and software',u:'/industries/technology'},
    sha:{n:'Shareholders\u2019 agreements',u:'/services/shareholders-agreement'},
    packages:{n:'Software and technology agreements',u:'/pricing'},
    contact:{n:'Contact Ember Legal',u:'/contact'}
  };
  var QUOTE='Ember Legal will confirm the scope of the work and provide a quote before the engagement begins.';
  var FOOT='Fees are in Canadian dollars and exclude applicable taxes and disbursements. Turnaround begins once the engagement is confirmed and the necessary documents and instructions have been received.';
  var SCOPE='The starting fee covers the review of a single agreement. Reviewing the supplier agreements on which it depends is quoted separately.';
  var DEADLINE='If you are working to a particular deadline, include it in your enquiry so Ember Legal can confirm availability.';
  window.UH_EMBER={base:E,services:SVC,quote:QUOTE,footnote:FOOT,deadline:DEADLINE,scope:SCOPE};

  var root=document.getElementById('reviewReason'); if(!root) return;
  var PAGES='1password,asana,aws,bell-cloud,canva,clio,confluence,docusign,dropbox,estruxture,figma,freshbooks,genius-erp,github,google-workspace,hootsuite,hubspot,hypertec-cloud,jira,mailchimp,micrologic,microsoft-365,monday,notion,openai,opentext-sovereign-cloud,quickbooks,salesforce,servicenow,shopify,slack,telus-cloud,thinkon,trello,workday,zendesk,zoom'.split(',');

  var Q1={key:'reason',q:'What prompted your review?',note:'Tell us a little about what you\u2019re working on and we\u2019ll identify which findings are most relevant to you.',o:[
    ['purchasing','We\u2019re purchasing or renewing software.'],['existing','We\u2019re reviewing software we already use.'],['customer','A customer has asked about our data practices.'],['rfp','We\u2019re responding to a request for proposals.'],['ai','We\u2019re introducing AI into our business.'],['software','We\u2019re developing or selling software.'],['adviser','We\u2019re advising a client.'],['sale','We\u2019re preparing for an investment or sale.'],['general','We\u2019re conducting general research.']]};
  var Q2={
    purchasing:{q:'Where are you in the purchasing process?',o:[['comparing','We\u2019re comparing providers.'],['received','We\u2019ve received a proposed agreement.'],['negotiating','We\u2019re negotiating the terms.'],['renewal','Our existing agreement is coming up for renewal.'],['replacing','We\u2019re considering replacing our current provider.']]},
    existing:{q:'What has prompted the review?',o:[['internal','We\u2019re conducting an internal privacy or compliance review.'],['changed','Our software provider has changed its terms or ownership.'],['pia','We\u2019ve been asked to complete a privacy assessment.'],['stored','We\u2019re concerned about where our information is stored or accessed.'],['precaution','We\u2019re reviewing our arrangements as a precaution.']]},
    customer:{q:'What has the customer asked you to provide?',o:[['questionnaire','Answers to a privacy or security questionnaire.'],['dpa','A data processing agreement.'],['residency','A commitment concerning where information is stored or processed.'],['amendments','Changes to our existing agreement.'],['procurement','Confirmation that we meet their procurement requirements.'],['none','We haven\u2019t received specific requirements yet.']]},
    rfp:{q:'What stage have you reached?',o:[['deciding','We\u2019re deciding whether we can meet the requirements.'],['preparing','We\u2019re preparing our submission.'],['documentation','We\u2019ve been asked to provide additional documentation.'],['contract','We\u2019ve received the proposed contract.'],['negotiating','We\u2019ve been selected and are negotiating the agreement.']]},
    ai:{q:'How do you intend to use AI?',o:[['employees','Employees will use commercially available AI tools.'],['product','We\u2019re purchasing an AI product for the business.'],['processing','We\u2019ll be processing customer or client information.'],['incorporating','We\u2019re incorporating AI into a product or service we sell.'],['policy','We\u2019re developing an internal policy governing employee use.'],['exploring','We\u2019re still exploring the available options.']]},
    software:{q:'What are you working towards?',o:[['launching','Launching a new software product.'],['standard','Preparing our standard customer agreements.'],['first','Signing our first substantial customer.'],['enterprise','Negotiating with an enterprise or institutional customer.'],['privacy','Responding to customer privacy requirements.'],['owner','Bringing in a co-founder or investor.'],['sale','Preparing the company for a potential sale.']]},
    adviser:{q:'What type of assistance are you providing?',o:[['it','IT consulting or managed technology services.'],['security','Cybersecurity or privacy consulting.'],['dev','Software development or implementation.'],['accounting','Accounting or business advisory services.'],['legal','Legal services.'],['other','Other professional services.']]},
    sale:{q:'What is currently underway?',o:[['capital','We\u2019re considering raising capital.'],['potential','We\u2019re preparing for a potential sale.'],['dd','We\u2019ve received a due diligence request.'],['financing','We\u2019re negotiating a financing or investment.'],['transaction','We\u2019re negotiating the purchase or sale of a business.']]}
  };
  var QX={
    ai:{q:'Has the project been approved or is an agreement under consideration?',o:[['received','We\u2019ve received an agreement.'],['implementing','We\u2019re preparing to implement the technology.'],['evaluating','We\u2019re still evaluating the proposal.']]},
    adviser:{q:'Is there a particular client matter involved?',o:[['active','Yes, we\u2019re assisting with an active engagement.'],['proposal','We\u2019re preparing a proposal for a client.'],['resources','We\u2019re evaluating resources for future client work.']]}
  };
  var QA={q:'Do you already have an agreement to review?',o:[['received','Yes, we have received one.'],['prepare','We need one prepared.'],['negotiating','We\u2019re negotiating an existing agreement.'],['unsure','We\u2019re not sure yet.']]};
  var QO={q:'Who is joining the business?',o:[['cofounder','A co-founder.'],['investor','An investor.']]};
  var QT={q:'When do you need to have this resolved?',o:[['days','Within the next few days.'],['weeks','Within two weeks.'],['month','Within a month.'],['later','More than a month from now.'],['none','There is no fixed deadline.']]};

  var UHV=['Upper Harbour assists suppliers in establishing where their products store and process information and preparing the supporting documentation requested by purchasers.','Procurement and vendor services','/vendors'];
  var UHI=['The Canadian Technology Sovereignty Index contains information on the ownership, jurisdiction and available hosting arrangements of individual software products.','Explore the Sovereignty Index','/tools'];
  var UHA=['Upper Harbour provides research and supporting documentation for professional advisers undertaking technology assessments on behalf of their clients.','Research and advisory services','/pricing#advisers'];
  var C={
    c41:{h:'Reviewing your software agreement',p:['A provider may offer Canadian data storage without committing to it in your agreement. The availability of a Canadian hosting region also tells you relatively little about where information is processed, backed up or accessed by support personnel.','The order form, subscription agreement and data processing terms should be considered together.'],m:['Which categories of information are covered by the provider\u2019s storage commitments.','Whether the provider can change its hosting arrangements or appoint additional subcontractors.','What happens to your information when the agreement ends.'],e:'Ember Legal reviews software agreements and advises purchasers on proposed changes to their terms.'},
    c41c:{h:'Comparing software providers',p:['A provider may offer Canadian data storage on some subscription plans and not others. The availability of a Canadian hosting region also tells you relatively little about where information is processed, backed up or accessed by support personnel.'],m:['Which subscription plans include the hosting arrangements you require.','Who owns each provider and where it is headquartered.','What each provider publishes about processing, backups and support access.'],e:''},
    c42:{h:'Reviewing your existing arrangements',p:['The circumstances in which you use a product may have changed considerably since you acquired it. Your organization may now collect additional information, use new features or rely on integrations that were never considered when the original agreement was signed.'],m:['The information employees and customers enter into each product.','Which providers and subcontractors can access that information.','Whether the arrangements are consistent with your existing policies and agreements.'],e:'Ember Legal advises businesses on their privacy obligations and the arrangements governing the collection, use and disclosure of personal information.'},
    c43:{h:'What have you agreed to provide?',p:['A customer may ask you to confirm that its information will remain in Canada, that subcontractors will be subject to particular restrictions or that you will report a security incident within a specified period.','Your ability to fulfil those commitments may depend on the arrangements you have with your own software providers.'],m:['Whether your providers offer the same commitments your customer is requesting.','Whether their reporting deadlines allow you to meet your own.','Whether your customer agreement permits the use of your existing subcontractors and software providers.'],e:'Ember Legal reviews customer agreements alongside the supplier arrangements on which businesses depend.'},
    c44:{h:'The proposed data processing arrangements',p:['A data processing agreement generally addresses how personal information may be handled, the circumstances in which it may be disclosed to other providers and the responsibilities of each party if something goes wrong.','Those provisions should reflect how the service actually operates.'],m:['The purposes for which information may be used.','Restrictions on subcontracting and international transfers.','Responsibilities for security incidents, retention and deletion.'],e:'Ember Legal reviews proposed data processing agreements and advises on amendments to their terms.'},
    c45:{h:'Reviewing the proposed procurement terms',p:['A representation made in a procurement response may subsequently form part of the contract. Requirements concerning Canadian data residency, subcontractors, security incidents and access to information deserve particular attention where you rely on third-party software.'],m:['Which requirements are mandatory and which permit alternative arrangements.','Whether your proposed solution depends on commitments from other providers.','Whether the proposed contract incorporates your submission or supporting documentation.'],e:'Ember Legal advises suppliers on the commercial and privacy provisions of procurement documents and proposed agreements.'},
    c46:{h:'How will your information be used?',p:['An AI provider\u2019s treatment of prompts, uploaded documents and generated material may vary across products, subscription plans and account settings. Its terms may also distinguish between providing the service, improving the product and training its models.'],m:['Whether employees will submit personal or confidential information.','How long the provider retains submitted information.','Whether the provider may use that information for other purposes.'],e:'Ember Legal advises businesses purchasing AI products and reviewing the terms governing their use.'},
    c47:{h:'Preparing to sell your software',p:['A prospective customer may want to know where its information will be stored. It may also want to establish who owns the resulting work, what happens if the service becomes unavailable and who bears the cost of a security incident.','The answers to those questions will depend in considerable part on your commercial agreements.'],m:['Ownership of the software and contributions made by employees and contractors.','The terms on which customers can access and use the product.','The relationship between your customer commitments and your supplier agreements.'],e:'Ember Legal prepares subscription agreements, master services agreements, licensing arrangements and related commercial documentation for technology companies.'},
    c47b:{h:'Bringing another owner into the business',p:['The admission of a new shareholder raises questions about the value of the business, the ownership of its intellectual property, the respective contributions of its founders and the circumstances in which either of them may leave.'],m:[],e:'Ember Legal assists founders with share ownership, shareholders\u2019 agreements and the corporate documentation required to put those arrangements in place.'},
    c48:{h:'Technology and privacy due diligence',p:['A prospective investor or purchaser may want to establish who owns the company\u2019s intellectual property, whether its software licences will continue following the transaction and what obligations it has undertaken in relation to customer information.','These enquiries often extend to arrangements made considerably earlier in the life of the business.'],m:['Intellectual property created by founders, employees and independent contractors.','Assignment and change-of-control provisions in material agreements.','Corporate records and agreements governing ownership of the company.'],e:'Ember Legal assists business owners with corporate and commercial matters in preparation for an investment or sale.'},
    c49:{h:'Assisting a client',p:['Upper Harbour\u2019s research can assist professional advisers in establishing who owns a technology provider, where information is handled and what arrangements are available to Canadian customers.'],m:[],e:'Where an engagement also raises questions about contractual obligations, privacy legislation or the allocation of responsibility between suppliers and customers, Ember Legal can provide legal advice in connection with the project.'},
    c410:{h:'Further research',p:[],m:[],e:''}
  };

  /* Routing. mode: general (Upper Harbour only), prelim (discreet service link), active (service, fee where published, timing). */
  function route(s){
    var r=s.reason,b=s.sub,x=s.extra,a=s.agree;
    function R(c,svc,mode,o){o=o||{};o.c=c;o.svc=svc;o.mode=mode;return o}
    if(r==='general') return R('c410',null,'general',{uh:UHI,uh2:['Read the research','/research']});
    if(r==='purchasing'){
      if(b==='comparing') return R('c41c',null,'general',{uh:['Compare the ownership, jurisdiction and available hosting arrangements of other products in the Sovereignty Index.','Compare software providers','/tools']});
      if(b==='negotiating') return R('c41','negotiation','active',{fee:1,cta:'Request a quote'});
      if(b==='replacing') return R('c41','procurement','prelim',{e:'Ember Legal advises businesses on the purchase of technology and the terms on which their information will be handled.'});
      return R('c41','saas','active',{fee:1,cta:'Request a contract review'});
    }
    if(r==='existing'){
      if(b==='changed') return R('c42','review','active',{fee:1,cta:'Request a contract review',e:'Ember Legal advises businesses reviewing their contractual arrangements following a change in a provider\u2019s ownership or terms.'});
      if(b==='pia') return R('c42','pia','active',{e:'Ember Legal assists organizations undertaking privacy impact assessments in connection with new and existing technology arrangements.'});
      if(b==='stored') return R('c42','sovereignty','prelim');
      if(b==='precaution') return R('c42',null,'general',{uh:UHI});
      return R('c42','privacy','prelim');
    }
    if(r==='customer'){
      if(b==='questionnaire') return R('c43','privacy','active',{e:C.c42.e});
      if(b==='dpa'){
        if(a==='received') return R('c44','dpa','active',{fee:1,cta:'Request a contract review'});
        if(a==='prepare') return R('c44','dpa','active',{label:'Discuss the preparation of an agreement',name:'Data processing and sharing agreements',e:'Ember Legal prepares data processing and sharing agreements tailored to the services a business provides and the information it handles.'});
        if(a==='negotiating') return R('c44','negotiation','active',{fee:1});
        return R('c44','dpa','prelim',{name:'Data processing and sharing agreements'});
      }
      if(b==='residency') return R('c43','review','active',{cta:'Discuss your customer agreement'});
      if(b==='amendments') return R('c43','negotiation','active',{fee:1,cta:'Discuss your customer agreement'});
      return R('c43',null,'general',{uh:UHV});
    }
    if(r==='rfp'){
      if(b==='preparing') return R('c45','review','active',{cta:'Discuss your procurement agreement'});
      if(b==='contract') return R('c45','contact','active',{label:'Discuss the proposed agreement',cta:'Discuss your procurement agreement'});
      if(b==='negotiating') return R('c45','negotiation','active',{cta:'Discuss your procurement agreement'});
      return R('c45',null,'general',{uh:UHV});
    }
    if(r==='ai'){
      if(b==='exploring') return R('c46',null,'general',{uh:UHI,uh2:['Read the research','/research']});
      var mode=x==='evaluating'?'prelim':'active';
      if(b==='product') return R('c46','aivendor',mode);
      if(b==='processing') return R('c46','pia',mode,{e:'Ember Legal assists businesses assessing the privacy implications of introducing AI into their operations.'});
      if(b==='incorporating') return R('c46','tech',mode,{e:'Ember Legal advises technology companies on the preparation and negotiation of their commercial agreements.'});
      return R('c46','practice',mode,{e:'Ember Legal advises businesses on the acquisition and use of AI products, including the treatment of confidential and personal information.'});
    }
    if(r==='software'){
      if(b==='standard') return R('c47','drafting','active',{fee:1,pkg:1});
      if(b==='first'){
        if(a==='received') return R('c47','review','active',{fee:1,cta:'Request a contract review',e:'Ember Legal reviews customer agreements alongside the supplier arrangements on which technology companies depend.'});
        if(a==='prepare') return R('c47','drafting','active',{fee:1,pkg:1});
        if(a==='negotiating') return R('c47','negotiation','active',{fee:1,e:'Ember Legal advises technology companies on the preparation and negotiation of these agreements.'});
        return R('c47','tech','prelim',{e:'Ember Legal advises technology companies on the preparation and negotiation of these agreements.'});
      }
      if(b==='enterprise') return R('c47','negotiation','active',{fee:1,e:'Ember Legal advises technology companies on the preparation and negotiation of these agreements.'});
      if(b==='privacy') return R('c43','privacy','active',{e:C.c42.e});
      if(b==='owner') return a==='investor'?R('c48','contact','active',{label:'Discuss a corporate enquiry',cta:'Discuss your transaction'}):R('c47b','sha','active',{cta:'Discuss a shareholders\u2019 agreement'});
      if(b==='sale') return R('c48','contact','active',{label:'Discuss a proposed transaction',cta:'Discuss your transaction'});
      return R('c47','tech','prelim',{e:'Ember Legal advises technology companies on the preparation and negotiation of these agreements.'});
    }
    if(r==='adviser'){
      if(x==='active') return R('c49','contact','active',{label:'Discuss a client matter with Ember Legal',cta:'Discuss a client matter',print:1});
      return R('c49',null,'general',{uh:UHA,print:1});
    }
    if(r==='sale'){
      var act=(b==='dd'||b==='financing'||b==='transaction');
      return R('c48','contact',act?'active':'prelim',{label:'Discuss a proposed transaction',cta:'Discuss your transaction'});
    }
    return null;
  }
  /* Which question, if any, is still needed. */
  function pending(s){
    if(!s.reason) return null;
    if(s.reason==='general') return null;
    if(!s.sub) return ['sub',Q2[s.reason]];
    if(s.reason==='ai'&&s.sub!=='exploring'&&!s.extra) return ['extra',QX.ai];
    if(s.reason==='adviser'&&!s.extra) return ['extra',QX.adviser];
    if(!s.agree){
      if((s.reason==='customer'&&s.sub==='dpa')||(s.reason==='software'&&s.sub==='first')) return ['agree',QA];
      if(s.reason==='software'&&s.sub==='owner') return ['agree',QO];
    }
    var r=route(s);
    if(r&&r.mode==='active'&&r.svc&&!s.timing) return ['timing',QT];
    return null;
  }

  /* Findings drawn from the visitor's own scan: only what the Index records,
     only where relevant to the stated purpose, one sentence per kind of finding. */
  function findings(s,r){
    var tools=[]; try{tools=(typeof state!=='undefined'&&state.selectedTools)||[]}catch(e){}
    if(!tools.length||r.c==='c410'||r.c==='c47b') return [];
    function nm(t){var g=t.slug||String(t.name||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');return PAGES.indexOf(g)>=0?'<a href="/tools/'+g+'" style="color:var(--ice);border-bottom:1px solid var(--border-md);text-decoration:none">'+esc(t.name)+'</a>':esc(t.name)}
    function list(a){var n=a.slice(0,4).map(nm),more=a.length-n.length; if(more>0) return n.join(', ')+' and '+more+' other'+(more>1?'s':''); return n.length<2?n.join(''):n.slice(0,-1).join(', ')+' and '+n[n.length-1]}
    var G={ai:[],opt:[],foreign:[],unknown:[]};
    tools.forEach(function(t){
      var res=String(t.dataResidency||''),foreign=t.jurisdiction&&t.jurisdiction!=='Canada';
      if(t.category==='ai') G.ai.push(t);
      if(foreign&&(/canad|montr[e\u00e9]al|toronto|calgary|vancouver/i.test(res)||/\bCA\b/.test(res))) G.opt.push(t);
      else if(!res||/unknown|unclear|not (published|disclosed|confirmed)/i.test(res)) G.unknown.push(t);
      else if(foreign) G.foreign.push(t);
    });
    function many(a){return a.length>1}
    var S={
      ai:function(a){return 'Your assessment includes '+list(a)+'. Confirm which subscription and account settings govern the retention and use of information submitted to '+(many(a)?'each service':'the service')+'.'},
      opt:function(a){return list(a)+(many(a)?' offer':' offers')+' Canadian data residency under certain arrangements. Confirm whether the option is available under your subscription and whether it has been enabled for your organization.'},
      commit:function(a){return 'Your proposed commitment may depend on the arrangements available through '+list(a)+'. '+(many(a)?'Each provider\u2019s':'The provider\u2019s')+' published documentation and the terms of your subscription should be considered together.'},
      foreign:function(a){var c={};a.forEach(function(t){c[t.jurisdiction]=1});var k=Object.keys(c),where=k.length===1?(k[0]==='United States'?'the United States':k[0]):'other countries';return list(a)+(many(a)?' are owned by companies':' is owned by a company')+' headquartered in '+esc(where)+'. Ownership and the location of infrastructure are separate considerations when assessing who may have access to your information.'},
      unknown:function(a){return 'We have not identified sufficient public information to establish how '+list(a)+(many(a)?' handle':' handles')+' data location. You may need confirmation from the provider.'},
      depend:function(a){return 'Your assessment includes '+list(a)+'. A purchaser or investor may ask whether your agreements with these providers can be assigned or will continue following a change of control.'}
    };
    var all=G.opt.concat(G.foreign),plan;
    if(r.c==='c48') return tools.length?[S.depend(tools)]:[];
    if(r.c==='c46') return G.ai.length?[S.ai(G.ai)]:[];
    if(r.c==='c49') plan=[['unknown',G.unknown],['opt',G.opt],['foreign',G.foreign]];
    else if(r.c==='c43'||r.c==='c44'||r.c==='c45'||r.c==='c47') plan=[['commit',G.foreign],['opt',G.opt],['unknown',G.unknown]];
    else plan=[['opt',G.opt],['foreign',G.foreign],['unknown',G.unknown]];
    return plan.filter(function(x){return x[1].length}).slice(0,3).map(function(x){return S[x[0]](x[1])});
  }

  function esc(x){return String(x).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  var TL='color:var(--teal);text-decoration:none;border-bottom:1px solid rgba(61,181,163,0.3);font-weight:600';
  var P='font-size:14px;color:var(--slate);line-height:1.7;margin:0 0 12px';
  function ember(u,label,cls){return '<a href="'+E+u+'" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" data-ember="1"'+(cls?' class="'+cls+'" style="text-decoration:none"':' style="'+TL+'"')+'>'+label+' \u2192</a>'}
  var LBL={reason:'Purpose',sub:'Current stage',extra:'Circumstances',agree:'Agreement',timing:'Deadline'},editing=null;
  function small(){return window.matchMedia&&window.matchMedia('(max-width:640px)').matches}
  function ask(key,def,cur,note){
    if(cur&&small()&&editing!==key){var lab='';def.o.forEach(function(o){if(o[0]===cur)lab=o[1]});return '<div style="margin:0 0 14px"><div style="font-size:12px;font-weight:700;color:var(--ice);margin-bottom:2px">'+LBL[key]+'</div><div style="font-size:14px;color:var(--slate);line-height:1.5">'+lab.replace(/\.$/,'')+' \u00b7 <button type="button" data-edit="'+key+'" style="background:none;border:0;padding:0;font:inherit;color:var(--teal);cursor:pointer;border-bottom:1px solid rgba(61,181,163,0.3)">Edit</button></div></div>'}
    return '<div style="margin:0 0 26px"><h3 style="font-size:'+(key==='reason'?'20':'16')+'px;font-weight:700;color:var(--ice);margin:0 0 8px">'+def.q+'</h3>'+(note?'<p style="'+P+';margin-bottom:16px">'+note+'</p>':'')+'<div role="group" aria-label="'+esc(def.q)+'" style="display:flex;flex-wrap:wrap;gap:10px;margin-top:12px">'+def.o.map(function(o){var on=cur===o[0];return '<button type="button" class="btn btn-secondary" data-k="'+key+'" data-v="'+o[0]+'" aria-pressed="'+on+'" style="padding:10px 16px;font-size:13px;text-align:left;'+(on?'border-color:var(--teal);color:var(--ice)':'')+'">'+o[1]+'</button>'}).join('')+'</div></div>';
  }
  function result(s){
    var r=route(s),c=C[r.c],h='<div id="uhResult" style="border-top:1px solid var(--border-md);padding-top:26px"><h3 style="font-size:18px;font-weight:700;color:var(--ice);margin:0 0 12px">'+c.h+'</h3>';
    c.p.forEach(function(x){h+='<p style="'+P+'">'+x+'</p>'});
    if(c.m.length) h+='<p style="'+P+';color:var(--ice);font-weight:700;margin-top:18px">Matters worth examining</p><ul style="margin:0 0 16px;padding-left:20px">'+c.m.map(function(x){return '<li style="font-size:14px;color:var(--slate);line-height:1.7;margin-bottom:6px">'+x+'</li>'}).join('')+'</ul>';
    var f=findings(s,r);
    if(f.length) h+='<p style="'+P+';color:var(--ice);font-weight:700;margin-top:18px">From your assessment</p><ul style="margin:0 0 16px;padding-left:20px">'+f.map(function(x){return '<li style="font-size:14px;color:var(--slate);line-height:1.7;margin-bottom:6px">'+x+'</li>'}).join('')+'</ul>';
    if(!r.svc){
      h+='<p style="'+P+'">'+r.uh[0]+'</p><p style="font-size:14px;margin:4px 0 0"><a href="'+r.uh[2]+'" style="'+TL+'">'+r.uh[1]+' \u2192</a>'+(r.uh2?' &nbsp;&middot;&nbsp; <a href="'+r.uh2[1]+'" style="'+TL+'">'+r.uh2[0]+' \u2192</a>':'')+'</p>';
    } else {
      var v=SVC[r.svc],name=r.name||v.n,soon=(s.timing==='days'||s.timing==='weeks');
      h+='<p style="'+P+'">'+(r.e||c.e)+'</p>';
      if(r.mode==='prelim'){ h+='<p style="font-size:14px;margin:4px 0 0">'+ember(v.u,r.label||name)+'</p>'; }
      else {
        if(r.svc!=='contact') h+='<p style="font-size:15px;font-weight:700;color:var(--ice);margin:16px 0 4px">'+name+'</p>';
        if(r.fee&&v.fee) h+='<p style="'+P+'">From '+v.fee+' \u00b7 '+v.turn+'</p>'+(r.svc==='review'?'<p style="'+P+'">'+SCOPE+'</p>':''); else h+='<p style="'+P+'">'+QUOTE+'</p>';
        if(r.pkg) h+='<p style="'+P+'">Ember Legal also offers a package for software companies requiring several related commercial and technology agreements. '+ember(SVC.packages.u,SVC.packages.n)+'</p>';
        if(soon){ h+='<p style="'+P+'">'+DEADLINE+'</p><p style="margin:14px 0 0">'+ember('/contact',r.cta||'Request a quote','btn btn-primary')+'</p>'+(r.svc!=='contact'?'<p style="font-size:14px;margin:14px 0 0">'+ember(v.u,'View the service')+'</p>':''); }
        else h+='<p style="font-size:14px;margin:4px 0 0">'+ember(v.u,r.label||(r.fee&&v.fee?'View the service':name))+'</p>';
        if(r.fee&&v.fee) h+='<p style="font-size:12px;color:var(--muted);line-height:1.6;margin:18px 0 0">'+FOOT+'</p>';
      }
    }
    if(r.print) h+='<p style="font-size:13px;margin:18px 0 0"><a href="#" id="uhPrint" style="color:var(--slate);border-bottom:1px solid var(--border-md);text-decoration:none">Print or save the assessment for your client</a></p>';
    return h+'</div>';
  }
  var s={},engaged=false;
  function render(){
    var h=ask('reason',Q1,s.reason,Q1.note);
    if(s.reason&&s.reason!=='general'){
      h+=ask('sub',Q2[s.reason],s.sub);
      if(s.sub){
        if(s.reason==='ai'&&s.sub!=='exploring') h+=ask('extra',QX.ai,s.extra);
        if(s.reason==='adviser') h+=ask('extra',QX.adviser,s.extra);
        var needX=(s.reason==='ai'&&s.sub!=='exploring')||s.reason==='adviser';
        if(!needX||s.extra){
          if((s.reason==='customer'&&s.sub==='dpa')||(s.reason==='software'&&s.sub==='first')) h+=ask('agree',QA,s.agree);
          if(s.reason==='software'&&s.sub==='owner') h+=ask('agree',QO,s.agree);
          var p=pending(s);
          if(s.timing||(p&&p[0]==='timing')) h+=ask('timing',QT,s.timing);
        }
      }
    }
    if(s.reason&&!pending(s)) h+=result(s);
    root.innerHTML=h;
  }
  var ORDER=['reason','sub','extra','agree','timing'];
  root.addEventListener('click',function(ev){
    var ed=ev.target.closest('button[data-edit]');
    if(ed){editing=ed.getAttribute('data-edit');render();var fb=root.querySelector('button[data-k="'+editing+'"]');if(fb)fb.focus();return}
    var b=ev.target.closest('button[data-k]');
    if(b){editing=null;
      var k=b.getAttribute('data-k'),v=b.getAttribute('data-v');
      s[k]=v; for(var i=ORDER.indexOf(k)+1;i<ORDER.length;i++) delete s[ORDER[i]];
      if(!engaged){engaged=true; if(typeof gtag==='function') gtag('event','harbourscan_context_engaged',{reason:s.reason});}
      render();
      var n=root.querySelector('button[data-k="'+k+'"][data-v="'+v+'"]'); if(n) n.focus();
      return;
    }
    if(ev.target.closest('a[data-ember]')){ if(typeof gtag==='function') gtag('event','ember_click',{placement:'harbourscan'}); return; }
    if(ev.target.id==='uhPrint'){ ev.preventDefault(); document.body.classList.add('uh-print-research'); window.print(); document.body.classList.remove('uh-print-research'); }
  });
  render();
  window.UH_CONTEXT={route:route,pending:pending};
})();
