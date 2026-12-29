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
  var QR={q:'Has the purchaser specified any of the following requirements?',o:[['storage','Canadian data storage.'],['processing','Canadian processing or support access.'],['ownership','Canadian ownership or control.'],['subcontractors','Restrictions on subcontractors.'],['docs','Privacy or security documentation.'],['unknown','We haven\u2019t established the requirements yet.']]};
  var QT={q:'When do you need to have this resolved?',o:[['days','Within the next few days.'],['weeks','Within two weeks.'],['month','Within a month.'],['later','More than a month from now.'],['none','There is no fixed deadline.']]};

  var UHV=['Upper Harbour assists suppliers in establishing where their products store and process information and preparing the supporting documentation requested by purchasers.','Procurement and vendor services','/vendors'];
  var UHI=['The Canadian Technology Sovereignty Index contains information on the ownership, jurisdiction and available hosting arrangements of individual software products.','Explore the Sovereignty Index','/tools'];
  var UHA=['Upper Harbour provides research and supporting documentation for professional advisers undertaking technology assessments on behalf of their clients.','Research and advisory services','/pricing#advisers'];
  var C={
    c41:{h:'Reviewing your software agreement',i:'The provider\u2019s published hosting arrangements and the commitments contained in your agreement may differ.',p:['A provider may offer Canadian data storage without committing to it in your agreement. The availability of a Canadian hosting region also tells you relatively little about where information is processed, backed up or accessed by support personnel.','The order form, subscription agreement and data processing terms should be considered together.'],m:['Which categories of information are covered by the provider\u2019s storage commitments.','Whether the provider can change its hosting arrangements or appoint additional subcontractors.','What happens to your information when the agreement ends.'],e:'Ember Legal reviews software agreements and advises purchasers on proposed changes to their terms.'},
    c41c:{h:'Comparing software providers',p:['The availability of Canadian hosting can depend on the product, subscription plan and arrangements selected by the customer.'],m:['Which subscription plans include the hosting arrangements you require.','Who owns each provider and where it is headquartered.','What each provider publishes about processing, backups and support access.'],e:''},
    c42:{h:'Reviewing your existing arrangements',p:['The circumstances in which you use a product may have changed considerably since you acquired it. Your organization may now collect additional information, use new features or rely on integrations that were never considered when the original agreement was signed.'],m:['The information employees and customers enter into each product.','Which providers and subcontractors can access that information.','Whether the arrangements are consistent with your existing policies and agreements.'],e:'Ember Legal advises businesses on their privacy obligations and the arrangements governing the collection, use and disclosure of personal information.'},
    c43:{h:'What have you agreed to provide?',p:['A customer may ask you to confirm that its information will remain in Canada, that subcontractors will be subject to particular restrictions or that you will report a security incident within a specified period.','Your ability to fulfil those commitments may depend on the arrangements you have with your own software providers.'],m:['Whether your providers offer the same commitments your customer is requesting.','Whether their reporting deadlines allow you to meet your own.','Whether your customer agreement permits the use of your existing subcontractors and software providers.'],e:'Ember Legal reviews customer agreements alongside the supplier arrangements on which businesses depend.'},
    c43r:{h:'Your proposed commitment to the customer',p:['Whether you can undertake to keep your customer\u2019s information in Canada depends in part on the arrangements available from the providers you use to deliver the service.'],m:['Whether your providers offer the same commitments your customer is requesting.','Whether their reporting deadlines allow you to meet your own.','Whether your customer agreement permits the use of your existing subcontractors and software providers.'],e:'Ember Legal reviews proposed customer commitments alongside the supplier agreements on which businesses depend.'},
    c44:{h:'The proposed data processing arrangements',p:['A data processing agreement generally addresses how personal information may be handled, the circumstances in which it may be disclosed to other providers and the responsibilities of each party if something goes wrong.','Those provisions should reflect how the service actually operates.'],m:['The purposes for which information may be used.','Restrictions on subcontracting and international transfers.','Responsibilities for security incidents, retention and deletion.'],e:'Ember Legal reviews proposed data processing agreements and advises on amendments to their terms.'},
    c45:{h:'Reviewing the proposed procurement terms',p:['A representation made in a procurement response may subsequently form part of the contract. Requirements concerning Canadian data residency, subcontractors, security incidents and access to information deserve particular attention where you rely on third-party software.'],m:['Which requirements are mandatory and which permit alternative arrangements.','Whether your proposed solution depends on commitments from other providers.','Whether the proposed contract incorporates your submission or supporting documentation.'],e:'Ember Legal advises suppliers on the commercial and privacy provisions of procurement documents and proposed agreements.'},
    c46:{h:'How will your information be used?',p:['An AI provider\u2019s treatment of prompts, uploaded documents and generated material may vary across products, subscription plans and account settings. Its terms may also distinguish between providing the service, improving the product and training its models.'],m:['Whether employees will submit personal or confidential information.','How long the provider retains submitted information.','Whether the provider may use that information for other purposes.'],e:'Ember Legal advises businesses purchasing AI products and reviewing the terms governing their use.'},
    c47:{h:'Preparing to sell your software',p:['A prospective customer may want to know where its information will be stored. It may also want to establish who owns the resulting work, what happens if the service becomes unavailable and who bears the cost of a security incident.','The answers to those questions will depend in considerable part on your commercial agreements.'],m:['Ownership of the software and contributions made by employees and contractors.','The terms on which customers can access and use the product.','The relationship between your customer commitments and your supplier agreements.'],e:'Ember Legal prepares subscription agreements, master services agreements, licensing arrangements and related commercial documentation for technology companies.'},
    c47b:{h:'Bringing another owner into the business',p:['The admission of a new shareholder raises questions about the value of the business, the ownership of its intellectual property, the respective contributions of its founders and the circumstances in which either of them may leave.'],m:[],e:'Ember Legal assists founders with share ownership, shareholders\u2019 agreements and the corporate documentation required to put those arrangements in place.'},
    c48:{h:'Technology and privacy due diligence',i:'A prospective purchaser may want to establish which elements of the company\u2019s technology it owns, which it licenses and whether its existing arrangements will continue following the transaction.',p:['A prospective investor or purchaser may want to establish who owns the company\u2019s intellectual property, whether its software licences will continue following the transaction and what obligations it has undertaken in relation to customer information.','These enquiries often extend to arrangements made considerably earlier in the life of the business.'],m:['Intellectual property created by founders, employees and independent contractors.','Assignment and change-of-control provisions in material agreements.','Corporate records and agreements governing ownership of the company.'],e:'Ember Legal assists business owners with corporate and commercial matters in preparation for an investment or sale.'},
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
      if(b==='residency') return R('c43r','review','active',{cta:'Discuss your customer agreement'});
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

  /* Findings drawn from the visitor's own scan. Approved wording; each appears only
     where the Index records the fact it depends on. Nothing here is inferred about
     the visitor's own agreement, plan or settings. */
  var NOTES={slack:{migrate:1}};            /* product-specific research already published on the product page */
  var INFRA={cloud_infrastructure:1,devops:1,integration:1,ai:1};
  var ACQ=[]; try{fetch('/acquisitions.json').then(function(r){return r.json()}).then(function(d){ACQ=(d&&d.acquisitions)||[]}).catch(function(){})}catch(e){}
  function findings(s,r){
    var tools=[]; try{tools=(typeof state!=='undefined'&&state.selectedTools)||[]}catch(e){}
    if(!tools.length) return [];
    var org={}; try{org=(typeof state!=='undefined'&&state.org)||{}}catch(e){}
    function sl(t){return t.slug||String(t.name||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}
    function nm(t){var g=sl(t);return PAGES.indexOf(g)>=0?'<a href="/tools/'+g+'" style="color:var(--ice);border-bottom:1px solid var(--border-md);text-decoration:none">'+esc(t.name)+'</a>':esc(t.name)}
    function join(n){return n.length<2?n.join(''):n.slice(0,-1).join(', ')+' and '+n[n.length-1]}
    var extra=[];
    function L(a){ if(a.length<=3) return join(a.map(nm)); extra.push(a.slice(3)); return a.slice(0,3).map(nm).join(', ')+' and '+(a.length-3)+' other'+(a.length-3>1?'s':'') }
    function pl(a,one,many){return a.length>1?many:one}
    function ca(res){return /canad|montr[e\u00e9]al|toronto|calgary|vancouver/i.test(res)||/\bCA\b/.test(res)}
    function vague(res){return !res||/^(various|global|multiple regions)$/i.test(res)||/unknown|unclear|not (published|disclosed|confirmed)/i.test(res)}
    var A={all:tools,foreign:[],opt:[],plan:[],noCA:[],unknown:[],multi:[],ai:[],infra:[],paged:[],acq:[]};
    tools.forEach(function(t){
      var res=String(t.dataResidency||''),foreign=t.jurisdiction&&t.jurisdiction!=='Canada';
      if(foreign) A.foreign.push(t);
      if(vague(res)) A.unknown.push(t);
      else if(foreign&&ca(res)){A.opt.push(t); if(/available|plan|enterprise|business|option|request/i.test(res)) A.plan.push(t)}
      else if(foreign) A.noCA.push(t);
      if(!vague(res)&&res.split('/').length>1) A.multi.push(t);
      if(t.category==='ai') A.ai.push(t);
      if(INFRA[t.category]) A.infra.push(t);
      if(PAGES.indexOf(sl(t))>=0) A.paged.push(t);
      ACQ.forEach(function(q){ if(String(q.target||'').toLowerCase()===String(t.name||'').toLowerCase()&&q.status==='completed'){var y=/\d{4}/.exec(q.date||'');A.acq.push({t:t,parent:String(q.acquirer||'').replace(/\s*\(.*\)\s*$/,''),year:y?y[0]:'',country:q.jurisdictionAfter||''})} });
    });
    var byParent={},group=null; tools.forEach(function(t){if(t.parent){(byParent[t.parent]=byParent[t.parent]||[]).push(t)}});
    Object.keys(byParent).forEach(function(k){if(byParent[k].length>=3&&(!group||byParent[k].length>group[1].length))group=[k,byParent[k]]});
    var infraGroup=null,ip={}; A.infra.forEach(function(t){if(t.parent){(ip[t.parent]=ip[t.parent]||[]).push(t)}}); Object.keys(ip).forEach(function(k){if(ip[k].length>=2)infraGroup=[k,ip[k]]});
    var juris={}; tools.forEach(function(t){if(t.jurisdiction)juris[t.jurisdiction]=1});
    var who=/health/i.test(org.industry||'')?'patient':'client';
    function f(t,x){return {t:t,x:x}}
    var D={
      A1:function(){return A.opt.length&&A.noCA.length?f('Canadian hosting',L(A.opt)+pl(A.opt,' offers',' offer')+' Canadian data residency under certain arrangements. '+L(A.noCA)+pl(A.noCA,' does',' do')+' not currently offer an equivalent Canadian hosting option. If domestic storage is a purchasing requirement, that distinction may narrow your shortlist.'):null},
      A2:function(){return A.plan.length?f('Subscription requirements','Canadian data residency is available for '+L(A.plan)+' only under certain subscription or configuration arrangements. Establish the applicable plan and its cost when comparing providers.'):null},
      A3:function(){return A.opt.length?f('Ownership and jurisdiction',L(A.opt)+pl(A.opt,' offers',' offer')+' Canadian data storage but '+pl(A.opt,'is owned by a company','are owned by companies')+' headquartered outside Canada. A purchasing requirement concerning Canadian ownership would need to be considered separately from one concerning the location of information.'):null},
      A4:function(){return A.unknown.length?f('Information to obtain from suppliers','We have not established where '+L(A.unknown)+pl(A.unknown,' processes',' process')+' all categories of customer information. If this is material to your decision, obtain written confirmation from the '+pl(A.unknown,'provider','providers')+' before finalizing your selection.'):null},
      B1:function(){return A.opt.length?f('Data residency commitments',L(A.opt)+pl(A.opt,' offers',' offer')+' Canadian data residency under certain arrangements. Check whether the proposed agreement expressly provides for that arrangement and identifies the categories of information it covers.'):null},
      B3:function(){return A.multi.length?f('Access from other jurisdictions','The delivery of '+L(A.multi)+' involves operations in more than one country. The proposed terms should be examined for restrictions on access to information by affiliated companies, support personnel and subcontractors.'):null},
      C1:function(){return A.opt.length?f('Available contractual commitments',L(A.opt)+' already '+pl(A.opt,'offers','offer')+' Canadian data residency to certain customers. If that arrangement is important to your organization, there may be an opportunity to have it expressly incorporated into the agreement.'):null},
      D1:function(){return A.opt.length?f('Available hosting arrangements',L(A.opt)+' currently '+pl(A.opt,'offers','offer')+' Canadian data residency under certain arrangements. A renewal provides an opportunity to establish whether those options are available under your existing subscription and on what terms.'):null},
      D2:function(){var q=A.acq[0];return q&&q.year?f('Changes in ownership',nm(q.t)+' was acquired by '+esc(q.parent)+' in '+q.year+'. If your organization began using the service before the acquisition, it may be worth establishing whether the contracting entity, applicable terms or arrangements for handling information have subsequently changed.'):null},
      D3:function(){var a=tools.filter(function(t){return (NOTES[sl(t)]||{}).migrate});return a.length?f('Existing records',L(a)+pl(a,' distinguishes',' distinguish')+' between newly created information and information already held when a different storage region is selected. Establish whether existing records would need to be migrated separately.'):null},
      E1:function(){return tools.length>1?f('Moving existing information','Your assessment includes '+L(tools)+'. Establish which records are held in each system, how they can be exported and whether replacing one provider will affect access to information held by another.'):null},
      E2:function(){return Object.keys(juris).length>1?f('Changes in data location','The providers included in your assessment have different arrangements concerning ownership and data location. Identify which categories of information would move to a different jurisdiction as part of the transition.'):null},
      F1:function(){var n=A.foreign.length;return n?f('Foreign ownership',(n===1?'One of the providers included in your assessment is controlled by a company':n+' of the providers included in your assessment are controlled by companies')+' headquartered outside Canada. Establish what information each receives, which entities can access it and the arrangements governing that access.'):null},
      F2:function(){return A.opt.length?f('Account configuration',L(A.opt)+pl(A.opt,' offers',' offer')+' Canadian data residency under certain arrangements. Your administrator may be able to confirm whether Canadian storage has been selected and which information is covered.'):null},
      F3:function(){return A.unknown.length?f('Incomplete provider information','We have been unable to establish the full processing arrangements for '+L(A.unknown)+' from publicly available information. '+pl(A.unknown,'This provider is a sensible starting point','These providers are sensible starting points')+' for further enquiries.'):null},
      F4:function(){return group?f('Common ownership',L(group[1])+' are ultimately owned by '+esc(group[0])+'. Although your organization uses them for different purposes, several of its technology arrangements depend on the same corporate group.'):null},
      G1:function(){var q=A.acq.filter(function(x){return x.country&&x.country!=='Canada'})[0];return q?f('Foreign ownership following an acquisition','Following its acquisition by '+esc(q.parent)+', '+nm(q.t)+' became part of a corporate group headquartered in '+esc(q.country==='United States'?'the United States':q.country)+'. Establish whether information can now be accessed by additional affiliated companies and whether the provider has amended its privacy or contractual terms.'):null},
      G2:function(){var q=A.acq.filter(function(x){return A.opt.indexOf(x.t)>=0||ca(String(x.t.dataResidency||''))})[0];return q?f('Continuity of Canadian hosting',nm(q.t)+' continues to offer Canadian hosting following its acquisition. The location of the infrastructure and the identity of the company controlling the service should be considered separately in reviewing the arrangement.'):null},
      H1:function(){return tools.length>1?f('Mapping the flow of information','Your assessment includes '+tools.length+' providers. A useful starting point is to identify which of them receive personal information, the categories of information involved and the purpose for which each provider receives it.'):null},
      H2:function(){return A.noCA.length?f('Processing locations',L(A.noCA)+pl(A.noCA,' processes',' process')+' some customer information outside Canada. Identify the information involved and the circumstances in which it is transferred or made accessible from another jurisdiction.'):null},
      H3:function(){return A.unknown.length?f('Supporting documentation','Further information is required to establish the processing arrangements for '+L(A.unknown)+'. The providers\u2019 data processing terms, subprocessor lists and technical documentation may assist in completing the assessment.'):null},
      J1:function(){return f('Information provided to customers','Your assessment includes '+L(tools)+'. If '+pl(tools,'this service is','these services are')+' used to deliver work to your customer, consider which receive its information and whether they need to be identified in your response.')},
      J2:function(){return A.opt.length?f('Confirming your actual arrangements',L(A.opt)+pl(A.opt,' offers',' offer')+' Canadian data residency under certain arrangements. Confirm your own subscription and configuration before representing to a customer that its information is stored in Canada.'):null},
      J3:function(){return A.unknown.length?f('Statements requiring confirmation','We have not established the complete processing arrangements for '+L(A.unknown)+'. A definitive answer concerning those arrangements may require confirmation from the providers.'):null},
      K1:function(){return f('Subcontractors and service providers','If '+L(tools)+pl(tools,' receives',' receive')+' personal information in the course of providing services to your customer, their involvement may need to be addressed in the proposed data processing agreement.')},
      K2:function(){return A.noCA.length?f('Restrictions on international processing',L(A.noCA)+pl(A.noCA,' processes',' process')+' some information outside Canada. Consider whether the proposed agreement permits those arrangements and whether it requires advance notice or approval.'):null},
      K3:function(){return A.ai.length?f('Use of artificial intelligence','Your assessment includes '+L(A.ai)+'. Where customer information is submitted to '+pl(A.ai,'this service','these services')+', consider whether the agreement permits that use and what restrictions apply to retention, product improvement and model training.'):null},
      L2:function(){return A.noCA.length?f('Availability of Canadian storage','We have not identified a documented standard Canadian storage option for '+L(A.noCA)+'. That reflects the '+pl(A.noCA,'provider\u2019s','providers\u2019')+' published options, not your agreement or account settings. Establish whether any of your customer\u2019s information will be handled through '+pl(A.noCA,'that service','those services')+'.'):null},
      L3:function(){return A.opt.length?f('Your current subscription','Canadian storage is available through '+L(A.opt)+', but its availability does not establish that it has been enabled for your organization. Confirm the applicable subscription, configuration and categories of information covered.'):null},
      L4:function(){return A.opt.length?f('The extent of the proposed commitment','We have not established whether '+L(A.opt)+pl(A.opt,' undertakes',' undertake')+' all processing, backups and support activities in Canada. If your customer is requesting a commitment covering those activities, further confirmation will be necessary.'):null},
      L5:function(){return A.foreign.length?f('Canadian ownership',L(A.foreign)+pl(A.foreign,' is controlled by a company',' are controlled by companies')+' headquartered outside Canada. Where a customer requires Canadian ownership as well as Canadian storage, the two requirements need to be assessed separately.'):null},
      M1:function(){return A.foreign.length>=3?f('Consistency between agreements','Your proposed customer commitments may depend on arrangements with '+L(A.foreign)+'. A change to your customer agreement may require a corresponding change to one or more of those supplier arrangements.'):null},
      N5:function(){return f('Evidence for your submission','The ownership and hosting arrangements identified for '+L(tools)+' can assist in preparing your response. Where the purchaser requires a contractual undertaking or written certification, the provider\u2019s published information may need to be supplemented by further documentation.')},
      N6:function(){return A.unknown.length?f('Outstanding supplier enquiries','We have not established the data location for '+L(A.unknown)+'. If this information is required for your submission, obtaining confirmation from the providers may affect the time needed to complete it.'):null},
      P2:function(){return A.ai.length&&/health|legal|law|account/i.test(org.industry||'')?f(who==='patient'?'Client and patient information':'Client and patient information','Your assessment includes '+L(A.ai)+'. Establish whether identifiable '+who+' information will be submitted to '+pl(A.ai,'this service','these services')+', who will have access to it and whether it will be retained after the immediate task is complete.'):null},
      Q1:function(){return A.ai.length?f('Your agreements with customers','Your product depends on AI services supplied by '+L(A.ai)+'. The commitments you make to customers concerning confidentiality, permitted use and deletion of information should account for the terms on which those services are provided.'):null},
      R1:function(){return A.infra.length?f('Third-party technology','Your assessment includes '+L(A.infra)+'. If '+pl(A.infra,'this service forms','these services form')+' part of the product you intend to sell, establish whether '+pl(A.infra,'its','their')+' terms permit the proposed commercial use, integration or resale.'):null},
      R2:function(){return A.infra.length?f('Information handled by other providers','Where '+L(A.infra)+' will receive information belonging to your customers, their involvement should be considered when preparing your customer agreements and privacy documentation.'):null},
      R3:function(){return A.infra.length?f('Consistency across customers','If your service relies on '+L(A.infra)+', consider which commitments concerning availability, security and data location you can offer consistently across your customer base. Bespoke commitments to individual customers may require separate arrangements with those providers.'):null},
      S1:function(){return A.infra.length?f('Reliance on other providers','Your ability to meet the proposed customer\u2019s requirements may depend on the terms under which you use '+L(A.infra)+'. In particular, compare the customer\u2019s requirements concerning service availability, confidentiality and incident reporting with those arrangements.'):null},
      T1:function(){return A.opt.length?f('Settings to confirm with your client',L(A.opt)+pl(A.opt,' offers',' offer')+' Canadian data residency under certain arrangements. The client\u2019s administrative settings and subscription records may establish whether those options have been selected.'):null},
      T2:function(){return f('Services provided to your client','If you use '+L(tools)+' to deliver managed services, compare the arrangements available from '+pl(tools,'that provider','those providers')+' with any commitments you have made concerning the handling of your client\u2019s information.')},
      T3:function(){return A.unknown.length?f('Further evidence required','We have not established the data location for '+L(A.unknown)+'. These questions may require direct enquiries to the providers or examination of the client\u2019s contractual documentation.'):null},
      T5:function(){return A.paged.length?f('Supporting research','We have identified published information concerning the ownership and hosting arrangements of '+L(A.paged)+'. The underlying sources are linked in the individual product analyses. The terms applicable to your client may also be found in its order forms, negotiated amendments and data processing agreements.'):null},
      U1:function(){return A.infra.length?f('Material technology agreements','Your assessment includes '+L(A.infra)+'. If '+pl(A.infra,'this service is','these services are')+' essential to the operation of the business, a prospective purchaser or investor may want to examine the underlying agreements, the cost of continuing them and any restrictions on their transfer.'):null},
      U2:function(){return s.reason==='software'&&A.infra.length?f('Third-party components',L(A.infra)+' may form part of the infrastructure underlying your product. A purchaser may want to establish which elements of the technology the company owns and which it is entitled to use under agreements with other providers.'):null},
      U3:function(){return infraGroup?f('Dependence on a single corporate group',L(infraGroup[1])+' are ultimately owned by '+esc(infraGroup[0])+'. A purchaser assessing the business\u2019s material suppliers may wish to consider the extent of its dependence on that group.'):null},
      U4:function(){return A.infra.length?f('Commitments to existing customers','If your business has made representations concerning where customer information is stored or who may access it, a purchaser may ask for evidence that the arrangements with '+L(A.infra)+' are consistent with those representations.'):null},
      U5:function(){var q=A.acq.filter(function(x){return A.infra.indexOf(x.t)>=0})[0];return q&&q.year?f('Changes to material suppliers',nm(q.t)+' was acquired by '+esc(q.parent)+' in '+q.year+'. If the original agreement predates the acquisition, establish which entity currently provides the service and whether the contractual arrangements have changed.'):null}
    };
    var plan=[],b=s.sub,max=3,req=s.reqs||[];
    if(s.reason==='purchasing') plan={comparing:['A1','A2','A3','A4'],received:['B1','D3','B3'],negotiating:['C1','D3','B3'],renewal:['D2','D3','D1'],replacing:['E1','E2']}[b]||[];
    else if(s.reason==='existing'){ plan={internal:['F3','F2','F1','F4'],changed:['D2','G1','G2'],pia:['H2','H3','H1'],stored:['B3','F2','F3'],precaution:['F3','F2','F1','F4']}[b]||[]; if(b==='precaution') max=2; }
    else if(s.reason==='customer'||(s.reason==='software'&&b==='privacy')) plan=(s.reason==='software')?['J3','J2','J1']:({questionnaire:['J3','J2','J1'],dpa:['K2','K3','K1'],residency:['L2','L4','L3'],amendments:['M1','L3','K2'],procurement:['J3','J2','L2'],none:['J1']}[b]||[]);
    else if(s.reason==='rfp'){ if(req.indexOf('ownership')>=0) plan.push('L5'); if(req.indexOf('storage')>=0) plan.push('L2','L3'); if(req.indexOf('processing')>=0) plan.push('L4'); plan.push('N6','N5'); }
    else if(s.reason==='ai') plan={product:['B1'],processing:['K3','P2'],incorporating:['Q1']}[b]||[];
    else if(s.reason==='software') plan={launching:['R1','R2'],standard:['R1','R3','Q1'],first:['S1','K3','M1'],enterprise:['S1','M1','K3'],sale:['U1','U2','U4','U3','U5']}[b]||[];
    else if(s.reason==='adviser') plan={it:['T1','T2'],security:['T3','F4'],dev:['R1','R2','T1'],accounting:['F3','F2','H2'],other:['F3','F2','H2'],legal:['T5']}[b]||[];
    else if(s.reason==='sale') plan=['U1','U2','U4','U3','U5'];
    if(s.reason==='ai'&&b==='product'){ var keep=A.opt.filter(function(t){return t.category==='ai'}); A.opt=keep; }
    var out=[],seen={};
    plan.forEach(function(k){ if(out.length>=max||seen[k]) return; seen[k]=1; var before=extra.length,v=D[k]&&D[k](); if(v){v.more=extra.slice(before).reduce(function(a,c){return a.concat(c)},[]).map(nm);out.push(v)} else extra.length=before; });
    return out;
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
    var f=findings(s,r);
    if(f.length){
      h+='<p style="'+P+'">'+(c.i||c.p[0]||'')+'</p><p style="'+P+';color:var(--ice);font-weight:700;margin-top:18px">From your assessment</p>';
      f.forEach(function(x){h+='<p style="'+P+';margin-bottom:4px;color:var(--ice);font-weight:700">'+x.t+'</p><p style="'+P+'">'+x.x+'</p>'+(x.more&&x.more.length?'<details style="margin:-6px 0 12px"><summary style="font-size:13px;color:var(--teal);cursor:pointer">Show the other '+x.more.length+'</summary><p style="'+P+';margin-top:6px">'+x.more.join(', ')+'</p></details>':'')});
    } else {
      c.p.forEach(function(x){h+='<p style="'+P+'">'+x+'</p>'});
      if(c.m.length) h+='<p style="'+P+';color:var(--ice);font-weight:700;margin-top:18px">Matters worth examining</p><ul style="margin:0 0 16px;padding-left:20px">'+c.m.map(function(x){return '<li style="font-size:14px;color:var(--slate);line-height:1.7;margin-bottom:6px">'+x+'</li>'}).join('')+'</ul>';
    }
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
        if(s.reason==='rfp'){var rq=s.reqs||[];h+='<div style="margin:0 0 26px"><h3 style="font-size:16px;font-weight:700;color:var(--ice);margin:0 0 8px">'+QR.q+'</h3><div role="group" aria-label="'+esc(QR.q)+'" style="display:flex;flex-wrap:wrap;gap:10px;margin-top:12px">'+QR.o.map(function(o){var on=rq.indexOf(o[0])>=0;return '<button type="button" class="btn btn-secondary" data-m="'+o[0]+'" aria-pressed="'+on+'" style="padding:10px 16px;font-size:13px;text-align:left;'+(on?'border-color:var(--teal);color:var(--ice)':'')+'">'+o[1]+'</button>'}).join('')+'</div></div>';}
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
    var mb=ev.target.closest('button[data-m]');
    if(mb){var mv=mb.getAttribute('data-m'),cur=s.reqs||[],ix=cur.indexOf(mv);if(ix>=0)cur.splice(ix,1);else{if(mv==='unknown')cur=[];else cur=cur.filter(function(z){return z!=='unknown'});cur.push(mv)}s.reqs=cur;render();var nb=root.querySelector('button[data-m="'+mv+'"]');if(nb)nb.focus();return}
    var b=ev.target.closest('button[data-k]');
    if(b){editing=null;
      var k=b.getAttribute('data-k'),v=b.getAttribute('data-v');
      s[k]=v; for(var i=ORDER.indexOf(k)+1;i<ORDER.length;i++) delete s[ORDER[i]]; if(k==='reason'||k==='sub') delete s.reqs;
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
