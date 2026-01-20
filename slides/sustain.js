/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/sustain.js            */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Sep 17 17:23:15 2025                          */
/*    Last change :  Tue Jan 20 07:28:08 2026 (serrano)                */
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
export { sustain };

/*---------------------------------------------------------------------*/
/*    s                                                                */
/*---------------------------------------------------------------------*/
const es = circuit.emit({ stroke: "var(--green)", class: "sustain-emit", box: true, x: 500, y: 200 });
const sp = circuit.pause({ stroke: "var(--blueverydark)", class: "sustain-pause", box: true, x: es.x, y: es.ly + 70});
const ss = circuit.seq({ stroke: "var(--red)", class: "sustain-seq", box: true, x: es.x - 250, y: es.y - 100}, es, sp);
const sl = circuit.loop({ stroke: "var(--purpledark)", class: "sustain-loop", box: true, x: ss.x - 200, y: ss.y - 100}, ss);

/*---------------------------------------------------------------------*/
/*    sustain ...                                                      */
/*---------------------------------------------------------------------*/
const sustain = <impress.slide title="Sequence">
   <div class="circuit-title"><span class="L">(!<span class="mathfont">s</span>;1)*</span></div>
   <div class="svgcontainer">
      ${svg({}, sl)}
   </div>
   <span step="0-4"/>
</impress.slide>
   
/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
sustain.css = <style>
div.svgcontainer {
   width: 70%;
}

.L {
   font-family: "Latin Modern Roman";
}

.sustain-seq, .sustain-loop {
   transition: 1s all;
}

[data-step="2"] .sustain-loop,
[data-step="1"] .sustain-loop,
[data-step="1"] .sustain-seq,
[data-step="0"] .sustain-pause,
[data-step="0"] .sustain-seq,
[data-step="0"] .sustain-loop {
   opacity: 0;
}

[data-step="4"] .box,
[data-step="4"] .wire,
[data-step="4"] .label,
[data-step="4"] .dot,
[data-step="4"] .assig {
   opacity: 0;
}   
</style>;
