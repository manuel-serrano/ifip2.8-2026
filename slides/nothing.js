/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/nothing.js            */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Sep 17 17:23:15 2025                          */
/*    Last change :  Mon Feb 16 08:25:37 2026 (serrano)                */
/*    Copyright   :  2025-26 Manuel Serrano                            */
/*    -------------------------------------------------------------    */
/*    NOTHING                                                          */
/*=====================================================================*/

/*---------------------------------------------------------------------*/
/*    import ...                                                       */
/*---------------------------------------------------------------------*/
import * as impress from "@hop/hopimpress";
import * as circuit from "@hop/hiphop/doc/circuit/circuit.mjs";
import { S_NOTHING } from "../semantics.mjs";
import { svg } from "@hop/hiphop/doc/circuit/svg.mjs";
export { nothing };

/*---------------------------------------------------------------------*/
/*    nothing ...                                                      */
/*---------------------------------------------------------------------*/
const nothing = <impress.slide title="Nothing">
   <div class="circuit-title"><span class="mathvar">0</span></div>
   <table>
     <tr>
       <td class="rule s_term">
         <S_NOTHING/>
       </td>
       <td class="circuit" rowspan="2">
         <div class="svgcontainer" step="1-2">
            ${svg({}, circuit.kn({ box: true }))}
         </div>
       </td>
     </tr>
     <tr><td>&nbsp;</td></tr>
   </table>
</impress.slide>
   
/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
nothing.css = <style>
div.svgcontainer {
   width: 60%;
   transition: 1s all;
}

svg .susp, svg .kill, svg .k2, svg .etc {
   opacity: 0.3;
}

table {
   width: 100%;
   padding: 0.2em;
}

td.rule {
   font-size: 40%;
   width: 40%;
   text-align: left;
   vertical-align: top;
   height: 6ex;
}

td.name {
   vertical-align: middle;
}

td.circuit {
   padding-right: 0.2em;
   text-align: right;
}

td.rule {
   border: 4px solid transparent;
}

[data-step="2"] td.s_term {
   border-color: var(--s-rule-color);
}

[data-step="2"] svg .go path,
[data-step="2"] svg .k0 path {
   transition: 1s all;
   stroke: var(--s-rule-color);
   stroke-width: var(--active-stroke-width);
}

[data-step="2"] svg text.go,
[data-step="2"] svg text.k0 {
   fill: var(--s-rule-color);
}

[data-step="2"] math .k {
   color: var(--s-rule-color);
}
</style>;
