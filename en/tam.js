(function(root){
  const profiles=[
  {
    "symbols": [
      [
        "goalBase",
        "p>e",
        "Goal",
        "call",
        "logic"
      ],
      [
        "generalBase",
        "e",
        "Generic",
        "constant",
        "logic"
      ],
      [
        "epistemicBase",
        "e",
        "Knowledge",
        "constant",
        "logic"
      ],
      [
        "normBase",
        "e",
        "Norms",
        "constant",
        "logic"
      ],
      [
        "circumstanceBase",
        "e",
        "Facts",
        "constant",
        "logic"
      ],
      [
        "knowledgeOf",
        "e>e",
        "KnowledgeOf",
        "call",
        "logic"
      ],
      [
        "probable",
        "p>p",
        "PROBABLE",
        "call",
        "logic"
      ],
      [
        "recommend",
        "p>p",
        "OUGHT",
        "call",
        "logic"
      ],
      [
        "reported",
        "p>p",
        "REPORT",
        "call",
        "logic"
      ],
      [
        "inferred",
        "p>p",
        "INFER",
        "call",
        "logic"
      ],
      [
        "witnessed",
        "p>p",
        "WITNESS",
        "call",
        "logic"
      ],
      [
        "evidenceFrom",
        "e>p>p",
        "Evidence",
        "call",
        "logic"
      ]
    ],
    "templates": {
      "mustOn": [
        "e>p>p",
        "not(mayOn($1,not($2)))"
      ],
      "possible": [
        "p>p",
        "mayOn(generalBase,$1)"
      ],
      "necessary": [
        "p>p",
        "mustOn(generalBase,$1)"
      ],
      "epistemic": [
        "p>p",
        "mayOn(epistemicBase,$1)"
      ],
      "certain": [
        "p>p",
        "mustOn(epistemicBase,$1)"
      ],
      "permit": [
        "p>p",
        "mayOn(normBase,$1)"
      ],
      "oblige": [
        "p>p",
        "mustOn(normBase,$1)"
      ],
      "forbid": [
        "p>p",
        "oblige(not($1))"
      ],
      "optional": [
        "p>p",
        "and(permit($1),permit(not($1)))"
      ],
      "circumstantial": [
        "p>p",
        "mayOn(circumstanceBase,$1)"
      ],
      "unavoidable": [
        "p>p",
        "mustOn(circumstanceBase,$1)"
      ]
    }
  },
  {
    "symbols": [
      [
        "perfective",
        "p>p",
        "PFV",
        "call",
        "logic"
      ],
      [
        "imperfective",
        "p>p",
        "IPFV",
        "call",
        "logic"
      ],
      [
        "progressive",
        "p>p",
        "PROG",
        "call",
        "logic"
      ],
      [
        "perfect",
        "p>p",
        "PERF",
        "call",
        "logic"
      ],
      [
        "experiential",
        "p>p",
        "EXPER",
        "call",
        "logic"
      ],
      [
        "resultative",
        "p>p",
        "RES",
        "call",
        "logic"
      ],
      [
        "habitual",
        "p>p",
        "HAB",
        "call",
        "logic"
      ],
      [
        "iterative",
        "p>p",
        "ITER",
        "call",
        "logic"
      ],
      [
        "prospective",
        "p>p",
        "PROSP",
        "call",
        "logic"
      ],
      [
        "onset",
        "p>p",
        "BEGIN",
        "call",
        "logic"
      ],
      [
        "continue",
        "p>p",
        "CONT",
        "call",
        "logic"
      ],
      [
        "cease",
        "p>p",
        "STOP",
        "call",
        "logic"
      ],
      [
        "complete",
        "p>p",
        "FINISH",
        "call",
        "logic"
      ],
      [
        "resume",
        "p>p",
        "RESUME",
        "call",
        "logic"
      ],
      [
        "closeTo",
        "p>p",
        "NearRealization",
        "call",
        "logic"
      ],
      [
        "occasionRate",
        "p>e",
        "OccRate",
        "call",
        "logic"
      ],
      [
        "highRate",
        "N",
        "HighRate",
        "call",
        "logic"
      ],
      [
        "lowPositiveRate",
        "N",
        "LowPositiveRate",
        "call",
        "logic"
      ]
    ],
    "templates": {
      "almost": [
        "p>p",
        "and(closeTo($1),not($1))"
      ],
      "often": [
        "p>p",
        "highRate(occasionRate($1))"
      ],
      "rarely": [
        "p>p",
        "lowPositiveRate(occasionRate($1))"
      ]
    }
  },
  {
    "dimensions": [
      {
        "key": "time",
        "fallback": "S",
        "turn": "Time",
        "report": "Time",
        "rootCode": "origin",
        "indexCode": "at",
        "sign": "@"
      }
    ],
    "projections": {
      "ofTime": "Time",
      "dayBefore": "DayBefore",
      "sameDay": "SameDay",
      "dayAfter": "DayAfter"
    },
    "ranges": {
      "someTime": [
        "some",
        "isTime",
        "at",
        "t"
      ],
      "everyTime": [
        "all",
        "isTime",
        "at",
        "t"
      ]
    },
    "templates": {
      "speechTime": [
        "e",
        "ofTime(get(speechEvent))"
      ],
      "refTime": [
        "e",
        "get(time)"
      ],
      "shiftBack": [
        "e>e>e",
        "shift($1,negativeDuration($2))"
      ],
      "until": [
        "p>p>p",
        "exists(t,and(and(isTime(t),not(timeBefore(t,refTime))),and(at(t,$2),everyTime(lambda(u,and(not(timeBefore(u,refTime)),timeBefore(u,t))),$1))))"
      ],
      "since": [
        "p>p>p",
        "exists(t,and(and(isTime(t),not(timeBefore(refTime,t))),and(at(t,$2),everyTime(lambda(u,and(timeBefore(t,u),not(timeBefore(refTime,u)))),$1))))"
      ],
      "during": [
        "e>p>p",
        "someTime(lambda(t,timeIn(t,$1)),$2)"
      ],
      "throughout": [
        "e>p>p",
        "everyTime(lambda(t,timeIn(t,$1)),$2)"
      ],
      "ago": [
        "e>p>p",
        "at(shiftBack(refTime,$1),$2)"
      ],
      "hence": [
        "e>p>p",
        "scope(at(shift(refTime,$1),$2))"
      ],
      "now": [
        "p>p",
        "at(origin,$1)"
      ],
      "past": [
        "p>p",
        "someTime(lambda(t,timeBefore(t,refTime)),$1)"
      ],
      "future": [
        "p>p",
        "scope(someTime(lambda(t,timeBefore(refTime,t)),$1))"
      ],
      "alwaysPast": [
        "p>p",
        "everyTime(lambda(t,timeBefore(t,refTime)),$1)"
      ],
      "alwaysFuture": [
        "p>p",
        "everyTime(lambda(t,timeBefore(refTime,t)),$1)"
      ],
      "recent": [
        "p>p",
        "someTime(lambda(t,and(timeBefore(t,refTime),nearTime(t,refTime))),$1)"
      ],
      "soon": [
        "p>p",
        "scope(someTime(lambda(t,and(timeBefore(refTime,t),nearTime(t,refTime))),$1))"
      ],
      "remotePast": [
        "p>p",
        "someTime(lambda(t,and(timeBefore(t,refTime),farTime(t,refTime))),$1)"
      ],
      "remoteFuture": [
        "p>p",
        "scope(someTime(lambda(t,and(timeBefore(refTime,t),farTime(t,refTime))),$1))"
      ],
      "yesterday": [
        "p>p",
        "during(dayBefore(origin),$1)"
      ],
      "today": [
        "p>p",
        "during(sameDay(origin),$1)"
      ],
      "tomorrow": [
        "p>p",
        "scope(during(dayAfter(origin),$1))"
      ],
      "onDayBefore": [
        "p>p",
        "during(dayBefore(speechTime),$1)"
      ],
      "onSameDay": [
        "p>p",
        "during(sameDay(speechTime),$1)"
      ],
      "onDayAfter": [
        "p>p",
        "scope(during(dayAfter(speechTime),$1))"
      ],
      "inInterval": [
        "p>e>p",
        "modify($1,lambda(r,timeIn(spanOf(r),$2)))"
      ],
      "elapsed": [
        "p>e>p",
        "modify($1,lambda(r,elapsedAt(r,refTime,$2)))"
      ],
      "previously": [
        "p>p",
        "at(priorStage(refTime),$1)"
      ],
      "still": [
        "p>p",
        "presuppose(previously($1),at(refTime,$1))"
      ],
      "notYet": [
        "p>p",
        "presuppose(previously(not($1)),at(refTime,not($1)))"
      ],
      "already": [
        "p>p",
        "presuppose(previously(not($1)),at(refTime,$1))"
      ],
      "noLonger": [
        "p>p",
        "presuppose(previously($1),at(refTime,not($1)))"
      ],
      "again": [
        "p>p",
        "presuppose(someTime(lambda(t,and(timeBefore(t,refTime),otherOccasion(t,refTime))),$1),at(refTime,$1))"
      ]
    },
    "symbols": [
      [
        "isTime",
        "N",
        "IsTime",
        "call",
        "logic"
      ],
      [
        "timeBefore",
        "R",
        "Before",
        "call",
        "logic"
      ],
      [
        "timeIn",
        "R",
        "In",
        "call",
        "logic"
      ],
      [
        "nearTime",
        "R",
        "Near",
        "call",
        "logic"
      ],
      [
        "farTime",
        "R",
        "Far",
        "call",
        "logic"
      ],
      [
        "otherOccasion",
        "R",
        "OtherOccasion",
        "call",
        "logic"
      ],
      [
        "spanOf",
        "e>e",
        "τ",
        "call",
        "logic"
      ],
      [
        "priorStage",
        "e>e",
        "Prior",
        "call",
        "logic"
      ],
      [
        "negativeDuration",
        "e>e",
        "NegDuration",
        "call",
        "logic"
      ],
      [
        "shift",
        "e>e>e",
        "Shift",
        "call",
        "logic"
      ],
      [
        "interval",
        "e>e>e",
        "Interval",
        "call",
        "logic"
      ],
      [
        "elapsedAt",
        "e>e>e>p",
        "Elapsed",
        "call",
        "logic"
      ],
      [
        "secondUnit",
        "e>e",
        "seconds",
        "call",
        "math"
      ],
      [
        "minuteUnit",
        "e>e",
        "minutes",
        "call",
        "math"
      ],
      [
        "hourUnit",
        "e>e",
        "hours",
        "call",
        "math"
      ],
      [
        "dayUnit",
        "e>e",
        "days",
        "call",
        "math"
      ],
      [
        "weekUnit",
        "e>e",
        "weeks",
        "call",
        "math"
      ],
      [
        "monthUnit",
        "e>e",
        "months",
        "call",
        "math"
      ],
      [
        "yearUnit",
        "e>e",
        "years",
        "call",
        "math"
      ],
      [
        "frequency",
        "e>e>e",
        "freq",
        "call",
        "math"
      ]
    ]
  }
];
  if(typeof module==='object')module.exports=profiles;
  else root.SuliProfiles=profiles;
})(globalThis);
