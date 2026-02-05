/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/pause.js              */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Sep 17 17:23:15 2025                          */
/*    Last change :  Thu Feb  5 09:51:11 2026 (serrano)                */
/*    Copyright   :  2025-26 Manuel Serrano                            */
/*    -------------------------------------------------------------    */
/*    Pause                                                            */
/*=====================================================================*/

/*---------------------------------------------------------------------*/
/*    import ...                                                       */
/*---------------------------------------------------------------------*/
import * as impress from "@hop/hopimpress";
import * as circuit from "@hop/hiphop/doc/circuit/circuit.mjs";
import { S_PAUSE, R_PAUSE } from "../semantics.mjs";
import { svg } from "@hop/hiphop/doc/circuit/svg.mjs";
export { pause };

/*---------------------------------------------------------------------*/
/*    pause ...                                                        */
/*---------------------------------------------------------------------*/
const pause = <impress.slide title="Pause" onstep=~{pauseOnStep(event)}>
   <script>
      pauseOnStep = function(e) {
	 const el = document.getElementById("pause-reg-text");
	 if ((e.value == 5 || e.value == 6)) {
 	    el.textContent = "1";
	 } else if (e.value == 7) {
 	    el.textContent = "0";
	 } else {
 	    el.textContent = "";
	 }
      }
   </script>
   <div class="terse"><span class="yield">1</span></div>
   <table>
     <tr>
       <td class="rule s_pause">
         <S_PAUSE/>
       </td>
       <td class="circuit" rowspan="2">
         <div class="svgcontainer" step="1-7">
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
.terse {
   font-size: 70%;
   font-weight: bold;
   margin-left: auto;
   margin-right: auto;
   text-align: center;
}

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

[data-step="0"] svg *:not(.reg),
[data-step="1"] svg *:not(.reg) {
   opacity: 0;
   transition: 0;
}

svg * {
   transition: 1s all;
}

svg .reg text.reg {
   stroke-width: 1;
}
   
[data-step="7"] .susp,
[data-step="7"] .kill,
[data-step="7"] .k2,
[data-step="7"] .etc,
[data-step="7"] .susp_and_not_kill,
[data-step="7"] .susp_and_not_kill_and_reg,
[data-step="6"] .susp,
[data-step="6"] .kill,
[data-step="6"] .k2,
[data-step="6"] .etc,
[data-step="6"] .susp_and_not_kill,
[data-step="6"] .susp_and_not_kill_and_reg,
[data-step="5"] .susp,
[data-step="5"] .kill,
[data-step="5"] .k2,
[data-step="5"] .etc,
[data-step="5"] .susp_and_not_kill,
[data-step="5"] .susp_and_not_kill_and_reg,
[data-step="4"] .susp,
[data-step="4"] .kill,
[data-step="4"] .k2,
[data-step="4"] .etc,
[data-step="4"] .susp_and_not_kill,
[data-step="4"] .susp_and_not_kill_and_reg,
[data-step="3"] .susp,
[data-step="3"] .kill,
[data-step="3"] .k2,
[data-step="3"] .etc,
[data-step="3"] .susp_and_not_kill,
[data-step="3"] .susp_and_not_kill_and_reg {
   opacity: 0.3;
   transition: 1s all;
}

[data-step="4"] .s_pause .name,
[data-step="4"] .s_pause .k,
[data-step="5"] .s_pause .name,
[data-step="5"] .s_pause .k {
   color: var(--s-rule-color);
   stroke-width: 2px;
}

[data-step="4"] td.s_pause,
[data-step="5"] td.s_pause {
   border-color: var(--s-rule-color);
}

[data-step="4"] svg text.go,
[data-step="4"] svg text.k1 {
   fill: var(--s-rule-color);
}
[data-step="4"] svg .go path,
[data-step="4"] svg .toreg path,
[data-step="4"] svg .go_and_not_kill path,
[data-step="4"] svg .k1 path {
   transition: 1s all;
   stroke-width: var(--active-stroke-width);
   stroke: var(--s-rule-color);
}
[data-step="4"] svg circle.go {
   fill: var(--s-rule-color);
}

[data-step="5"] svg .go path,
[data-step="5"] svg .toreg path,
[data-step="5"] svg .go_and_not_kill path,
[data-step="5"] svg .k1 path {
   stroke-width: var(--active-stroke-width);
   stroke: var(--s-rule-color);
}
[data-step="5"] svg .reg text {
   fill: var(--s-rule-color);
}
[data-step="5"] svg circle.go {
   fill: var(--s-rule-color);
}
[data-step="5"] .s_pause .hat {
   color: var(--s-rule-color);
}

[data-step="6"] svg .reg text {
   fill: var(--s-rule-color);
}

[data-step="6"] .r_pause .hat {
   color: var(--s-rule-color);
}

[data-step="6"] td.r_pause,
[data-step="7"] td.r_pause {
   border-color: var(--r-rule-color);
}

[data-step="6"] svg text.k0,
[data-step="6"] svg text.sel,
[data-step="6"] svg text.res {
   fill: var(--r-rule-color);
}

[data-step="6"] .r_pause .name,
[data-step="7"] .r_pause .name {
   color: var(--r-rule-color);
}

[data-step="6"] svg .res path,
[data-step="6"] svg .k0 path,
[data-step="6"] svg .reg.wire path,
[data-step="6"] svg .sel.wire path,
[data-step="7"] svg .res path,
[data-step="7"] svg .k0 path,
[data-step="7"] svg .reg.wire path,
[data-step="7"] svg .sel.wire path {
   transition: 1s all;
   stroke-width: var(--active-stroke-width);
   stroke: var(--r-rule-color);
}

[data-step="6"] svg circle.sel,
[data-step="7"] svg circle.sel {
   fill: var(--r-rule-color);
}

[data-step="6"] .r_pause .k,
[data-step="7"] .r_pause .k,
[data-step="7"] .r_pause .no-hat {
   color: var(--r-rule-color);
}

[data-step="7"] svg .reg text {
   fill: var(--r-rule-color);
}
</style>;
