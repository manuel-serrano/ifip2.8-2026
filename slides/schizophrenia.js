/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/schizophrenia.js      */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Mar 19 07:14:05 2025                          */
/*    Last change :  Tue Jan 27 09:26:36 2026 (serrano)                */
/*    Copyright   :  2025-26 Manuel Serrano                            */
/*    -------------------------------------------------------------    */
/*    Schizophrenia                                                    */
/*=====================================================================*/

/*---------------------------------------------------------------------*/
/*    import ...                                                       */
/*---------------------------------------------------------------------*/
import * as impress from "hopimpress-0.6.*.hz";
import * as circuit from "@hop/hiphop/doc/circuit/circuit.mjs";
import { svg } from "@hop/hiphop/doc/circuit/svg.mjs";
import { LSTINPUTLISTING } from "../listings.js";
import { V } from "../utils.mjs";

export { schizophrenia };

/*---------------------------------------------------------------------*/
/*    z                                                                */
/*---------------------------------------------------------------------*/
const ze = circuit.emit({ stroke: "var(--blueviolet)", class: "svg-bold sustain-emit", box: true, x: 500, y: 200 });
const zn = circuit.kn({ stroke: "var(--purpledark)", class: "svg-bold sustain-nothing", box: true, x: ze.x + 200, y: ze.ly + 130});
const zy = circuit.pause({ stroke: "var(--red)", class: "svg-bold sustain-pause", box: true, x: zn.x, y: zn.ly + 100});
const zp = circuit.par({ stroke: "var(--blueverydark)", class: "svg-bold sustain-par", box: true, x: ze.x, y: zn.y - 100}, zn, zy);
const zs = circuit.seq({ stroke: "var(--greydark)", class: "svg-bold sustain-seq", box: true, x: ze.x - 250, y: ze.y - 100}, ze, zp);
const zl = circuit.loop({ stroke: "var(--orange)", class: "svg-bold sustain-loop", box: true, x: zs.x - 200, y: zs.y - 100}, zs);

/*---------------------------------------------------------------------*/
/*    z                                                                */
/*---------------------------------------------------------------------*/
const zn2 = circuit.kn({ stroke: "var(--greydark)", class: "svg-bold nothing", box: true, x: 500, y: 200});
const zy2 = circuit.pause({ stroke: "var(--red)", class: "svg-bold pause", box: true, x: zn2.x, y: zn2.ly + 100});
const zp2 = circuit.par({ stroke: "var(--blueverydark)", class: "svg-bold par", box: true, x: zn2.x - 200, y: zn2.y - 100}, zn2, zy2);
const zl2 = circuit.loop({ stroke: "var(--orange)", class: "svg-bold loop", box: true, x: zp2.x - 300, y: zp2.y - 100}, zp2);

/*---------------------------------------------------------------------*/
/*    schizophrenia ...                                                */
/*---------------------------------------------------------------------*/
const schizophrenia = <impress.slide title="Schizophrenia">
   
   <div class="title">Schizophrenia</div>
   
   <div class="scroll">
     <div class="codes">
   <div class="terse">(!<V class="var emit" id="s"/>; <span class="schizo" step="1-9">(0 | </span><span class="yield">1</span><span class="schizo" step="1-6">)</span>)<span class="loop">*</span></div>
       <div class="code" step="2-10">
         <lstinputlisting language="hiphop" src="src/schizophrenia.hh.mjs"/>
       </div>
   
       <div class="code full" step="3-4">
          <div class="svgcontainer">
             ${svg({}, zl)}
          </div>
       </div>
   
       <div class="code" step="4-10">
         <div class="terse terse2">(<span class="schizo" step="1-10">0 | </span><span class="yield">1</span><span class="schizo" step="1-6"></span>)<span class="loop">*</span></div>
          <div id="zoom" class="svgcontainer">
             ${svg({}, zl2)}
          </div>
       </div>
     </div>
   </div>
   
