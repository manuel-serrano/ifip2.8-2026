/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/haystack.js           */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Mar 19 07:14:05 2025                          */
/*    Last change :  Mon Jan 26 14:39:14 2026 (serrano)                */
/*    Copyright   :  2025-26 Manuel Serrano                            */
/*    -------------------------------------------------------------    */
/*    Haystack                                                         */
/*=====================================================================*/

/*---------------------------------------------------------------------*/
/*    import ...                                                       */
/*---------------------------------------------------------------------*/
import * as impress from "hopimpress-0.6.*.hz";
import * as circuit from "@hop/hiphop/doc/circuit/circuit.mjs";
import { svg } from "@hop/hiphop/doc/circuit/svg.mjs";
import { LSTINPUTLISTING } from "../listings.js";
import { V } from "../utils.mjs";

export { haystack };

/*---------------------------------------------------------------------*/
/*    z                                                                */
/*---------------------------------------------------------------------*/
const zn2 = circuit.kn({ stroke: "var(--greydark)", class: "svg-bold nothing", box: true, x: 500, y: 200});
const zy2 = circuit.pause({ stroke: "var(--red)", class: "svg-bold pause", box: true, x: zn2.x, y: zn2.ly + 100});

const zp2 = circuit.par({ stroke: "var(--blueverydark)", class: "svg-bold par", box: true, x: zn2.x - 200, y: zn2.y - 100}, zn2, zy2);
const zl2 = circuit.loop({ stroke: "var(--orange)", class: "svg-bold loop", box: true, x: zp2.x - 300, y: zp2.y - 100}, zp2);

const zp3 = circuit.par({ stroke: "var(--blueverydark)", synchronizer: "new", class: "svg-bold par", box: true, x: zn2.x - 200, y: zn2.y - 100}, zn2, zy2);
const zl3 = circuit.loop({ stroke: "var(--orange)", class: "svg-bold loop", box: true, x: zp3.x - 300, y: zp3.y - 100}, zp3);

/*---------------------------------------------------------------------*/
/*    haystack ...                                                     */
/*---------------------------------------------------------------------*/
const haystack = <impress.slide title="Haystack">
   <div class="code">
     <div class="terse">(<span class="schizo">0 | </span><span class="yield">1</span><span class="schizo"></span>)<span class="loop">*</span></div>
     <div class="svgcontainer">
       <div class="svg" step="1-2">${svg({}, zl2)}</div>
       <div class="svg" step="3-4">${svg({}, zl3)}</div>
     </div>
   </div>

   <div step="3" class="footnote"><sup>*</sup>Thanks to Gérard Berry</div>
   <span step="4"/>
</impress.slide>;

/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
haystack.css = <style>
div.svgcontainer {
   width: 80%;
   position: relative;
}

.code.full {
      transition: 1s all;
}

.loop {
   color: var(--orange);
}

.terse {
   font-size: 70%;
   margin-top: 1ex;
   margin-bottom: 2ex;
   margin-left: auto;
   margin-right: auto;
   text-align: center;
}

span.schizo {
   font-weight: bold;
   color: var(--blueverydark);
}

div.svg {
   position: absolute;
   top: 0;
   bottom: 0;
   left: 0;
   right: 0;
   transition: 1s all;
}

svg .wire.svg-bold {
   stroke-width: 2px;
}

svg g.box path.circuit {
   stroke: inherit;
}

pre.hiphop .fontifier-prog-reserved.fork,
pre.hiphop .fontifier-prog-reserved.par, 
pre.hiphop .fontifier-prog-reserved.fork + * + .fontifier-prog-operator {
   color: var(--blueverydark);
}

svg * {
   transition: 1s all;
}

[data-step="3"],
[data-step="2"] {
   transition: 1s all;
   transform-origin: center center;
   transform: scale(1.5) translate(-50px, -100px);
}

[data-step="4"] {
   transition: 1s all;
   transform-origin: center center;
   transform: scale(1.2) translate(-20px, -80px);
}

[data-step="3"] svg .wire *,
[data-step="3"] svg .assig *,
[data-step="3"] svg .reg *,
[data-step="3"] svg .branch,
[data-step="3"] svg .circuit *,
[data-step="3"] svg .logical *,
[data-step="2"] svg .wire *,
[data-step="2"] svg .assig *,
[data-step="2"] svg .reg *,
[data-step="2"] svg .branch,
[data-step="2"] svg .circuit *,
[data-step="2"] svg .logical * {
   opacity: 0.3;
}

[data-step="2"] svg .par.sel.xem path,
[data-step="2"] svg .par.sel.xem path,
[data-step="2"] svg .par.go.xem path,
[data-step="2"] svg .par.xem.logical path,
[data-step="2"] svg .par.xem.logical path {
   stroke-width: 4px;
   opacity: 1;
}

[data-step="4"] svg .par.sel.xem path,
[data-step="4"] svg .par.sel.xem path,
[data-step="4"] svg .par.xem.logical path,
[data-step="3"] svg .par.sel.xem path,
[data-step="3"] svg .par.sel.xem path,
[data-step="3"] svg .par.xem.logical path {
   stroke: var(--green);
   stroke-width: 4px;
   opacity: 1;
}

[data-step="4"] svg .par.res.xem path,
[data-step="3"] svg .par.res.xem path {
   stroke: var(--green);
   stroke-width: 4px;
   opacity: 1;
}

[data-step="4"] svg .loop.go.k0 path {
   stroke-width: 8px;
   opacity: 1;
}

.footnote {
   bottom: 4.5ex;
   right: 8em;
   font-size: 30%;
}
</style>
