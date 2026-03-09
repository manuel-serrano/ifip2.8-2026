IFIP 2.8 talk
=============

These are the slides used for the IFIP'28 Viana Do Castelo talk. They
introduce the compilation of HipHop to circuit.

```
npm install
npm run build       # compile the hop files
npm run slides      # to run them with hop
npm run slides.node # to run the slides with node
```

For giving the actual talk (disabling the screen blanker).

```
npm run talk       # to run the talk with hop
npm run talk.node  # to run it with node
```

and select the URL according to the length of the talk.


Requirements
------------

The slides must be ran using [Hop](https://github.com/manuel-serrano/hop).


Abstract
--------

The [HipHop](https://github.com/manuel-serrano/hiphop) project, whose
core language is that of the synchronous reactif language Esterel
[Esterel](https://en.wikipedia.org/wiki/Esterel) uses an unusual
compilation pipeline. Instead of producing assembly code, as most
compilers do, it generates electronic circuits made of AND-gates,
OR-gates, and registers.  That circuit can then be either interpreted
or compiled to sequential code.  The compilation to circuits is
described in the reference book[The Constructive Semantics of Pure
Esterel](https://www-sop.inria.fr/members/Gerard.Berry/Papers/EsterelConstructiveBook.pdf). It
has partially been proved correct using the Rocq proof assistant
[Towards a Coq-verified Chain of Esterel
Semantics](https://arxiv.org/html/1909.12582v4). In this talk, we
present an error we found in the compiler and explain the apparent
paradox between a Coq proof and a compiler bug. We also present the
fix that makes the compiler correct.