</impress.slide>;

/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
schizophrenia.css = <style>
div.svgcontainer {
   width: 75%;
}

.code.full {
      transition: 1s all;
}

.loop {
   color: var(--orange);
}

.terse {
   font-size: 50%;
   margin-left: auto;
   margin-right: auto;
   text-align: center;
}

.terse2 {
   margin-bottom: 1ex;
}

span.schizo {
   font-weight: bold;
   color: var(--blueverydark);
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

.scroll {
   overflow: hidden;
   position: absolute;
   top: 3ex;
   left: 0.2em;
   right: 0.2em;
   bottom: 0;
   height: 80%;
   transition: 1s all;
}
		 
.codes {
   position: absolute;
   top: 0;
   left: 0;
   right: 0;
   bottom: 0;
   transition: 1s all;
}

[data-step="0"] span.schizo {
   display: none;
}

[data-step="3"] .codes {
   top: -11ex;      
}
  
[data-step="10"] .codes,
[data-step="9"] .codes,
[data-step="8"] .codes,
[data-step="7"] .codes,
[data-step="6"] .codes,
[data-step="5"] .codes,
[data-step="4"] .codes {
   top: -24ex;      
}
  
[data-step="10"] .susp,
[data-step="10"] .kill,
[data-step="10"] .k2,
[data-step="10"] .etc,
[data-step="10"] .e,
[data-step="10"] .e2,
[data-step="10"] .susp_and_not_kill,
[data-step="10"] .susp_and_not_kill_and_reg,
[data-step="10"] svg .circuit.box path,
[data-step="10"] svg .synchronizer path.synchronizer,
[data-step="10"] svg .synchronizer text.synchronizer,
[data-step="9"] .susp,
[data-step="9"] .kill,
[data-step="9"] .k2,
[data-step="9"] .etc,
[data-step="9"] .e,
[data-step="9"] .e2,
[data-step="9"] .susp_and_not_kill,
[data-step="9"] .susp_and_not_kill_and_reg,
[data-step="9"] svg .circuit.box path,
[data-step="9"] svg .synchronizer path.synchronizer,
[data-step="9"] svg .synchronizer text.synchronizer,
[data-step="8"] .susp,
[data-step="8"] .kill,
[data-step="8"] .k2,
[data-step="8"] .etc,
[data-step="8"] .e,
[data-step="8"] .e2,
[data-step="8"] .susp_and_not_kill,
[data-step="8"] .susp_and_not_kill_and_reg,
[data-step="8"] svg .circuit.box path,
[data-step="8"] svg .synchronizer path.synchronizer,
[data-step="8"] svg .synchronizer text.synchronizer,
[data-step="7"] .susp,
[data-step="7"] .kill,
[data-step="7"] .k2,
[data-step="7"] .etc,
[data-step="7"] .e,
[data-step="7"] .e2,
[data-step="7"] .susp_and_not_kill,
[data-step="7"] .susp_and_not_kill_and_reg,
[data-step="7"] svg .circuit.box path,
[data-step="7"] svg .synchronizer path.synchronizer,
[data-step="7"] svg .synchronizer text.synchronizer,
[data-step="6"] .susp,
[data-step="6"] .kill,
[data-step="6"] .k2,
[data-step="6"] .etc,
[data-step="6"] .e,
[data-step="6"] .e2,
[data-step="6"] .susp_and_not_kill,
[data-step="6"] .susp_and_not_kill_and_reg,
[data-step="6"] svg .circuit.box path,
[data-step="6"] svg .synchronizer path.synchronizer,
[data-step="6"] svg .synchronizer text.synchronizer,
[data-step="5"] .susp,
[data-step="5"] .kill,
[data-step="5"] .k2,
[data-step="5"] .etc,
[data-step="5"] .e,
[data-step="5"] .e2,
[data-step="5"] .susp_and_not_kill,
[data-step="5"] .susp_and_not_kill_and_reg,
[data-step="5"] svg .circuit.box path,
[data-step="5"] svg .synchronizer path.synchronizer,
[data-step="5"] svg .synchronizer text.synchronizer {
   opacity: 0.2;
   transition: 1s all;
   stroke-width: 1px;
}

[data-step="6"] svg .loop.k1 path,
[data-step="6"] svg .loop.go.boot path,
[data-step="6"] svg .par.sync.k0.p path,
[data-step="6"] svg .par.k0.synck0.p path,
[data-step="6"] svg .nothing.k0 path,
[data-step="6"] svg .par.k1.synck1.q path,
[data-step="6"] svg .par.xem.p path,
[data-step="6"] svg .par.xem.q path,
[data-step="6"] svg .par.synck0.synck1.p path,
[data-step="6"] svg .par.psynck1.andk1 path,
[data-step="6"] svg .par.usynck1.andk1 path,
[data-step="6"] svg .par.qsynck1.andk1 path,
[data-step="6"] svg .par.k1.qsynck1.q path,
[data-step="6"] svg .par.sync.andk1.k1 path,
[data-step="6"] svg .par.sync.psynck0.andk0 path,
[data-step="6"] svg .par.sync.usynck0.andk0 path,
[data-step="6"] svg .par.sync.psynck0 path,
[data-step="6"] svg .par.sync.usynck0 path,
[data-step="6"] svg .par.sync.psynck1 path,
[data-step="6"] svg .par.sync.usynck1 path,
[data-step="6"] svg .par.sync.qsynck1 path,
[data-step="6"] svg .par.andk1 path,
[data-step="6"] svg .go_and_not_kill path,
[data-step="6"] svg .toreg path,
[data-step="6"] svg .pause.k1 path,
[data-step="6"] svg .go path {
   stroke: var(--on-color);
   stroke-width: 4px;
}

[data-step="6"] svg .loop.k00 path,
[data-step="6"] svg .loop.sel path,
[data-step="6"] svg .loop.go.k0 path,
[data-step="6"] svg .par.sel path,
[data-step="6"] svg .par.sel.xem.p path,
[data-step="6"] svg .par.sel.xem.q path,
[data-step="6"] svg .par.xem.synck0.p path,
[data-step="6"] svg .par.k0.synck0.q path,
[data-step="6"] svg .par.k1.synck1.p path,
[data-step="6"] svg .par.synck0.synck1.q path,
[data-step="6"] svg .par.sync.qsynck0.andk0 path,
[data-step="6"] svg .par.sync.xem.qsynck0.q path,
[data-step="6"] svg .par.sync.k1.usynck1.p path,
[data-step="6"] svg .par.andk0.k0 path,
[data-step="6"] svg .par.sync.qsynck0 path,
[data-step="6"] svg .par.sync.andk0 path,
[data-step="6"] svg .nothing.sel path,
[data-step="6"] svg .nothing.k1 path,
[data-step="6"] svg .pause.reg path,
[data-step="6"] svg .pause.sel path,
[data-step="6"] svg .pause.k0 path,
[data-step="6"] svg .res path {
   stroke: var(--off-color);
   stroke-width: 4px;
}

[data-step="8"] svg .par.sync.qsynck1.andk1 path,
[data-step="8"] svg .par.sync.qsynck0.andk0 path,
[data-step="8"] svg .par.sync.qsynck0.qsynck1 path,
[data-step="8"] svg .par.sel path,
[data-step="8"] svg .loop.sel path,
[data-step="8"] svg .par.sel.xem.q path,
[data-step="8"] svg .par.sel.q path,
[data-step="8"] svg .pause.sel path,
[data-step="8"] svg .pause.reg path,
[data-step="8"] svg .pause.k0 path,
[data-step="8"] svg .par.k0.synck0.q path,
[data-step="8"] svg .res path {
   stroke: var(--on-color);
   stroke-width: 4px;
}

[data-step="8"] svg .par.xem.qsynck0.q path,
[data-step="8"] svg .loop.k0.k00 path,
[data-step="8"] svg .par.sync.xem.qsynck0.q path,
[data-step="8"] svg .par.sel.xem.p path,
[data-step="8"] svg .par.sel.p path,
[data-step="8"] svg .par.sync.qsynck0 path,
[data-step="8"] svg .par.sync.k1.usynck1.p path,
[data-step="8"] svg .par.k1.synck1.p path,
[data-step="8"] svg .nothing.sel path,
[data-step="8"] svg .nothing.k1 path,
[data-step="8"] svg .go.boot path {
   stroke: var(--off-color);
   stroke-width: 4px;
}

[data-step="9"] svg .par.sync.qsynck1.andk1 path,
[data-step="9"] svg .par.sync.qsynck0.andk0 path,
[data-step="9"] svg .par.sync.qsynck0.qsynck1 path,
[data-step="9"] svg .par.sel path,
[data-step="9"] svg .loop.sel path,
[data-step="9"] svg .par.sel.xem.q path,
[data-step="9"] svg .par.sel.q path,
[data-step="9"] svg .pause.sel path,
[data-step="9"] svg .pause.reg path,
[data-step="9"] svg .pause.k0 path,
[data-step="9"] svg .par.k0.synck0.q path,
[data-step="9"] svg .res path {
   stroke: var(--on-color);
   stroke-width: 4px;
}

[data-step="9"] svg .par.xem.qsynck0.q path,
[data-step="9"] svg .loop.k0.k00 path,
[data-step="9"] svg .par.sync.xem.qsynck0.q path,
[data-step="9"] svg .par.sel.xem.p path,
[data-step="9"] svg .par.sel.p path,
[data-step="9"] svg .par.sync.qsynck0 path,
[data-step="9"] svg .par.sync.k1.usynck1.p path,
[data-step="9"] svg .par.k1.synck1.p path,
[data-step="9"] svg .nothing.sel path,
[data-step="9"] svg .nothing.k1 path,
[data-step="9"] svg .go.boot path {
   stroke: var(--off-color);
   stroke-width: 4px;
}

[data-step="9"] #zoom {
   transition: 1s all;
   transform: scale(2.2) translate(-250px, -50px);
}

