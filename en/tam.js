// The only time-shifting operation is at. The temporal binders below
// quantify over e, restrict to Time, and then call at on the same variable.
(function(root,install){
  if(typeof module==='object') module.exports=install;
  else root.SuliTAM=install;
})(globalThis,function(api){
  'use strict';
  const {rules,meta,node,fixed,name,group,op}=api;
  const S=name('S','e');
  const at=i=>p=>c=>{
    const t=i(c);
    return node('at',t,p(meta.push(c,[[':time',t]])));
  };
  op('origin','e',c=>c.origin||S);
  op('refTime','e','get(time)');
  op('at','e>p>p',at);
  group('N',{isTime:'IsTime'});
  group('R',{timeBefore:'Before',timeIn:'In',nearTime:'Near',farTime:'Far',otherOccasion:'OtherOccasion'});
  group('e>e',{spanOf:'τ',priorStage:'Prior',negativeDuration:'NegDuration'});
  group('e>e>e',{shift:'Shift',interval:'Interval'});
  for(const all of [false,true]) {
    op(all?'everyTime':'someTime','N>p>p',restrict=>p=>c=>{
      const t=c.fresh('e','t'),v=fixed(t);
      const guard=node('and',rules.isTime[1](v)(c),restrict(v)(c));
      const test=at(v)(p)(c);
      return all?node('all',t,node('if',guard,test)):node('timeSome',t,guard,test);
    });
  }
  // Every string here is compiled by registry.js exactly like a user's expand.
  function templates(type,rows) {
    for(const [id,expr] of Object.entries(rows)) op(id,type,expr);
  }
  templates('e>e>e',{shiftBack:'shift($1,negativeDuration($2))'});
  // Endpoint may equal R. The open end excludes the witness from P.
  templates('p>p>p',{
    until:'exists(t,and(and(isTime(t),not(timeBefore(t,refTime))),and(at(t,$2),everyTime(lambda(u,and(not(timeBefore(u,refTime)),timeBefore(u,t))),$1))))',
    since:'exists(t,and(and(isTime(t),not(timeBefore(refTime,t))),and(at(t,$2),everyTime(lambda(u,and(timeBefore(t,u),not(timeBefore(refTime,u)))),$1))))'
  });
  templates('e>p>p',{
    during:'someTime(lambda(t,timeIn(t,$1)),$2)',
    throughout:'everyTime(lambda(t,timeIn(t,$1)),$2)',
    ago:'at(shiftBack(refTime,$1),$2)',
    hence:'scope(at(shift(refTime,$1),$2))'
  });
  templates('p>p',{
    now:'at(origin,$1)',
    past:'someTime(lambda(t,timeBefore(t,refTime)),$1)',
    future:'scope(someTime(lambda(t,timeBefore(refTime,t)),$1))',
    alwaysPast:'everyTime(lambda(t,timeBefore(t,refTime)),$1)',
    alwaysFuture:'everyTime(lambda(t,timeBefore(refTime,t)),$1)',
    recent:'someTime(lambda(t,and(timeBefore(t,refTime),nearTime(t,refTime))),$1)',
    soon:'scope(someTime(lambda(t,and(timeBefore(refTime,t),nearTime(t,refTime))),$1))',
    remotePast:'someTime(lambda(t,and(timeBefore(t,refTime),farTime(t,refTime))),$1)',
    remoteFuture:'scope(someTime(lambda(t,and(timeBefore(refTime,t),farTime(t,refTime))),$1))',
    yesterday:'during(dayBefore(origin),$1)',
    today:'during(sameDay(origin),$1)',
    tomorrow:'scope(during(dayAfter(origin),$1))',
    onDayBefore:'during(dayBefore(speechTime),$1)',
    onSameDay:'during(sameDay(speechTime),$1)',
    onDayAfter:'scope(during(dayAfter(speechTime),$1))'
  });
  // Explicit connection between a witness and the reference interval.
  group('e>e>e>p',{elapsedAt:'Elapsed'});
  templates('p>e>p',{
    inInterval:'modify($1,lambda(r,timeIn(spanOf(r),$2)))',
    elapsed:'modify($1,lambda(r,elapsedAt(r,refTime,$2)))'
  });

  // Aspectual intensions retain their scope. No inference from PROG to
  // culmination, or from an interrupted activity to a completed one.
  group('p>p',{
    perfective:'PFV',imperfective:'IPFV',progressive:'PROG',perfect:'PERF',
    experiential:'EXPER',resultative:'RES',habitual:'HAB',iterative:'ITER',
    prospective:'PROSP',onset:'BEGIN',continue:'CONT',cease:'STOP',
    complete:'FINISH',resume:'RESUME',closeTo:'NearRealization'
  });
  op('presuppose','p>p>p',a=>b=>c=>node('presuppose',a(c),b(c)));
  templates('p>p',{
    previously:'at(priorStage(refTime),$1)',
    still:'presuppose(previously($1),at(refTime,$1))',
    notYet:'presuppose(previously(not($1)),at(refTime,not($1)))',
    already:'presuppose(previously(not($1)),at(refTime,$1))',
    noLonger:'presuppose(previously($1),at(refTime,not($1)))',
    again:'presuppose(someTime(lambda(t,and(timeBefore(t,refTime),otherOccasion(t,refTime))),$1),at(refTime,$1))',
    almost:'and(closeTo($1),not($1))'
  });
  group('p>e',{occasionRate:'OccRate',goalBase:'Goal'});
  group('N',{highRate:'HighRate',lowPositiveRate:'LowPositiveRate'});
  templates('p>p',{often:'highRate(occasionRate($1))',rarely:'lowPositiveRate(occasionRate($1))'});

  // A modal base is a term, not an extra slot in the underlying predicate.
  group('e',{generalBase:'Generic',epistemicBase:'Knowledge',normBase:'Norms',circumstanceBase:'Facts'},'constant');
  group('e>e',{knowledgeOf:'KnowledgeOf'});
  op('mayOn','e>p>p',b=>p=>c=>node('mayOn',b(c),p(c)));
  templates('e>p>p',{mustOn:'not(mayOn($1,not($2)))'});
  templates('p>p',{
    possible:'mayOn(generalBase,$1)',necessary:'mustOn(generalBase,$1)',
    epistemic:'mayOn(epistemicBase,$1)',certain:'mustOn(epistemicBase,$1)',
    permit:'mayOn(normBase,$1)',oblige:'mustOn(normBase,$1)',
    forbid:'oblige(not($1))',optional:'and(permit($1),permit(not($1)))',
    circumstantial:'mayOn(circumstanceBase,$1)',unavoidable:'mustOn(circumstanceBase,$1)'
  });
  group('p>p',{probable:'PROBABLE',recommend:'OUGHT',
    reported:'REPORT',inferred:'INFER',witnessed:'WITNESS'});
  group('e>p>p',{evidenceFrom:'Evidence'});
  return S;
});
