(function(root,make){
  if(typeof module==='object')module.exports=make(require('./kernel'),require('./tam'));
  else root.SuliLogic=make(root.SuliKernel,root.SuliProfiles);
})(globalThis,function(create,profiles){
  const standard={
    symbols: [
      ["truth","p","⊤","constant","logic"],
      ["falsehood","p","⊥","constant","logic"],
      ["xor","p>p>p","⊕","infix","logic"],
      ["nand","p>p>p","↑","infix","logic"],
      ["nor","p>p>p","↓","infix","logic"],
      ["counter","p>p>p","□→","infix","logic"],
      ["pi","e","π","constant","math"],
      ["euler","e","ℯ","constant","math"],
      ["imag","e","ⅈ","constant","math"],
      ["infinity","e","∞","constant","math"],
      ["empty","e","∅","constant","math"],
      ["naturals","e","ℕ","constant","math"],
      ["integers","e","ℤ","constant","math"],
      ["rationals","e","ℚ","constant","math"],
      ["reals","e","ℝ","constant","math"],
      ["complex","e","ℂ","constant","math"],
      ["add","e>e>e","+","infix","math"],
      ["sub","e>e>e","−","infix","math"],
      ["mul","e>e>e","×","infix","math"],
      ["div","e>e>e","/","infix","math"],
      ["pow","e>e>e","^","infix","math"],
      ["mod","e>e>e","mod","infix","math"],
      ["ratio","e>e>e",":","infix","math"],
      ["union","e>e>e","∪","infix","math"],
      ["intersection","e>e>e","∩","infix","math"],
      ["difference","e>e>e","∖","infix","math"],
      ["cartesian","e>e>e","×ₛ","infix","math"],
      ["dot","e>e>e","·","infix","math"],
      ["matrixMul","e>e>e","×ₘ","infix","math"],
      ["neq","e>e>p","≠","infix","math"],
      ["lt","e>e>p","<","infix","math"],
      ["gt","e>e>p",">","infix","math"],
      ["le","e>e>p","≤","infix","math"],
      ["ge","e>e>p","≥","infix","math"],
      ["approx","e>e>p","≈","infix","math"],
      ["divides","e>e>p","∣","infix","math"],
      ["member","e>e>p","∈","infix","math"],
      ["subset","e>e>p","⊆","infix","math"],
      ["proper","e>e>p","⊊","infix","math"],
      ["parallel","e>e>p","∥","infix","math"],
      ["perpendicular","e>e>p","⊥","infix","math"],
      ["neg","e>e","−","call","math"],
      ["recip","e>e","recip","call","math"],
      ["sqrt","e>e","√","call","math"],
      ["abs","e>e","abs","call","math"],
      ["factorial","e>e","fact","call","math"],
      ["floor","e>e","floor","call","math"],
      ["ceil","e>e","ceil","call","math"],
      ["percent","e>e","pct","call","math"],
      ["sin","e>e","sin","call","math"],
      ["cos","e>e","cos","call","math"],
      ["tan","e>e","tan","call","math"],
      ["exp","e>e","exp","call","math"],
      ["ln","e>e","ln","call","math"],
      ["card","e>e","card","call","math"],
      ["powerSet","e>e","𝒫","call","math"],
      ["singleton","e>e","singleton","call","math"],
      ["first","e>e","fst","call","math"],
      ["second","e>e","snd","call","math"],
      ["ordinal","e>e","ord","call","math"],
      ["norm","e>e","norm","call","math"],
      ["det","e>e","det","call","math"],
      ["transpose","e>e","transpose","call","math"],
      ["mean","e>e","mean","call","math"],
      ["median","e>e","median","call","math"],
      ["variance","e>e","var","call","math"],
      ["sd","e>e","sd","call","math"],
      ["meterUnit","e>e","meters","call","math"],
      ["kilogramUnit","e>e","kilograms","call","math"],
      ["degreeUnit","e>e","degrees","call","math"],
      ["radianUnit","e>e","radians","call","math"],
      ["root","e>e>e","root","call","math"],
      ["log","e>e>e","log","call","math"],
      ["min","e>e>e","min","call","math"],
      ["max","e>e>e","max","call","math"],
      ["gcd","e>e>e","gcd","call","math"],
      ["lcm","e>e>e","lcm","call","math"],
      ["choose","e>e>e","choose","call","math"],
      ["pair","e>e>e","pair","call","math"],
      ["closedInterval","e>e>e","closed","call","math"],
      ["openInterval","e>e>e","open","call","math"],
      ["distance","e>e>e","dist","call","math"],
      ["index","e>e>e","index","call","math"],
      ["range","e>e>e","range","call","math"],
      ["ite","p>e>e>e","if","call","math"],
      ["even","N","even","call","math"],
      ["odd","N","odd","call","math"],
      ["prime","N","prime","call","math"],
      ["finite","N","finite","call","math"],
      ["probability","p>e","Pr","call","math"],
      ["conditionalProb","p>p>e","PrGiven","call","math"],
      ["limit","U>e>e","lim","call","math"],
      ["diffAt","U>e>e","D_at","call","math"],
      ["sum","e>e>U>e","Σ","call","math"],
      ["product","e>e>U>e","Π","call","math"],
      ["integral","e>e>U>e","∫","call","math"]
    ],
    templates: {
      "speaker": [
        "e",
        "get(speaker)",
        "logic"
      ],
      "listener": [
        "e",
        "get(listener)",
        "logic"
      ],
      "speechPlace": [
        "e",
        "ofPlace(get(speechEvent))",
        "logic"
      ],
      "speechEvent": [
        "e",
        "get(speechEvent)",
        "logic"
      ],
      "outerSpeech": [
        "e>e",
        "outer(speechEvent,$1)",
        "logic"
      ],
      "relate": [
        "p>R>e>p",
        "modify($1,lambda(r,$2(r,$3)))",
        "logic"
      ],
      "complement": [
        "N>N",
        "not($1($2))",
        "logic"
      ],
      "intersect": [
        "N>N>N",
        "and($1($3),$2($3))",
        "logic"
      ],
      "intersectMany": [
        "N>N>N",
        "intersect($1,$2,$3)",
        "logic"
      ],
      "share": [
        "e>R>e>p",
        "$2($1,$3)",
        "logic"
      ],
      "flip": [
        "R>R",
        "$1($3,$2)",
        "logic"
      ],
      "bind": [
        "e>p>N",
        "with($1,$3,$2)",
        "logic"
      ],
      "unless": [
        "p>p>p",
        "if(not($2),$1)",
        "logic"
      ],
      "universe": [
        "N",
        "eq($1,$1)",
        "logic"
      ],
      "restrictRel": [
        "N>R>Q>N",
        "and($1($4),$3($2($4)))",
        "logic"
      ],
      "unionProp": [
        "N>N>N",
        "or($1($3),$2($3))",
        "logic"
      ],
      "diffProp": [
        "N>N>N",
        "and($1($3),not($2($3)))",
        "logic"
      ],
      "relAnd": [
        "R>R>R",
        "and($1($3,$4),$2($3,$4))",
        "logic"
      ],
      "relOr": [
        "R>R>R",
        "or($1($3,$4),$2($3,$4))",
        "logic"
      ],
      "relThen": [
        "R>R>R",
        "exists(z,and($1($3,z),$2(z,$4)))",
        "logic"
      ],
      "self": [
        "R>N",
        "$1($2,$2)",
        "logic"
      ],
      "d0": [
        "e",
        "spell(base10,\"0\")",
        "math"
      ],
      "d1": [
        "e",
        "spell(base10,\"1\")",
        "math"
      ],
      "d2": [
        "e",
        "spell(base10,\"2\")",
        "math"
      ],
      "d3": [
        "e",
        "spell(base10,\"3\")",
        "math"
      ],
      "d4": [
        "e",
        "spell(base10,\"4\")",
        "math"
      ],
      "d5": [
        "e",
        "spell(base10,\"5\")",
        "math"
      ],
      "d6": [
        "e",
        "spell(base10,\"6\")",
        "math"
      ],
      "d7": [
        "e",
        "spell(base10,\"7\")",
        "math"
      ],
      "d8": [
        "e",
        "spell(base10,\"8\")",
        "math"
      ],
      "d9": [
        "e",
        "spell(base10,\"9\")",
        "math"
      ],
      "concat": [
        "e>e>e",
        "spell(base10,$1,$2)",
        "math"
      ],
      "decimal": [
        "e>e>e",
        "spell(base10,$1,\".\",$2)",
        "math"
      ],
      "ten": [
        "e",
        "spell(base10,\"10\")",
        "math"
      ],
      "hundred": [
        "e",
        "spell(base10,\"100\")",
        "math"
      ],
      "thousand": [
        "e",
        "spell(base10,\"1000\")",
        "math"
      ],
      "million": [
        "e",
        "spell(base10,\"1000000\")",
        "math"
      ],
      "abstract": [
        "e>e>U",
        "with($1,$3,$2)",
        "math"
      ],
      "apply": [
        "U>e>e",
        "$1($2)",
        "math"
      ],
      "compose": [
        "U>U>U",
        "$1($2($3))",
        "math"
      ],
      "askWhether": [
        "p>a",
        "act(ask,$1)",
        "speech"
      ],
      "askWhich": [
        "N>a",
        "act(ask,$1)",
        "speech"
      ],
      "askPair": [
        "R>a",
        "act(ask,$1)",
        "speech"
      ],
      "askChoice": [
        "p>p>a",
        "act(ask,$1,$2)",
        "speech"
      ],
      "request": [
        "N>a",
        "act(request,$1(get(addressee)))",
        "speech"
      ],
      "command": [
        "N>a",
        "act(command,$1(get(addressee)))",
        "speech"
      ],
      "promise": [
        "N>a",
        "act(promise,$1(get(actor)))",
        "speech"
      ],
      "propose": [
        "N>a",
        "act(propose,$1(joint))",
        "speech"
      ],
      "wish": [
        "p>a",
        "act(wish,$1)",
        "speech"
      ],
      "address": [
        "e>a>a",
        "with(addressee,$1,$2)",
        "speech"
      ],
      "respondTo": [
        "e>a>a",
        "with(target,$1,$2)",
        "speech"
      ],
      "turnNumber": [
        "e>e",
        "history($1)",
        "speech"
      ],
      "previousTurn": [
        "e",
        "history(last)",
        "speech"
      ],
      "previousQuestion": [
        "e",
        "history(question)",
        "speech"
      ],
      "previousAssertion": [
        "e",
        "history(assertion)",
        "speech"
      ],
      "answer": [
        "e>a",
        "reply(answer,$1)",
        "speech"
      ],
      "answerPair": [
        "e>e>a",
        "reply(answer,$1,$2)",
        "speech"
      ],
      "previousRequest": [
        "e",
        "history(request)",
        "speech"
      ],
      "state": [
        "p>a",
        "act(assert,$1)",
        "speech"
      ],
      "expressSurprise": [
        "p>a",
        "act(surprise,$1)",
        "speech"
      ],
      "greet": [
        "a",
        "act(greet)",
        "speech"
      ],
      "farewell": [
        "a",
        "act(farewell)",
        "speech"
      ],
      "thank": [
        "a",
        "act(thank)",
        "speech"
      ],
      "apologize": [
        "a",
        "act(apologize)",
        "speech"
      ],
      "congratulate": [
        "a",
        "act(congratulate)",
        "speech"
      ],
      "welcomeReply": [
        "a",
        "act(welcomeReply)",
        "speech"
      ],
      "reassure": [
        "a",
        "act(reassure)",
        "speech"
      ],
      "surprise": [
        "a",
        "act(surprise)",
        "speech"
      ],
      "realization": [
        "a",
        "act(realization)",
        "speech"
      ],
      "pain": [
        "a",
        "act(pain)",
        "speech"
      ],
      "disgust": [
        "a",
        "act(disgust)",
        "speech"
      ],
      "amusement": [
        "a",
        "act(amusement)",
        "speech"
      ],
      "hesitation": [
        "a",
        "act(hesitation)",
        "speech"
      ],
      "doubt": [
        "a",
        "act(doubt)",
        "speech"
      ],
      "relief": [
        "a",
        "act(relief)",
        "speech"
      ],
      "admiration": [
        "a",
        "act(admiration)",
        "speech"
      ],
      "affirm": [
        "a",
        "reply(affirm)",
        "speech"
      ],
      "deny": [
        "a",
        "reply(deny)",
        "speech"
      ],
      "accept": [
        "a",
        "reply(accept)",
        "speech"
      ],
      "decline": [
        "a",
        "reply(decline)",
        "speech"
      ],
      "acknowledge": [
        "a",
        "reply(acknowledge)",
        "speech"
      ],
      "unknown": [
        "a",
        "reply(unknown)",
        "speech"
      ],
      "repeatRequest": [
        "a",
        "reply(repeatRequest)",
        "speech"
      ],
      "firstChoice": [
        "a",
        "reply(firstChoice)",
        "speech"
      ],
      "secondChoice": [
        "a",
        "reply(secondChoice)",
        "speech"
      ],
      "polite": [
        "a>a",
        "manner(polite,$1)",
        "speech"
      ],
      "formal": [
        "a>a",
        "manner(formal,$1)",
        "speech"
      ],
      "urgent": [
        "a>a",
        "manner(urgent,$1)",
        "speech"
      ],
      "respectful": [
        "a>a",
        "manner(respectful,$1)",
        "speech"
      ],
      "joking": [
        "a>a",
        "manner(joking,$1)",
        "speech"
      ]
    },
    projections: {
      "ofSpeaker": "Speaker",
      "ofAddressee": "Addressee",
      "ofPlace": "Place"
    },
    embeddings: {
      "report": {
        "type": "e>p>p",
        "kind": "lexical",
        "embedded": true,
        "projections": true,
        "bind": {
          "speechEvent": "instance",
          "speaker": 0,
          "listener": {
            "project": "Addressee"
          }
        }
      },
      "tell": {
        "type": "e>e>p>p",
        "kind": "lexical",
        "embedded": true,
        "projections": true,
        "bind": {
          "speechEvent": "instance",
          "speaker": 0,
          "listener": 1
        }
      },
      "mayOn": {
        "type": "e>p>p",
        "kind": "operator"
      }
    },
    recipes: {
      "all": [
        "N>Q",
        "forall(x,if($1(x),$2(x)))",
        "logic"
      ],
      "none": [
        "N>Q",
        "not(exists(x,and($1(x),$2(x))))",
        "logic"
      ],
      "members": [
        "e>N",
        "member($2,$1)",
        "math"
      ],
      "sizeOf": [
        "N>e",
        "card(setOf($1))",
        "math"
      ],
      "derivative": [
        "U>U",
        "diffAt($1,$2)",
        "math"
      ],
      "most": [
        "N>Q",
        "gt(sizeOf(lambda(x,and($1(x),$2(x)))),sizeOf(lambda(x,and($1(x),not($2(x))))))",
        "logic"
      ],
      "exact": [
        "N>e>Q",
        "eq(sizeOf(lambda(x,and($1(x),$3(x)))),$2)",
        "logic"
      ],
      "atLeast": [
        "N>e>Q",
        "ge(sizeOf(lambda(x,and($1(x),$3(x)))),$2)",
        "logic"
      ],
      "atMost": [
        "N>e>Q",
        "le(sizeOf(lambda(x,and($1(x),$3(x)))),$2)",
        "logic"
      ],
      "more": [
        "N>e>Q",
        "gt(sizeOf(lambda(x,and($1(x),$3(x)))),$2)",
        "logic"
      ],
      "fewer": [
        "N>e>Q",
        "lt(sizeOf(lambda(x,and($1(x),$3(x)))),$2)",
        "logic"
      ]
    },
    nuclear: [
      "all",
      "some",
      "none",
      "one",
      "mark",
      "weakAll",
      "exact",
      "atLeast",
      "atMost",
      "more",
      "fewer",
      "most"
    ],
    existential: "tomi",
    counter: "leye"
  };
  return create(profiles,standard);
});