[data-step="10"] svg .nothing.go path,
[data-step="10"] svg .par.go.xem.q path,
[data-step="10"] svg .par.andk0.k0 path,
[data-step="10"] svg .par.xem.synck0.p path,
[data-step="10"] svg .loop.k1 path,
[data-step="10"] svg .par.andk1.k1 path,
[data-step="10"] svg .par.synck0.synck1.p path,
[data-step="10"] svg .par.sync.andk0 path,
[data-step="10"] svg .par.sync.psynck0.andk0 path,
[data-step="10"] svg .par.sync.usynck0.andk0 path,
[data-step="10"] svg .par.sync.psynck0 path,
[data-step="10"] svg .par.sync.usynck0 path,
[data-step="10"] svg .par.sync.psynck1 path,
[data-step="10"] svg .par.sync.usynck1 path,
[data-step="10"] svg .par.sync.qsynck1 path,
[data-step="10"] svg .par.sync.andk1 path,
[data-step="10"] svg .loop.k0.go path,
[data-step="10"] svg .par.synck0.synck1.q path,
[data-step="10"] svg .par.xem.p path,
[data-step="10"] svg .par.k1.qsynck1.q path,
[data-step="10"] svg .par.k1.synck1.q path,
[data-step="10"] svg .par.k0.synck0.p path,
[data-step="10"] svg .toreg path,
[data-step="10"] svg .nothing.k0 path,
[data-step="10"] svg .go_and_not_kill path,
[data-step="10"] svg .pause.k1 path,
[data-step="10"] svg .go path {
   stroke: var(--bottom-color);
   stroke-width: 4px;
}

</style>
