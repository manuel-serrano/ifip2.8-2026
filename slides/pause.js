/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/pause.js              */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Sep 17 17:23:15 2025                          */
/*    Last change :  Wed Jan 14 07:51:25 2026 (serrano)                */
/*    Copyright   :  2025-26 Manuel Serrano                            */
/*    -------------------------------------------------------------    */
/*    Pause                                                            */
/*=====================================================================*/

/*---------------------------------------------------------------------*/
/*    import ...                                                       */
/*---------------------------------------------------------------------*/
import * as impress from "@hop/hopimpress";
import * as circuit from "@hop/hiphop/doc/circuit/circuit.mjs";
import { S_PAUSE, R_PAUSE } from "./semantics.mjs";
import { svg } from "@hop/hiphop/doc/circuit/svg.mjs";
export { pause };

/*---------------------------------------------------------------------*/
/*    pause ...                                                        */
/*---------------------------------------------------------------------*/
const pause = <impress.slide title="Pause" onstep=~{pauseOnStep(event)}>
   <script>
      pauseOnStep = function(e) {
	 const el = document.getElementById("pause-reg-text");
	 if ((e.value == 4 || e.value == 5)) {
 	    el.textContent = "1";
	 } else if (e.value == 6) {
 	    el.textContent = "0";
	 } else {
 	    el.textContent = "";
	 }
      }
   </script>
   <div class="circuit-title"><span class="mathvar">1</span></div>
   <table>
     <tr>
       <td class="rule s_pause">
         <S_PAUSE/>
       </td>
       <td class="circuit" rowspan="2">
         <div class="svgcontainer" step="1-6">
           ${svg({}, circuit.pause({ id: "pause", box: true }))}
         </div>
       </td>
     </tr>
     <tr>
       <td class="rule r_pause">
         <R_PAUSE/>
       </td>
     </tr>
   </table>
</impress.slide>

/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
pause.css = <style>
div.svgcontainer {
   width: 90%;
   transition: 1s all;
}

table {
   width: 100%;
   padding: 0.2em;
}

td.rule {
   font-size: 40%;
   width: 30%;
   text-align: left;
   vertical-align: top;
}

td.circuit {
   padding-right: 0.2em;
   text-align: right;
}

td.rule {
   border: 4px solid transparent;
}

[data-step="1"] svg *:not(.reg) {
   opacity: 0;
}

[data-step="3"] .s_pause .name,
[data-step="4"] .s_pause .name,
[data-step="3"] .s_pause .k,
[data-step="4"] .s_pause .k {
   color: var(--s-rule-color);
}

[data-step="3"] td.s_pause,
[data-step="4"] td.s_pause {
   border-color: var(--s-rule-color);
}

[data-step="3"] svg text.go,
[data-step="3"] svg text.k1 {
   fill: var(--s-rule-color);
}
[data-step="3"] svg .go path,
[data-step="3"] svg .toreg path,
[data-step="3"] svg .go_and_not_kill path,
[data-step="3"] svg .k1 path {
   transition: 1s all;
   stroke-width: 2;
   stroke: var(--s-rule-color);
}
[data-step="3"] svg circle.go {
   fill: var(--s-rule-color);
}

[data-step="4"] svg .go path,
[data-step="4"] svg .toreg path,
[data-step="4"] svg .go_and_not_kill path,
[data-step="4"] svg .k1 path,
[data-step="4"] svg .reg text {
   transition: 1s all;
   stroke-width: 2;
   stroke: var(--s-rule-color);
}
[data-step="4"] svg circle.go {
   fill: var(--s-rule-color);
}
[data-step="4"] .s_pause .hat {
   color: var(--s-rule-color);
}

[data-step="5"] svg .reg text {
   stroke: var(--s-rule-color);
}

[data-step="5"] .r_pause .hat {
   color: var(--s-rule-color);
}

[data-step="5"] td.r_pause,
[data-step="6"] td.r_pause {
   border-color: var(--r-rule-color);
}

[data-step="5"] svg text.k0,
[data-step="5"] svg text.sel,
[data-step="5"] svg text.res {
   fill: var(--r-rule-color);
}

[data-step="5"] .r_pause .name,
[data-step="6"] .r_pause .name {
   color: var(--r-rule-color);
}

[data-step="5"] svg .res path,
[data-step="5"] svg .k0 path,
[data-step="5"] svg .reg.wire path,
[data-step="5"] svg .sel.wire path,
[data-step="6"] svg .res path,
[data-step="6"] svg .k0 path,
[data-step="6"] svg .reg.wire path,
[data-step="6"] svg .sel.wire path {
   transition: 1s all;
   stroke-width: 2;
   stroke: var(--r-rule-color);
}

[data-step="5"] svg circle.sel,
[data-step="6"] svg circle.sel {
   fill: var(--r-rule-color);
}

[data-step="5"] .r_pause .k,
[data-step="6"] .r_pause .k,
[data-step="6"] .r_pause .no-hat {
   color: var(--r-rule-color);
}

[data-step="6"] svg .reg text {
   stroke: var(--r-rule-color);
}
</style>;
