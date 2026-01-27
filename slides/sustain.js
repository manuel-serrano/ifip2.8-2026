/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/sustain.js            */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Sep 17 17:23:15 2025                          */
/*    Last change :  Tue Jan 27 09:10:19 2026 (serrano)                */
/*    Copyright   :  2025-26 Manuel Serrano                            */
/*    -------------------------------------------------------------    */
/*    Sustain                                                          */
/*=====================================================================*/

/*---------------------------------------------------------------------*/
/*    import ...                                                       */
/*---------------------------------------------------------------------*/
import * as impress from "@hop/hopimpress";
import * as circuit from "@hop/hiphop/doc/circuit/circuit.mjs";
import { svg } from "@hop/hiphop/doc/circuit/svg.mjs";
import { V } from "../utils.mjs";
export { sustain };

/*---------------------------------------------------------------------*/
/*    s                                                                */
/*---------------------------------------------------------------------*/
const es = circuit.emit({ stroke: "var(--blueviolet)", class: "sustain-emit", box: true, x: 500, y: 200 });
const sp = circuit.pause({ stroke: "var(--red)", class: "sustain-pause", box: true, x: es.x, y: es.ly + 70});
const ss = circuit.seq({ stroke: "var(--greydark)", class: "sustain-seq", box: true, x: es.x - 250, y: es.y - 100}, es, sp);
const sl = circuit.loop({ stroke: "var(--orange)", class: "sustain-loop", box: true, x: ss.x - 200, y: ss.y - 100}, ss);

/*---------------------------------------------------------------------*/
/*    sustain ...                                                      */
/*---------------------------------------------------------------------*/
const sustain = <impress.slide title="Sustain">
   <div class="terse">(!<v class="var emit" id="s"/>;<span class="yield">1</span>)<span class="loop">*</span></div>
   <div class="svgcontainer">
      ${svg({}, sl)}
   </div>
   <span step="0-5"/>
</impress.slide>
   
/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
sustain.css = <style>
div.svgcontainer {
   width: 70%;
}

.terse {
   font-size: 80%;
   margin-left: auto;
   margin-right: auto;
   text-align: center;
   margin-bottom: 1ex;
}

.var.emit,
.var.signal {
  color: var(--blueviolet);
}

.yield {
   color: var(--red);
}

.loop {
   color: var(--orange);
}

.L {
   font-family: "Latin Modern Roman";
}

.sustain-seq, .sustain-loop {
   transition: 1s all;
}

[data-step="0"] .sustain-seq,
[data-step="0"] .sustain-loop {
   transition: 0;
}

[data-step="3"] .sustain-loop,
[data-step="2"] .sustain-seq,
[data-step="2"] .sustain-loop,
[data-step="2"] .sustain-seq,
[data-step="1"] .sustain-loop,
[data-step="1"] .sustain-seq,
[data-step="1"] .sustain-pause,
[data-step="0"] .sustain-emit,
[data-step="0"] .sustain-pause,
[data-step="0"] .sustain-seq,
[data-step="0"] .sustain-loop {
   opacity: 0;
}

[data-step="5"] .box,
[data-step="5"] .wire,
[data-step="5"] .label,
[data-step="5"] .dot,
[data-step="5"] .assig {
   opacity: 0;
}   
</style>;
